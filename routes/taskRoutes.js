
const express = require("express");

const router = express.Router();

const {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

// Create a task
router.post("/", createTask);

// Get all tasks
router.get("/", getAllTasks);

// Get a single task
router.get("/:id", getTaskById);

// Update a task
router.patch("/:id", updateTask);

// Delete a task
router.delete("/:id", deleteTask);

module.exports = router;
