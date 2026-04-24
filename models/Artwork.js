import mongoose from "mongoose";

const ArtworkSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    artist: {
      type: String,
      required: true,
      trim: true,
      default: "Unknown artist",
    },
    department: {
      type: String,
      trim: true,
      default: "Unassigned",
    },
    classification: {
      type: String,
      trim: true,
      default: "Unclassified",
    },
    date: {
      type: String,
      trim: true,
      default: "",
    },
    sortYear: {
      type: Number,
      default: null,
    },
    hasSortYear: {
      type: Boolean,
      default: false,
    },
    medium: {
      type: String,
      trim: true,
      default: "",
    },
    thumbnailUrl: {
      type: String,
      trim: true,
      default: "",
    },
    sourceUrl: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

ArtworkSchema.index({
  title: "text",
  artist: "text",
  department: "text",
  classification: "text",
});

ArtworkSchema.index({ sortYear: 1 });
ArtworkSchema.index({ hasSortYear: -1, sortYear: 1 });

export default mongoose.models.Artwork ||
  mongoose.model("Artwork", ArtworkSchema);
