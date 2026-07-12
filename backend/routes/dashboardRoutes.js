import express from "express";
import Asset from "../models/Asset.js";
import User from "../models/User.js";
import Booking from "../models/Booking.js";
import Maintenance from "../models/Maintenance.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const totalAssets = await Asset.countDocuments();

    const availableAssets = await Asset.countDocuments({
      status: "Available",
    });

    const allocatedAssets = await Asset.countDocuments({
      status: "Allocated",
    });

    const maintenanceAssets = await Asset.countDocuments({
      status: "UnderMaintenance",
    });

    const employees = await User.countDocuments();

    const activeBookings = await Booking.countDocuments({
      status: "Upcoming",
    });

    res.json({
      totalAssets,
      availableAssets,
      allocatedAssets,
      maintenanceAssets,
      employees,
      activeBookings,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;