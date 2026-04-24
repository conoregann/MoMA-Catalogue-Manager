import fs from "node:fs/promises";
import path from "node:path";
import mongoose from "mongoose";
import { MongoMemoryServer } from "mongodb-memory-server";
import Artwork from "@/models/Artwork";

const seedLimit = Number(process.env.SEED_LIMIT || 1000);

const sampleArtworks = [
  {
    title: "The Starry Night",
    artist: "Vincent van Gogh",
    department: "Painting & Sculpture",
    classification: "Painting",
    date: "1889",
    sortYear: 1889,
    hasSortYear: true,
    medium: "Oil on canvas",
    thumbnailUrl: "",
    sourceUrl: "https://www.moma.org/collection/works/79802",
  },
  {
    title: "Campbell's Soup Cans",
    artist: "Andy Warhol",
    department: "Painting & Sculpture",
    classification: "Painting",
    date: "1962",
    sortYear: 1962,
    hasSortYear: true,
    medium: "Synthetic polymer paint on canvas",
    thumbnailUrl: "",
    sourceUrl: "https://www.moma.org/collection/works/79809",
  },
];

let cached = globalThis.mongooseConnection;

if (!cached) {
  cached = globalThis.mongooseConnection = {
    connection: null,
    promise: null,
    memoryServer: null,
    memoryServerPromise: null,
    seeded: false,
    seedPromise: null,
  };
}

function toText(value, fallback = "") {
  if (Array.isArray(value)) {
    return value.filter(Boolean).join(", ") || fallback;
  }

  if (value === null || value === undefined) {
    return fallback;
  }

  return String(value).trim() || fallback;
}

function normalizeArtwork(item) {
  const date = toText(item.Date);
  const sortYear = extractSortYear(date);

  return {
    title: toText(item.Title, "Untitled"),
    artist: toText(item.Artist, "Unknown artist"),
    department: toText(item.Department, "Unassigned"),
    classification: toText(item.Classification, "Unclassified"),
    date,
    sortYear,
    hasSortYear: sortYear !== null,
    medium: toText(item.Medium),
    thumbnailUrl: toText(item.ThumbnailURL),
    sourceUrl: toText(item.URL),
  };
}

export function extractSortYear(dateValue) {
  const dateText = toText(dateValue);
  const match = dateText.match(/\b(1[0-9]{3}|20[0-9]{2})\b/);

  return match ? Number(match[1]) : null;
}

function getDepartment(item) {
  return toText(item.Department, "Unassigned");
}

function selectVariedSeedRecords(records, limit) {
  const groupedByDepartment = new Map();

  records.forEach((record) => {
    const department = getDepartment(record);
    const group = groupedByDepartment.get(department) || [];

    group.push(record);
    groupedByDepartment.set(department, group);
  });

  const groups = [...groupedByDepartment.values()].sort(
    (first, second) => second.length - first.length,
  );
  const selectedRecords = [];
  let groupIndex = 0;

  while (selectedRecords.length < limit && groups.length > 0) {
    const group = groups[groupIndex];
    const record = group.shift();

    if (record) {
      selectedRecords.push(record);
    }

    if (group.length === 0) {
      groups.splice(groupIndex, 1);
    } else {
      groupIndex += 1;
    }

    if (groupIndex >= groups.length) {
      groupIndex = 0;
    }
  }

  return selectedRecords;
}

async function getMongoUri() {
  if (process.env.MONGODB_URI) {
    return process.env.MONGODB_URI;
  }

  if (!cached.memoryServerPromise) {
    cached.memoryServerPromise = MongoMemoryServer.create();
  }

  cached.memoryServer = await cached.memoryServerPromise;
  return cached.memoryServer.getUri();
}

export async function connectToDatabase() {
  if (cached.connection) {
    return cached.connection;
  }

  if (!cached.promise) {
    cached.promise = (async () => {
      const uri = await getMongoUri();
      return mongoose.connect(uri, {
        dbName: process.env.MONGODB_DB || "moma_catalogue",
      });
    })();
  }

  cached.connection = await cached.promise;
  await seedDatabase();

  return cached.connection;
}

async function loadSeedData() {
  const dataPath = path.join(process.cwd(), "data", "Artworks.json");

  try {
    const file = await fs.readFile(dataPath, "utf8");
    const records = JSON.parse(file);

    if (!Array.isArray(records)) {
      throw new Error("Artworks.json must contain an array of artwork records");
    }

    return selectVariedSeedRecords(records, seedLimit).map(normalizeArtwork);
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }

    return sampleArtworks;
  }
}

export async function seedDatabase() {
  if (cached.seeded) {
    return;
  }

  if (cached.seedPromise) {
    await cached.seedPromise;
    return;
  }

  cached.seedPromise = (async () => {
    const existingCount = await Artwork.countDocuments();

    if (existingCount === 0) {
      const seedData = await loadSeedData();
      await Artwork.insertMany(seedData);
    }

    cached.seeded = true;
  })();

  await cached.seedPromise;
}
