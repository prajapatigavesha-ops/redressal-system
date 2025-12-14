const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

const Complaint = require("../models/Complaint");

// ==============================
// STUDENT – CREATE COMPLAINT
// ==============================
router.post("/", protect, async (req, res) => {
  try {
    const complaint = await Complaint.create({
      title: req.body.title,
      description: req.body.description,
      category: req.body.category,
      priority: req.body.priority,
      student: req.user._id
    });

    res.status(201).json(complaint);
  } catch (error) {
    console.error("Create complaint error:", error);
    res.status(500).json({ message: error.message });
  }
});

// ==============================
// STUDENT – GET MY COMPLAINTS
// ==============================
router.get("/my", protect, async (req, res) => {
  try {
    const complaints = await Complaint.find({
      student: req.user._id
    }).sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    console.error("Get my complaints error:", error);
    res.status(500).json({ message: error.message });
  }
});

// ==============================
// ADMIN – GET ALL COMPLAINTS
// ==============================
router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("student", "name email department")
      .sort({ createdAt: -1 });

    res.json(complaints);
  } catch (error) {
    console.error("Admin get complaints error:", error);
    res.status(500).json({ message: error.message });
  }
});

// ==============================
// ADMIN – UPDATE COMPLAINT STATUS
// ==============================
router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: "Status is required" });
    }

    const updatedComplaint = await Complaint.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate("student", "name email department");

    if (!updatedComplaint) {
      return res.status(404).json({ message: "Complaint not found" });
    }

    res.json(updatedComplaint);
  } catch (error) {
    console.error("Update complaint error:", error);
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
