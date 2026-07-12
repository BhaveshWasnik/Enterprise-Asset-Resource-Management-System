import express from "express";
import Audit from "../models/Audit.js";

const router = express.Router();


// CREATE AUDIT
router.post("/", async (req, res) => {
  try {
    const audit = await Audit.create(req.body);

    res.status(201).json(audit);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// GET ALL AUDITS
router.get("/", async (req, res) => {
  try {
    const audits = await Audit.find()
      .populate("asset", "assetTag name")
      .populate("auditor", "name email");

    res.json(audits);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// UPDATE AUDIT STATUS
router.put("/:id", async (req, res) => {
  try {
    const audit = await Audit.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(audit);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// DELETE AUDIT
router.delete("/:id", async (req, res) => {
  try {
    await Audit.findByIdAndDelete(req.params.id);

    res.json({
      message: "Audit deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;