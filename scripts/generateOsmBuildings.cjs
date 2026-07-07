const fs = require("fs");
const path = require("path");

const inputPath = path.resolve(__dirname, "../../../work/overpass-bandung-buildings.json");
const outputPath = path.resolve(__dirname, "../src/data/osmBandungBuildings.ts");
const raw = JSON.parse(fs.readFileSync(inputPath, "utf8"));
const maxBuildings = Number(process.env.MAX_OSM_BUILDINGS || 2500);

const parseHeight = (tags = {}, index) => {
  const rawHeight = tags.height || tags["building:height"];
  if (rawHeight) {
    const normalized = String(rawHeight).replace(",", ".").match(/\d+(\.\d+)?/);
    if (normalized) return Math.min(Number(normalized[0]), 160);
  }

  const levels = Number(tags["building:levels"]);
  if (Number.isFinite(levels) && levels > 0) return Math.min(levels * 3.6, 150);

  const type = tags.building;
  if (type === "apartments" || type === "hotel" || type === "office") return 24 + (index % 7) * 4;
  if (type === "commercial" || type === "retail") return 16 + (index % 4) * 3;
  if (type === "school" || type === "university") return 14;
  if (type === "mosque" || type === "church") return 18;

  return 8 + (index % 5) * 3;
};

const center = { lat: -6.9147, lon: 107.6098 };

const centroid = (coordinates) => {
  const total = coordinates.reduce(
    (sum, [lat, lon]) => ({ lat: sum.lat + lat, lon: sum.lon + lon }),
    { lat: 0, lon: 0 },
  );

  return {
    lat: total.lat / coordinates.length,
    lon: total.lon / coordinates.length,
  };
};

const distanceToCore = (coordinates) => {
  const point = centroid(coordinates);
  const latDistance = point.lat - center.lat;
  const lonDistance = point.lon - center.lon;
  return latDistance * latDistance + lonDistance * lonDistance;
};

const buildings = raw.elements
  .filter((element) => element.type === "way" && Array.isArray(element.geometry) && element.geometry.length >= 4)
  .map((element, index) => {
    const coordinates = element.geometry.map((point) => [Number(point.lat.toFixed(7)), Number(point.lon.toFixed(7))]);
    const first = coordinates[0];
    const last = coordinates[coordinates.length - 1];
    const closed =
      first && last && Math.abs(first[0] - last[0]) < 0.0000001 && Math.abs(first[1] - last[1]) < 0.0000001;
    const footprint = closed ? coordinates.slice(0, -1) : coordinates;
    const tags = element.tags || {};

    return {
      id: `OSM-${element.id}`,
      name: tags.name || tags["addr:housename"] || `Bandung Building ${index + 1}`,
      buildingType: tags.building || "yes",
      height: Math.round(parseHeight(tags, index)),
      coordinates: footprint,
      distanceToCore: distanceToCore(footprint),
    };
  })
  .filter((building) => building.coordinates.length >= 3)
  .sort((a, b) => a.distanceToCore - b.distanceToCore)
  .slice(0, maxBuildings)
  .map(({ distanceToCore: _distanceToCore, ...building }) => building);

const contents = `import type { OsmBuilding } from "../types";\n\nexport const osmBandungBuildings: OsmBuilding[] = ${JSON.stringify(buildings, null, 2)};\n`;

fs.writeFileSync(outputPath, contents);
console.log(`Generated ${buildings.length} OSM buildings -> ${outputPath}`);
