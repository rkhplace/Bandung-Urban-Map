import {
  Cartesian2,
  Cartesian3,
  Cesium3DTileStyle,
  Color,
  HeadingPitchRange,
  ImageryLayer,
  Ion,
  LabelStyle,
  Math as CesiumMath,
  Matrix4,
  OpenStreetMapImageryProvider,
  Viewer,
  VerticalOrigin,
  createOsmBuildingsAsync,
  createWorldTerrainAsync,
} from "cesium";
import { Info, Minus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { osmBandungBuildings } from "../../data/osmBandungBuildings";
import type { FloodRiskArea, PublicFacility, Report, Sensor, Status } from "../../types";
import type { MapLayers } from "./MapLayerControl";

const cesiumIonToken = import.meta.env.VITE_CESIUM_ION_TOKEN;
Ion.defaultAccessToken = cesiumIonToken ?? "";

const statusColor: Record<Status, Color> = {
  normal: Color.fromCssColorString("#10b981"),
  warning: Color.fromCssColorString("#f59e0b"),
  critical: Color.fromCssColorString("#ef4444"),
};

const sensorHeight = {
  normal: 90,
  warning: 145,
  critical: 210,
};

const overtureRelease = "2026-06-17.0";

const buildingColor = (buildingType: string, height: number) => {
  if (height >= 120) return Color.fromCssColorString("#f8fafc").withAlpha(0.88);
  if (height >= 70) return Color.fromCssColorString("#71717a").withAlpha(0.92);
  if (["hotel", "office", "commercial", "retail"].includes(buildingType)) {
    return Color.fromCssColorString("#0f766e").withAlpha(0.96);
  }
  if (["school", "university", "hospital"].includes(buildingType)) {
    return Color.fromCssColorString("#2563eb").withAlpha(0.94);
  }
  return Color.fromCssColorString("#334155").withAlpha(0.96);
};

const addOvertureBuildingsPreview = (viewer: Viewer) => {
  osmBandungBuildings.forEach((building) => {
    const visualHeight = Math.max(10, Math.min(building.height, 140));

    viewer.entities.add({
      name: building.name,
      description: `Overture Maps building footprint<br/>Source: ${building.buildingType}<br/>Estimated height: ${building.height} m<br/>Release: ${overtureRelease}`,
      polygon: {
        hierarchy: Cartesian3.fromDegreesArray(building.coordinates.flatMap(([lat, lon]) => [lon, lat])),
        material: buildingColor(building.buildingType, visualHeight),
        outline: true,
        outlineColor: Color.BLACK.withAlpha(0.42),
        height: 4,
        extrudedHeight: visualHeight + 4,
      },
    });
  });
};

const setBandungObliqueCamera = (viewer: Viewer) => {
  const target = Cartesian3.fromDegrees(107.6124, -6.9091, 0);
  viewer.camera.lookAt(
    target,
    new HeadingPitchRange(CesiumMath.toRadians(18), CesiumMath.toRadians(-30), 3000),
  );
  viewer.camera.lookAtTransform(Matrix4.IDENTITY);
};

export function BandungCesiumTwin({
  sensors,
  reports,
  floodAreas,
  facilities = [],
  layers,
}: {
  sensors: Sensor[];
  reports: Report[];
  floodAreas: FloodRiskArea[];
  facilities?: PublicFacility[];
  layers: MapLayers;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const viewerRef = useRef<Viewer | null>(null);
  const [buildingStatus, setBuildingStatus] = useState<"loading" | "ready" | "fallback">("loading");
  const [terrainStatus, setTerrainStatus] = useState<"loading" | "ready" | "flat">("loading");
  const [infoCardState, setInfoCardState] = useState<"open" | "collapsed" | "closed">("open");

  useEffect(() => {
    if (!containerRef.current) return;
    let cancelled = false;

    const viewer = new Viewer(containerRef.current, {
      animation: false,
      baseLayerPicker: false,
      fullscreenButton: false,
      geocoder: false,
      homeButton: false,
      infoBox: true,
      navigationHelpButton: false,
      sceneModePicker: false,
      selectionIndicator: true,
      timeline: false,
      baseLayer: new ImageryLayer(new OpenStreetMapImageryProvider({
        url: "https://tile.openstreetmap.org/",
      })),
    });

    viewer.scene.globe.depthTestAgainstTerrain = false;
    setBandungObliqueCamera(viewer);

    viewerRef.current = viewer;

    const hasIonToken = Boolean(cesiumIonToken && cesiumIonToken !== "your_cesium_ion_token_here");

    const loadTerrain = async () => {
      if (!hasIonToken) {
        setTerrainStatus("flat");
        return;
      }

      try {
        viewer.terrainProvider = await createWorldTerrainAsync({
          requestVertexNormals: true,
          requestWaterMask: true,
        });
        if (cancelled || viewer.isDestroyed()) return;
        viewer.scene.globe.depthTestAgainstTerrain = true;
        setTerrainStatus("ready");
      } catch (error) {
        console.warn("Cesium World Terrain unavailable, using flat ellipsoid terrain.", error);
        setTerrainStatus("flat");
      }
    };

    const loadBuildings = async () => {
      if (!hasIonToken) {
        setBuildingStatus("fallback");
        return;
      }

      try {
        const buildingsTileset = await createOsmBuildingsAsync({
          style: new Cesium3DTileStyle({
            color: {
              conditions: [
                ["${feature['building:material']} === 'glass'", "color('skyblue', 0.55)"],
                ["${feature['building:material']} === 'concrete'", "color('slategrey', 0.78)"],
                ["${feature['building:material']} === 'brick'", "color('indianred', 0.8)"],
                ["${feature['building:material']} === 'metal'", "color('lightsteelblue', 0.72)"],
                ["true", "color('#4b5563', 0.78)"],
              ],
            },
          }),
        });

        if (cancelled || viewer.isDestroyed()) return;
        viewer.scene.primitives.add(buildingsTileset);
        setBuildingStatus("ready");
      } catch (error) {
        console.warn("Cesium OSM Buildings unavailable, using concept blocks fallback.", error);
        setBuildingStatus("fallback");
      }
    };

    void loadTerrain();
    void loadBuildings();

    return () => {
      cancelled = true;
      viewer.destroy();
      viewerRef.current = null;
    };
  }, []);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer) return;

    viewer.entities.removeAll();
    if (buildingStatus !== "ready") {
      addOvertureBuildingsPreview(viewer);
    }

    sensors
      .filter((sensor) => {
        if (sensor.type === "Air Quality") return layers.air;
        if (sensor.type === "Flood Sensor") return layers.floodSensors;
        if (sensor.type === "Traffic Sensor") return layers.traffic;
        return true;
      })
      .forEach((sensor) => {
        const color = statusColor[sensor.status];
        const height = sensorHeight[sensor.status];

        viewer.entities.add({
          name: sensor.name,
          description: `<strong>${sensor.type}</strong><br/>${sensor.locationName}, ${sensor.district}<br/>${sensor.value} ${sensor.unit}`,
          position: Cartesian3.fromDegrees(sensor.longitude, sensor.latitude, height),
          cylinder: {
            length: height,
            topRadius: 18,
            bottomRadius: 18,
            material: color.withAlpha(0.72),
            outline: true,
            outlineColor: Color.WHITE.withAlpha(0.72),
          },
          point: {
            pixelSize: 12,
            color,
            outlineColor: Color.WHITE,
            outlineWidth: 2,
          },
          label: {
            text: sensor.locationName,
            font: "12px Inter, sans-serif",
            fillColor: Color.WHITE,
            outlineColor: Color.BLACK,
            outlineWidth: 3,
            style: LabelStyle.FILL_AND_OUTLINE,
            verticalOrigin: VerticalOrigin.BOTTOM,
            pixelOffset: new Cartesian2(0, -18),
          },
        });
      });

    if (layers.reports) {
      reports.forEach((report) => {
        viewer.entities.add({
          name: report.title,
          description: `${report.category}<br/>${report.locationName}, ${report.district}<br/>Prioritas: ${report.priority}`,
          position: Cartesian3.fromDegrees(report.longitude, report.latitude, 110),
          point: {
            pixelSize: 13,
            color: Color.fromCssColorString("#18181b"),
            outlineColor: Color.WHITE,
            outlineWidth: 2,
          },
          label: {
            text: "Report",
            font: "11px Inter, sans-serif",
            fillColor: Color.WHITE,
            outlineColor: Color.BLACK,
            outlineWidth: 3,
            style: LabelStyle.FILL_AND_OUTLINE,
            pixelOffset: new Cartesian2(0, -18),
          },
        });
      });
    }

    if (layers.facilities) {
      facilities.forEach((facility) => {
        viewer.entities.add({
          name: facility.name,
          description: `${facility.type}<br/>${facility.district}`,
          position: Cartesian3.fromDegrees(facility.longitude, facility.latitude, 75),
          box: {
            dimensions: new Cartesian3(90, 90, 150),
            material: Color.fromCssColorString("#2563eb").withAlpha(0.6),
            outline: true,
            outlineColor: Color.WHITE,
          },
        });
      });
    }

    if (layers.floodAreas) {
      floodAreas.forEach((area) => {
        const color = statusColor[area.riskLevel];
        viewer.entities.add({
          name: area.name,
          description: `${area.district}<br/>Populasi terdampak: ${area.affectedPopulation.toLocaleString("id-ID")}`,
          polygon: {
            hierarchy: Cartesian3.fromDegreesArray(area.coordinates.flatMap(([lat, lon]) => [lon, lat])),
            material: color.withAlpha(0.34),
            outline: true,
            outlineColor: color,
            height: 10,
            extrudedHeight: area.riskLevel === "critical" ? 95 : 55,
          },
        });
      });
    }

    setBandungObliqueCamera(viewer);
  }, [buildingStatus, facilities, floodAreas, layers, reports, sensors]);

  return (
    <div className="relative h-full min-h-[560px] overflow-hidden rounded-2xl bg-slate-950">
      <div ref={containerRef} className="h-full w-full" />
      {infoCardState === "closed" ? (
        <button
          type="button"
          aria-label="Show building information"
          onClick={() => setInfoCardState("open")}
          className="absolute left-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full border border-white/25 bg-zinc-950/68 text-white shadow-2xl shadow-zinc-950/25 backdrop-blur-2xl transition hover:bg-zinc-900/82"
        >
          <Info className="h-4 w-4" />
        </button>
      ) : (
        <div className="absolute left-4 top-4 z-10 max-w-72 rounded-2xl border border-white/25 bg-zinc-950/68 p-4 text-white shadow-2xl shadow-zinc-950/25 backdrop-blur-2xl">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-200">3D Digital Twin</p>
              <p className="mt-1 text-sm font-semibold">Bandung Overture Buildings Scene</p>
            </div>
            <div className="flex shrink-0 gap-1">
              <button
                type="button"
                aria-label={infoCardState === "collapsed" ? "Expand building information" : "Collapse building information"}
                onClick={() => setInfoCardState((state) => (state === "collapsed" ? "open" : "collapsed"))}
                className="grid h-7 w-7 place-items-center rounded-full bg-white/10 text-zinc-100 transition hover:bg-white/18"
              >
                {infoCardState === "collapsed" ? <Info className="h-3.5 w-3.5" /> : <Minus className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                aria-label="Close building information"
                onClick={() => setInfoCardState("closed")}
                className="grid h-7 w-7 place-items-center rounded-full bg-white/10 text-zinc-100 transition hover:bg-white/18"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
          {infoCardState === "open" && (
            <>
              <p className="mt-2 text-xs leading-5 text-slate-300">
                {buildingStatus === "ready"
                  ? "Cesium OSM Buildings 3D Tiles are active. Overture data remains available as the local high-coverage fallback."
                  : `Overture Maps release ${overtureRelease} is active. The current viewport renders ${osmBandungBuildings.length.toLocaleString("id-ID")} Bandung building footprints with height inferred from height, floors, or fallback estimates.`}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <p className="inline-flex rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-zinc-100">
                  Buildings: {buildingStatus === "ready" ? "OSM 3D Tiles" : buildingStatus === "loading" ? "Loading Overture" : "Overture Latest"}
                </p>
                <p className="inline-flex rounded-full bg-white/12 px-3 py-1 text-xs font-semibold text-zinc-100">
                  Terrain: {terrainStatus === "ready" ? "World Terrain" : terrainStatus === "loading" ? "Loading" : "Flat"}
                </p>
              </div>
              <p className="mt-2 text-[11px] leading-4 text-slate-400">
                Local source: Overture Buildings · latest {overtureRelease}
              </p>
            </>
          )}
        </div>
      )}
      <div className="pointer-events-none absolute bottom-4 left-4 flex gap-2 text-xs font-semibold text-white">
        <span className="rounded-full bg-emerald-500 px-3 py-1">Normal</span>
        <span className="rounded-full bg-amber-500 px-3 py-1">Warning</span>
        <span className="rounded-full bg-red-500 px-3 py-1">Critical</span>
      </div>
    </div>
  );
}
