import { connectToDatabase, extractSortYear } from "@/lib/db";
import Artwork from "@/models/Artwork";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildQuery({ search, department, classification }) {
  const query = {};

  if (search) {
    const regex = new RegExp(escapeRegex(search), "i");
    query.$or = [
      { title: regex },
      { artist: regex },
      { department: regex },
      { classification: regex },
      { medium: regex },
      { date: regex },
    ];
  }

  if (department) {
    query.department = department;
  }

  if (classification) {
    query.classification = classification;
  }

  return query;
}

function buildSort(sort) {
  const sorts = {
    "title-asc": { title: 1 },
    "title-desc": { title: -1 },
    "date-asc": { hasSortYear: -1, sortYear: 1, date: 1, title: 1 },
    "date-desc": { hasSortYear: -1, sortYear: -1, date: -1, title: 1 },
    newest: { createdAt: -1 },
  };

  return sorts[sort] || sorts["title-asc"];
}

export async function listArtworks(options) {
  await connectToDatabase();

  const { page, limit, sort } = options;
  const query = buildQuery(options);
  const skip = (page - 1) * limit;

  const [data, total] = await Promise.all([
    Artwork.find(query)
      .sort(buildSort(sort))
      .skip(skip)
      .limit(limit)
      .lean(),
    Artwork.countDocuments(query),
  ]);

  return {
    data,
    meta: {
      total,
      page,
      limit,
      pages: Math.max(Math.ceil(total / limit), 1),
    },
  };
}

export async function getArtworkById(id) {
  await connectToDatabase();

  return Artwork.findById(id).lean();
}

export async function createArtwork(payload) {
  await connectToDatabase();

  return Artwork.create(withSortYear(payload));
}

export async function updateArtwork(id, payload) {
  await connectToDatabase();

  return Artwork.findByIdAndUpdate(id, withSortYear(payload), {
    new: true,
    runValidators: true,
  }).lean();
}

export async function deleteArtwork(id) {
  await connectToDatabase();

  return Artwork.findByIdAndDelete(id).lean();
}

export async function getArtworkStats(filters = {}) {
  await connectToDatabase();

  const query = buildQuery(filters);

  const [total, filtered, topDepartment, departments, classifications] =
    await Promise.all([
      Artwork.countDocuments(),
      Artwork.countDocuments(query),
      getTopDepartment(query),
      Artwork.distinct("department"),
      Artwork.distinct("classification"),
    ]);

  return {
    total,
    filtered,
    topDepartment,
    departments: departments.filter(Boolean).sort(),
    classifications: classifications.filter(Boolean).sort(),
  };
}

async function getTopDepartment(query = {}) {
  const result = await Artwork.aggregate([
    { $match: query },
    { $group: { _id: "$department", count: { $sum: 1 } } },
    { $sort: { count: -1, _id: 1 } },
    { $limit: 1 },
  ]);

  return result[0]?._id || "N/A";
}

function withSortYear(payload) {
  if (!Object.prototype.hasOwnProperty.call(payload, "date")) {
    return payload;
  }

  const sortYear = extractSortYear(payload.date);

  return {
    ...payload,
    sortYear,
    hasSortYear: sortYear !== null,
  };
}
