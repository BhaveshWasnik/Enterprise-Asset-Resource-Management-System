import express from "express";
import Transfer from "../models/Transfer.js";
import Allocation from "../models/Allocation.js";

const router = express.Router();


// CREATE TRANSFER REQUEST
router.post("/", async (req, res) => {
  try {

    const transfer = await Transfer.create(req.body);

    res.status(201).json(transfer);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// GET ALL TRANSFERS
router.get("/", async (req, res) => {
  try {

    const transfers = await Transfer.find()
      .populate("asset", "assetTag name")
      .populate("fromEmployee", "name email")
      .populate("toEmployee", "name email");

    res.json(transfers);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// GET SINGLE TRANSFER
router.get("/:id", async (req, res) => {
  try {

    const transfer = await Transfer.findById(req.params.id)
      .populate("asset")
      .populate("fromEmployee")
      .populate("toEmployee");

    if (!transfer) {
      return res.status(404).json({
        message: "Transfer not found",
      });
    }

    res.json(transfer);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// APPROVE TRANSFER
router.put("/:id/approve", async (req, res) => {
  try {

    const transfer = await Transfer.findById(req.params.id);

    if (!transfer) {
      return res.status(404).json({
        message: "Transfer not found",
      });
    }

    transfer.status = "Approved";
    await transfer.save();

    // Close old allocation
    await Allocation.findOneAndUpdate(
      {
        asset: transfer.asset,
        employee: transfer.fromEmployee,
        status: "Allocated",
      },
      {
        status: "Returned",
      }
    );

    // Create new allocation
    await Allocation.create({
      asset: transfer.asset,
      employee: transfer.toEmployee,
      status: "Allocated",
    });

    res.json({
      message: "Transfer approved successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// REJECT TRANSFER
router.put("/:id/reject", async (req, res) => {
  try {

    const transfer = await Transfer.findById(req.params.id);

    if (!transfer) {
      return res.status(404).json({
        message: "Transfer not found",
      });
    }

    transfer.status = "Rejected";

    await transfer.save();

    res.json({
      message: "Transfer rejected",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// DELETE TRANSFER
router.delete("/:id", async (req, res) => {
  try {

    await Transfer.findByIdAndDelete(req.params.id);

    res.json({
      message: "Transfer deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;