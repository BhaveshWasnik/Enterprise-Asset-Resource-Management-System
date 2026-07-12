import express from "express";
import Maintenance from "../models/Maintenance.js";
import Asset from "../models/Asset.js";

const router = express.Router();


// CREATE MAINTENANCE REQUEST
router.post("/", async (req, res) => {
  try {

    const maintenance = await Maintenance.create(req.body);

    res.status(201).json(maintenance);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// GET ALL MAINTENANCE REQUESTS
router.get("/", async (req, res) => {
  try {

    const requests = await Maintenance.find()
      .populate("asset", "assetTag name");

    res.json(requests);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// GET SINGLE REQUEST
router.get("/:id", async (req, res) => {
  try {

    const request = await Maintenance.findById(req.params.id)
      .populate("asset");

    if (!request) {
      return res.status(404).json({
        message: "Request not found",
      });
    }

    res.json(request);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// APPROVE REQUEST
router.put("/:id/approve", async (req, res) => {
  try {

    const maintenance = await Maintenance.findById(req.params.id);

    maintenance.status = "Approved";

    await maintenance.save();

    const asset = await Asset.findById(maintenance.asset);

    asset.status = "UnderMaintenance";

    await asset.save();

    res.json({
      message: "Maintenance approved",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// REJECT REQUEST
router.put("/:id/reject", async (req, res) => {
  try {

    const maintenance = await Maintenance.findById(req.params.id);

    maintenance.status = "Rejected";

    await maintenance.save();

    res.json({
      message: "Maintenance rejected",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// ASSIGN TECHNICIAN
router.put("/:id/assign", async (req, res) => {
  try {

    const maintenance = await Maintenance.findById(req.params.id);

    maintenance.status = "Assigned";
    maintenance.technician = req.body.technician;

    await maintenance.save();

    res.json(maintenance);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// START WORK
router.put("/:id/start", async (req, res) => {
  try {

    const maintenance = await Maintenance.findById(req.params.id);

    maintenance.status = "InProgress";

    await maintenance.save();

    res.json(maintenance);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// RESOLVE REQUEST
router.put("/:id/resolve", async (req, res) => {
  try {

    const maintenance = await Maintenance.findById(req.params.id);

    maintenance.status = "Resolved";

    await maintenance.save();

    const asset = await Asset.findById(maintenance.asset);

    asset.status = "Available";

    await asset.save();

    res.json({
      message: "Maintenance resolved",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// DELETE REQUEST
router.delete("/:id", async (req, res) => {
  try {

    await Maintenance.findByIdAndDelete(req.params.id);

    res.json({
      message: "Request deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;