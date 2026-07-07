const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const projectRoot = path.resolve(__dirname, "..");
const pythonRoot = path.resolve(
  process.env.LOCALAPPDATA || "",
  "..",
);

const defaultCli = path.resolve(
  process.env.USERPROFILE || "",
  ".cache/codex-runtimes/codex-primary-runtime/dependencies/python/Scripts/overturemaps.exe",
);

const cli = process.env.OVERTUREMAPS_CLI || defaultCli;
const outputPath = path.resolve(projectRoot, "../../work/overture-bandung-buildings.geojson");
const bbox = process.env.OVERTURE_BBOX || "107.54,-6.97,107.72,-6.84";
const release = process.env.OVERTURE_RELEASE || "";

if (!fs.existsSync(cli)) {
  console.error(`overturemaps CLI not found at ${cli}`);
  console.error("Install it with: python -m pip install overturemaps");
  process.exit(1);
}

fs.mkdirSync(path.dirname(outputPath), { recursive: true });

const args = [
  "download",
  "--bbox",
  bbox,
  "-f",
  "geojson",
  "-t",
  "building",
  "-o",
  outputPath,
  "--request_timeout",
  process.env.OVERTURE_REQUEST_TIMEOUT || "240",
];

if (release) {
  args.push("-r", release);
}

console.log(`Downloading Overture Buildings (${release || "latest"}) for bbox ${bbox}`);
console.log(`Output: ${outputPath}`);

const result = spawnSync(cli, args, {
  stdio: "inherit",
  shell: false,
});

if (result.status !== 0) {
  process.exit(result.status || 1);
}

console.log("Overture download complete.");

