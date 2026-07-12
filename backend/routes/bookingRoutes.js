import express from "express";
import Booking from "../models/Booking.js";

const router = express.Router();


// CREATE BOOKING
router.post("/", async (req, res) => {
  try {
    const {
      resource,
      bookedBy,
      startTime,
      endTime,
    } = req.body;

    const overlap = await Booking.findOne({
      resource,
      status: { $ne: "Cancelled" },
      startTime: { $lt: new Date(endTime) },
      endTime: { $gt: new Date(startTime) },
    });

    if (overlap) {
      return res.status(400).json({
        message: "Time slot already booked",
      });
    }

    const booking = await Booking.create({
      resource,
      bookedBy,
      startTime,
      endTime,
    });

    res.status(201).json(booking);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// GET ALL BOOKINGS
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("resource", "assetTag name")
      .populate("bookedBy", "name email");

    res.json(bookings);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// GET SINGLE BOOKING
router.get("/:id", async (req, res) => {
  try {

    const booking = await Booking.findById(req.params.id)
      .populate("resource")
      .populate("bookedBy");

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    res.json(booking);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// CANCEL BOOKING
router.put("/:id/cancel", async (req, res) => {
  try {

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    booking.status = "Cancelled";

    await booking.save();

    res.json({
      message: "Booking cancelled successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// DELETE BOOKING
router.delete("/:id", async (req, res) => {
  try {

    await Booking.findByIdAndDelete(req.params.id);

    res.json({
      message: "Booking deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;