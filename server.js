const express = require("express");
const GtfsRealtimeBindings = require("gtfs-realtime-bindings");
const path = require("path");

const app = express();
const PORT = 3000;
const FEED_URL = "https://truetime.portauthority.org/gtfsrt-bus/vehicles";

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/vehicles", async (req, res) => {
  try {
    const response = await fetch(FEED_URL);
    if (!response.ok) {
      throw new Error(`Feed returned ${response.status}`);
    }

    const buffer = await response.arrayBuffer();
    const feed = GtfsRealtimeBindings.transit_realtime.FeedMessage.decode(
      new Uint8Array(buffer)
    );

    const vehicles = feed.entity
      .filter((e) => e.vehicle && e.vehicle.position)
      .map((e) => ({
        id: e.id,
        vehicleId: e.vehicle.vehicle?.id,
        routeId: e.vehicle.trip?.routeId,
        tripId: e.vehicle.trip?.tripId,
        latitude: e.vehicle.position.latitude,
        longitude: e.vehicle.position.longitude,
        bearing: e.vehicle.position.bearing,
        speed: e.vehicle.position.speed,
        timestamp: Number(e.vehicle.timestamp),
      }));

    res.json(vehicles);
  } catch (err) {
    console.error("Error fetching vehicle data:", err.message);
    res.status(502).json({ error: "Failed to fetch vehicle data" });
  }
});

app.listen(PORT, () => {
  console.log(`PRT Bus Tracker running at http://localhost:${PORT}`);
});
