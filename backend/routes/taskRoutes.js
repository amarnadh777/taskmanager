const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const {createTask,getAllTasks,updateTaskStatus,updateTask,deleteTask} = require("../controller/taskController");

const router = express.Router();
router.post("/", authMiddleware, createTask);
router.get("/", authMiddleware, getAllTasks);
router.patch("/:id/status", authMiddleware, updateTaskStatus);
router.patch("/:id", authMiddleware, updateTask);
router.delete("/:id", authMiddleware, deleteTask);
module.exports = router;
