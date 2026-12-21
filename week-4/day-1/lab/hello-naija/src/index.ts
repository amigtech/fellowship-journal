import express from "express";
import { locations } from "./data/locations.js";

const app = express();

// Check if the API is working
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Get all locations or filter by country and region
app.get("/locations", (req, res) => {
  const { country, region } = req.query;

  let results = locations;

  if (country) {
    results = results.filter(
      (location) =>
        location.country.toLowerCase() === String(country).toLowerCase()
    );
  }

  if (region) {
    results = results.filter(
      (location) =>
        location.region.toLowerCase() === String(region).toLowerCase()
    );
  }

  res.json(results);
});

// Get Nigeria's six geopolitical zones
app.get("/regions", (req, res) => {
  const regions = [
    "North Central",
    "North East",
    "North West",
    "South East",
    "South South",
    "South West"
  ];

  res.json(regions);
});

// Get the countries available in our data
app.get("/countries", (req, res) => {
  const countries = [...new Set(locations.map((location) => location.country))];

  res.json(countries);
});

// Bonus: Provide basic API information
app.get("/", (req, res) => {
  res.json({
    name: "Hello Naija API",
    version: "1.0.0",
    routes: ["/health", "/locations", "/regions", "/countries"]
  });
});

// Start the server
app.listen(3000, () => {
  console.log("Hello Naija API running on port 3000");
});
