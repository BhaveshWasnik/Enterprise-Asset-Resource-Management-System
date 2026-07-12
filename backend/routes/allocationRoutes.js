import express from "express";
import Allocation from "../models/Allocation.js";
import Asset from "../models/Asset.js";

const router = express.Router();

// API 1 - Allocate Asset
router.post("/", async (req, res) => {
  try {
    const { asset, employee, expectedReturnDate } = req.body;

    const selectedAsset = await Asset.findById(asset);

    if (!selectedAsset) {
      return res.status(404).json({
        message: "Asset not found",
      });
    }

    if (selectedAsset.status !== "Available") {
      return res.status(400).json({
        message: "Asset already allocated",
      });
    }

    const allocation = await Allocation.create({
      asset,
      employee,
      expectedReturnDate,
    });

    selectedAsset.status = "Allocated";
    await selectedAsset.save();

    res.status(201).json(allocation);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// API 2 - Get All Allocations
router.get("/", async (req, res) => {
  try {
    const allocations = await Allocation.find()
      .populate("asset", "assetTag name")
      .populate("employee", "name email");

    res.json(allocations);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// API 3 - Return Asset
router.put("/:id/return", async (req, res) => {
  try {
    const allocation = await Allocation.findById(req.params.id);

    if (!allocation) {
      return res.status(404).json({
        message: "Allocation not found",
      });
    }

    allocation.status = "Returned";
    await allocation.save();

    const asset = await Asset.findById(allocation.asset);

    asset.status = "Available";
    await asset.save();

    res.json({
      message: "Asset returned successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;