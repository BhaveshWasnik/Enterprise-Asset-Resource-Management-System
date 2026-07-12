import express from "express";
import User from "../models/User.js";

const router = express.Router();


// Get All Employees

router.get("/", async (req, res) => {
  try {
    const employees = await User.find()
      .populate("department", "name")
      .select("-password");

    res.json(employees);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});


// Promote Role

router.put("/:id/role", async (req, res) => {
  try {
    const allowedRoles = [
  "Employee",
  "DepartmentHead",
  "AssetManager",
  "Admin",
];

if (!allowedRoles.includes(req.body.role)) {
  return res.status(400).json({
    message: "Invalid role",
  });
}

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true }
    );

    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;