const fs = require("fs");
const path = require("path");

const outputPath = path.resolve(__dirname, "../../../work/overpass-bandung-buildings.json");
const endpoints = ["https://overpass-api.de/api/interpreter", "https://overpass.kumi.systems/api/interpreter"];

const bounds = {
  south: -6.948,
  west: 107.582,
  north: -6.882,
  east: 107.668,
};

const rows = 5;
const cols = 5;
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const tileBounds = () => {
  const latStep = (bounds.north - bounds.south) / rows;
  const lonStep = (bounds.east - bounds.west) / cols;
  const tiles = [];

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      tiles.push({
        south: bounds.south + row * latStep,
        west: bounds.west + col * lonStep,
        north: bounds.south + (row + 1) * latStep,
        east: bounds.west + (col + 1) * lonStep,
      });
    }
  }

  return tiles;
};

const queryTile = async (tile, endpoint) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 18000);
  const query = `[out:json][timeout:35];
way["building"](${tile.south.toFixed(6)},${tile.west.toFixed(6)},${tile.north.toFixed(6)},${tile.east.toFixed(6)});
out geom;`;

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        "User-Agent": "BandungUrbanDashboard/1.0",
      },
      body: new URLSearchParams({ data: query }),
      signal: controller.signal,
    });

    const text = await response.text();
    if (!response.ok) {
      throw new Error(`${response.status} ${response.statusText}: ${text.slice(0, 160)}`);
    }

    return JSON.parse(text).elements || [];
  } finally {
    clearTimeout(timeout);
  }
};

const savePayload = (byId) => {
  const payload = {
    version: 0.6,
    generator: "Bandung Urban Intelligence Dashboard Overpass chunk fetcher",
    osm3s: {
      timestamp_osm_base: new Date().toISOString(),
      copyright: "OpenStreetMap contributors, ODbL",
    },
    elements: Array.from(byId.values()),
  };

  fs.writeFileSync(outputPath, JSON.stringify(payload, null, 2));
};

(async () => {
  const byId = new Map();
  const tiles = tileBounds();

  for (let index = 0; index < tiles.length; index += 1) {
    const tile = tiles[index];
    let success = false;

    for (const endpoint of endpoints) {
      try {
        const elements = await queryTile(tile, endpoint);
        elements
          .filter((element) => element.type === "way" && Array.isArray(element.geometry))
          .forEach((element) => byId.set(element.id, element));
        console.log(
          `[${index + 1}/${tiles.length}] ${endpoint} -> ${elements.length} elements, ${byId.size} unique buildings`,
        );
        savePayload(byId);
        success = true;
        break;
      } catch (error) {
        console.warn(`[${index + 1}/${tiles.length}] ${endpoint} failed: ${error.message}`);
      }
    }

    if (!success) {
      console.warn(`[${index + 1}/${tiles.length}] skipped after all endpoints failed`);
    }

    await sleep(650);
  }
  savePayload(byId);
  console.log(`Saved ${byId.size} unique OSM building ways -> ${outputPath}`);
})();
