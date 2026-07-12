import express from "express";
import Notification from "../models/Notification.js";

const router = express.Router();


// CREATE
router.post("/", async (req, res) => {
  try {

    const notification =
      await Notification.create(req.body);

    res.status(201).json(notification);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// GET ALL
router.get("/", async (req, res) => {
  try {

    const notifications =
      await Notification.find()
        .populate("user", "name email");

    res.json(notifications);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// MARK AS READ
router.put("/:id/read", async (req, res) => {
  try {

    const notification =
      await Notification.findById(req.params.id);

    notification.isRead = true;

    await notification.save();

    res.json(notification);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;