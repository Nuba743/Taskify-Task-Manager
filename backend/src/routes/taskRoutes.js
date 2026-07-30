const express = require("express");
const router = express.Router();

const {
  addTask,
  getTasks,
  getTask,
  updateTask,
  deleteTask,
  updateStatus,
} = require("../controllers/taskController");

const { protect } = require("../middleware/authMiddleware");

// Add Task
router.post("/add", protect, addTask);

// Get All Tasks
router.get("/", protect, getTasks);

// Get Single Task
router.get("/:id", protect, getTask);

// Update Task
router.put("/update/:id", protect, updateTask);

// Update Task Status
router.put("/status/:id", protect, updateStatus);

// Delete Task
router.delete("/delete/:id", protect, deleteTask);

module.exports = router;