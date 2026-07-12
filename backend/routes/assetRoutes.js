import express from "express";
import Asset from "../models/Asset.js";

const router = express.Router();

// Create Asset
router.post("/", async (req, res) => {
  try {
    const count = await Asset.countDocuments();

    const assetTag =
      "AF-" + String(count + 1).padStart(4, "0");

    const asset = await Asset.create({
      ...req.body,
      assetTag,
    });

    res.status(201).json(asset);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// Get All Assets
router.get("/", async (req, res) => {
  try {
    const assets = await Asset.find()
      .populate("category", "name");

    res.json(assets);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;