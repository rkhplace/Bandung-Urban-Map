const fs = require("fs");
const path = require("path");

const inputPath = path.resolve(__dirname, "../../../work/overture-bandung-buildings.geojson");
const outputPath = path.resolve(__dirname, "../src/data/osmBandungBuildings.ts");
const maxBuildings = Number(process.env.MAX_OVERTURE_BUILDINGS || process.env.MAX_OSM_BUILDINGS || 120000);
const center = { lat: -6.9147, lon: 107.6098 };

const parseHeight = (properties = {}, index) => {
  const height = Number(properties.height);
  if (Number.isFinite(height) && height > 0) return Math.min(height, 180);

  const floors = Number(properties.num_floors);
  if (Number.isFinite(floors) && floors > 0) return Math.min(floors * 3.4, 170);

  return 8 + (index % 6) * 3;
};

const getName = (properties = {}, index) => {
  const primary = properties.names?.primary;
  if (typeof primary === "string" && primary.trim()) return primary.trim();
  return `Bandung Overture Building ${index + 1}`;
};

const getSource = (properties = {}) => {
  const source = properties.sources?.[0]?.dataset;
  return typeof source === "string" && source.trim() ? source.trim() : "Overture Maps";
};

const ringsFromGeometry = (geometry) => {
  if (!geometry) return [];
  if (geometry.type === "Polygon") return [geometry.coordinates?.[0] || []];
  if (geometry.type === "MultiPolygon") {
    return (geometry.coordinates || []).map((polygon) => polygon?.[0] || []);
  }
  return [];
};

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

const raw = JSON.parse(fs.readFileSync(inputPath, "utf8"));
const buildings = [];

for (const [featureIndex, feature] of (raw.features || []).entries()) {
  const rings = ringsFromGeometry(feature.geometry);
  for (const [ringIndex, ring] of rings.entries()) {
    const coordinates = ring
      .map(([lon, lat]) => [Number(lat.toFixed(7)), Number(lon.toFixed(7))])
      .filter(([lat, lon]) => Number.isFinite(lat) && Number.isFinite(lon));

    const first = coordinates[0];
    const last = coordinates[coordinates.length - 1];
    const closed =
      first && last && Math.abs(first[0] - last[0]) < 0.0000001 && Math.abs(first[1] - last[1]) < 0.0000001;
    const footprint = closed ? coordinates.slice(0, -1) : coordinates;

    if (footprint.length < 3) continue;

    buildings.push({
      id: `OVERTURE-${feature.id}${rings.length > 1 ? `-${ringIndex}` : ""}`,
      name: getName(feature.properties, featureIndex),
      buildingType: getSource(feature.properties),
      height: Math.round(parseHeight(feature.properties, featureIndex)),
      coordinates: footprint,
      distanceToCore: distanceToCore(footprint),
    });
  }
}

const selected = buildings
  .sort((a, b) => a.distanceToCore - b.distanceToCore)
  .slice(0, maxBuildings)
  .map(({ distanceToCore: _distanceToCore, ...building }) => building);

const contents = `import type { OsmBuilding } from "../types";\n\nexport const osmBandungBuildings: OsmBuilding[] = ${JSON.stringify(selected, null, 2)};\n`;

fs.writeFileSync(outputPath, contents);
console.log(`Generated ${selected.length} Overture buildings -> ${outputPath}`);
