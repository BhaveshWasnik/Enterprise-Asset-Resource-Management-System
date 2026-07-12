import mongoose from "mongoose";

const allocationSchema = new mongoose.Schema(
  {
    asset: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Asset",
      required: true,
    },

    employee: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    allocatedDate: {
      type: Date,
      default: Date.now,
    },

    expectedReturnDate: Date,

    status: {
      type: String,
      enum: ["Allocated", "Returned"],
      default: "Allocated",
    },

    notes: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Allocation", allocationSchema);