import express from "express";
import Department from "../models/Department.js";

const router = express.Router();

router.delete("/:id", async (req, res) => {
  try {
    await Department.findByIdAndDelete(req.params.id);

    res.json({
      message: "Department Deleted",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;