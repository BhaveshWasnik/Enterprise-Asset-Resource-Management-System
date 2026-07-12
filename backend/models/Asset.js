import mongoose from "mongoose";

const assetSchema = new mongoose.Schema(
  {
    assetTag: {
      type: String,
      unique: true,
    },

    name: {
      type: String,
      required: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },

    serialNumber: {
      type: String,
    },

    acquisitionDate: Date,

    acquisitionCost: Number,

    condition: {
      type: String,
      enum: ["Excellent", "Good", "Fair", "Poor"],
      default: "Good",
    },

    location: String,

    isBookable: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: [
        "Available",
        "Allocated",
        "Reserved",
        "UnderMaintenance",
        "Lost",
        "Retired",
        "Disposed",
      ],
      default: "Available",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Asset", assetSchema);