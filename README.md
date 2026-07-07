# Bandung Urban Intelligence Dashboard

Prototype **Smart City Geospatial Dashboard and 3D Urban Digital Twin for Bandung**.

Bandung Urban Intelligence Dashboard adalah aplikasi frontend modern untuk monitoring data perkotaan berbasis peta. Project ini dirancang sebagai konsep dashboard smart city, urban intelligence, dan digital twin untuk Kota Bandung, dengan fokus pada WebGIS, sensor kota, laporan warga, risiko banjir, traffic monitoring, fasilitas publik, terrain 3D, dan insight berbasis data.

## Fitur Utama

- Dashboard KPI: total sensor aktif, laporan warga, risiko banjir, kualitas udara, dan kepadatan lalu lintas.
- Peta interaktif Kota Bandung dengan React Leaflet dan OpenStreetMap tile.
- Mode **3D Digital Twin** berbasis CesiumJS untuk scene geospatial 3D.
- Real 3D building layer menggunakan Cesium OSM Buildings / 3D Tiles jika `VITE_CESIUM_ION_TOKEN` tersedia.
- Fallback 3D buildings dari **120.000 Overture Maps Buildings footprints** release `2026-06-17.0` untuk area Bandung.
- Cesium World Terrain otomatis aktif jika token Cesium ion tersedia; tanpa token scene tetap berjalan dengan terrain flat.
- Glassmorphism UI dengan floating top navbar, collapsible sidebar, dan compact full-height map layout.
- Marker sensor dan laporan warga dengan status warna konsisten: normal, warning, critical.
- Polygon area risiko banjir dengan detail panel.
- Urban Map full-height dengan toggle 2D Map / 3D Twin, layer control, dan filter kecamatan/status/rentang waktu.
- Halaman Sensors dengan filter tipe/status dan drawer detail sensor.
- Halaman Reports dengan summary card, filter kategori/prioritas, table, dan drawer detail.
- Halaman Analytics dengan chart tren AQI, laporan warga, traffic density, distribusi sensor, dan risk score kecamatan.
- Halaman Districts untuk ringkasan kecamatan Bandung.
- Service layer mock yang siap diganti ke API backend/Swagger.

## Tech Stack

- React + TypeScript
- Vite
- Tailwind CSS
- React Router
- TanStack Query
- Axios
- React Leaflet
- CesiumJS
- Recharts
- Zustand
- Lucide React

## Cara Menjalankan

```bash
npm install
npm run dev
```

Opsional untuk real 3D buildings Cesium:

```bash
cp .env.example .env
```

Lalu isi:

```env
VITE_CESIUM_ION_TOKEN=token_cesium_ion_kamu
```

Tanpa token, mode 3D tetap berjalan dengan footprint gedung Overture Maps lokal, sensor towers, report points, fasilitas publik, dan flood-risk volumes. Dengan token, Cesium akan mencoba memuat World Terrain dan OSM Buildings 3D Tiles.

Build production:

```bash
npm run build
```

Preview build:

```bash
npm run preview
```

## Struktur Folder

```text
src/
  api/
    axiosClient.ts
    endpoints.ts
  services/
    sensorService.ts
    reportService.ts
    districtService.ts
    analyticsService.ts
  data/
    mockSensors.ts
    mockReports.ts
    mockDistricts.ts
    mockFloodAreas.ts
    mockAnalytics.ts
    osmBandungBuildings.ts
  components/
    layout/
    dashboard/
    map/
    charts/
    tables/
    ui/
  pages/
    DashboardPage.tsx
    UrbanMapPage.tsx
    SensorsPage.tsx
    ReportsPage.tsx
    AnalyticsPage.tsx
    DistrictsPage.tsx
    SettingsPage.tsx
  store/
  types/
  utils/
public/
  cesium/
    Assets/
    ThirdParty/
    Widgets/
    Workers/
```

Folder `public/cesium` berisi runtime asset Cesium agar worker, widget, dan asset 3D dapat dimuat saat development maupun production build.

## Overture Building Footprints

Project ini menyertakan dataset lokal `src/data/osmBandungBuildings.ts` yang dihasilkan dari Overture Maps Buildings release `2026-06-17.0`. Dataset tersebut berisi footprint gedung Bandung dan estimasi tinggi dari field Overture seperti `height`, `num_floors`, atau fallback estimasi.

Script generator tersedia di:

```text
scripts/fetchOvertureBuildings.cjs
scripts/generateOvertureBuildings.cjs
scripts/generateOsmBuildings.cjs
```

Alur Overture:

```bash
npm run buildings:overture
```

Perintah tersebut akan:

1. Mengunduh Overture Buildings untuk bbox Bandung ke `work/overture-bandung-buildings.geojson`.
2. Menghasilkan `src/data/osmBandungBuildings.ts`.
3. Cesium merender footprint sebagai extruded polygon.

Untuk membatasi jumlah bangunan:

```bash
MAX_OVERTURE_BUILDINGS=120000 npm run buildings:overture:generate
```

## Integrasi API / Swagger

Data saat ini berasal dari mock lokal dengan delay singkat agar terasa seperti request API. Saat backend tersedia, service mock dapat diganti ke Axios request melalui `src/api/axiosClient.ts`.

Endpoint REST disiapkan di `src/api/endpoints.ts`:

```ts
export const ENDPOINTS = {
  sensors: "/api/v1/sensors",
  reports: "/api/v1/reports",
  districts: "/api/v1/districts",
  analyticsSummary: "/api/v1/analytics/summary",
  floodRiskAreas: "/api/v1/flood-risk-areas",
};
```

Project ini bisa dikembangkan dengan Swagger/OpenAPI. Data geospatial menggunakan `latitude`, `longitude`, dan polygon `coordinates`, sehingga struktur data siap untuk integrasi WebGIS atau backend smart city.
