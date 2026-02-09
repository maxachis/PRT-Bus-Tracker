# PRT Bus Tracker

Real-time map of Pittsburgh Regional Transit buses, powered by PRT's GTFS Realtime feed.

![Node.js](https://img.shields.io/badge/node-%3E%3D18-brightgreen)

## Setup

```bash
npm install
npm start
```

Open **http://localhost:3000**

## How It Works

A Node.js backend fetches the [PRT TrueTime GTFS-RT vehicle positions feed](https://truetime.portauthority.org/gtfsrt-bus/vehicles), decodes the Protocol Buffer binary data, and serves it as JSON. The frontend plots each bus on a [Leaflet.js](https://leafletjs.com/) map with markers that show route number, direction of travel, and speed. Positions refresh every 15 seconds.

## API

`GET /api/vehicles` returns an array of vehicle objects:

```json
{
  "id": "1",
  "vehicleId": "6351",
  "routeId": "57",
  "tripId": "8724010",
  "latitude": 40.415,
  "longitude": -79.925,
  "bearing": 66,
  "speed": 4.917,
  "timestamp": 1770602676
}
```

## Dependencies

- [Express](https://expressjs.com/) — HTTP server and static file serving
- [gtfs-realtime-bindings](https://github.com/MobilityData/gtfs-realtime-bindings) — GTFS-RT protobuf decoding
- [Leaflet](https://leafletjs.com/) — Interactive map (loaded via CDN)
- [OpenStreetMap](https://www.openstreetmap.org/) — Map tiles
