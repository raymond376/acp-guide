import fs from "fs";
import crypto from "crypto";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, "data.json");

function generateToken() {
  return crypto.randomBytes(16).toString("hex");
}

function readDB() {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify({ plans: [], nextId: 1 }, null, 2));
    }
    return JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
  } catch {
    return { plans: [], nextId: 1 };
  }
}

function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

export function getAllPlans() {
  const db = readDB();
  return db.plans.map(({ id, spokesperson_name, created_at, updated_at }) => ({
    id,
    spokesperson_name,
    created_at,
    updated_at,
  }));
}

export function getPlan(id) {
  const db = readDB();
  return db.plans.find((p) => p.id === id) || null;
}

export function getPlanByToken(token) {
  const db = readDB();
  return db.plans.find((p) => p.share_token === token) || null;
}

export function savePlan(planData, existingId) {
  const db = readDB();
  const now = new Date().toISOString();

  if (existingId) {
    const idx = db.plans.findIndex((p) => p.id === existingId);
    if (idx !== -1) {
      db.plans[idx] = {
        ...db.plans[idx],
        data: planData,
        spokesperson_name: planData.spokespersonName || null,
        updated_at: now,
      };
      writeDB(db);
      return { id: existingId, share_token: db.plans[idx].share_token, message: "Plan updated" };
    }
  }

  const id = db.nextId;
  const share_token = generateToken();
  db.plans.push({
    id,
    data: planData,
    spokesperson_name: planData.spokespersonName || null,
    share_token,
    created_at: now,
    updated_at: now,
  });
  db.nextId = id + 1;
  writeDB(db);
  return { id, share_token, message: "Plan created" };
}

export function deletePlan(id) {
  const db = readDB();
  const idx = db.plans.findIndex((p) => p.id === id);
  if (idx === -1) return false;
  db.plans.splice(idx, 1);
  writeDB(db);
  return true;
}
