const express = require("express");
const fs = require("node:fs/promises");
const path = require("node:path");
const crypto = require("node:crypto");

const app = express();
const port = Number(process.env.PORT) || 3000;
const rootDir = __dirname;
const submissionsDir = path.join(rootDir, "data");
const submissionsFile = path.join(submissionsDir, "submissions.jsonl");

const requiredFields = [
  "site",
  "description",
  "technician",
  "registration",
  "datetime",
  "odometer",
  "tyres",
  "wheel_nuts",
  "safety_triangle",
  "spare_tyre",
  "fuel",
  "oil_level",
  "coolant_level",
  "water_level",
  "battery",
  "wipers",
  "washer_fluid",
  "transmission_fluid",
  "steering_fluid",
  "gauges",
  "seat_belts",
  "engine_lights",
  "engine_sounds",
  "headlights",
  "taillights",
  "indicators",
  "hazards",
  "rotating_light",
  "hooter",
  "reverse_hooter",
  "mirrors",
  "front_left",
  "left_side",
  "rear_left",
  "front_right",
  "right_side",
  "rear_right",
  "front_body",
  "back_body",
  "tow_hitch",
  "hand_brake",
  "neutral_brakes",
  "service_brakes",
  "fire_ext",
  "stop_blocks",
  "buggy_whip",
  "misc_triangle",
  "first_aid",
  "mine_permit",
  "drivers_licence",
  "pit_licence",
  "fixed_prob",
  "reported_prob",
  "operational",
  "eng_signature",
  "operator_signature"
];

app.use(express.json({ limit: "1mb" }));
app.use(express.static(rootDir));

app.get("/", (_req, res) => {
  res.sendFile(path.join(rootDir, "vehicle_inspection.html"));
});

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/submissions", async (req, res) => {
  const payload = req.body;
  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return res.status(400).json({ error: "Invalid request body." });
  }

  const missingField = requiredFields.find((field) => {
    const value = payload[field];
    return typeof value !== "string" || value.trim() === "";
  });

  if (missingField) {
    return res.status(400).json({ error: `Missing or empty required field: ${missingField}` });
  }

  const submission = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    ...payload
  };

  await fs.mkdir(submissionsDir, { recursive: true });
  await fs.appendFile(submissionsFile, `${JSON.stringify(submission)}\n`, "utf8");

  return res.status(201).json({ message: "Submission stored.", id: submission.id });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Checklist app running on port ${port}`);
});
