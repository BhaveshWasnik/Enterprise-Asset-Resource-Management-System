import express from "express";
import Asset from "../models/Asset.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {

    const totalAssets =
      await Asset.countDocuments();

    const availableAssets =
      await Asset.countDocuments({
        status: "Available",
      });

    const allocatedAssets =
      await Asset.countDocuments({
        status: "Allocated",
      });

    const maintenanceAssets =
      await Asset.countDocuments({
        status: "UnderMaintenance",
      });

    res.json({
      totalAssets,
      availableAssets,
      allocatedAssets,
      maintenanceAssets,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;