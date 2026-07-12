import express from "express";
import ActivityLog from "../models/ActivityLog.js";

const router = express.Router();


// CREATE LOG
router.post("/", async (req, res) => {
  try {
    const log = await ActivityLog.create(req.body);

    res.status(201).json(log);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// GET ALL LOGS
router.get("/", async (req, res) => {
  try {
    const logs = await ActivityLog.find()
      .populate("performedBy", "name email")
      .sort({ createdAt: -1 });

    res.json(logs);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// DELETE LOG
router.delete("/:id", async (req, res) => {
  try {
    await ActivityLog.findByIdAndDelete(req.params.id);

    res.json({
      message: "Log deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;