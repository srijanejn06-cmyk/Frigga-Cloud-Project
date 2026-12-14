import express from "express";
import mongoose from "mongoose";
import Task from "../models/Task.js";
import { priorities, statuses, validateTask } from "../validation/taskValidation.js";

const router = express.Router();

router.get("/", async (req, res, next) => {
  try {
    const { q = "", status, priority } = req.query;
    const filter = {};
    if (typeof q !== "string" || (status !== undefined && typeof status !== "string") ||
      (priority !== undefined && typeof priority !== "string")) {
      return res.status(400).json({ message: "Search and filter parameters must be single text values." });
    }
    if (status && !statuses.includes(status)) {
      return res.status(400).json({ message: "Status must be Pending, In Progress or Completed." });
    }
    if (priority && !priorities.includes(priority)) {
      return res.status(400).json({ message: "Priority must be Low, Medium or High." });
    }
    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (q.trim()) {
      const safe = q.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [{ title: new RegExp(safe, "i") }, { subject: new RegExp(safe, "i") }, { description: new RegExp(safe, "i") }];
    }
    const tasks = await Task.find(filter).sort({ dueDate: 1, createdAt: -1 });
    res.json(tasks);
  } catch (err) { next(err); }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json(task);
  } catch (err) { next(err); }
});

router.post("/", async (req, res, next) => {
  try {
    const errors = validateTask(req.body);
    if (errors.length) return res.status(400).json({ message: errors[0], errors });
    const { title, description, subject, priority, status, dueDate } = req.body;
    const task = await Task.create({
      title: title.trim(),
      description: description ?? "",
      subject: subject ?? "",
      priority: priority ?? "Medium",
      status: status ?? "Pending",
      dueDate: dueDate || null
    });
    res.status(201).json(task);
  } catch (err) { next(err); }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const errors = validateTask(req.body, true);
    if (errors.length) return res.status(400).json({ message: errors[0], errors });
    const update = { ...req.body };
    if (update.title !== undefined) update.title = update.title.trim();
    if (update.dueDate === "") update.dueDate = null;
    const task = await Task.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json(task);
  } catch (err) { next(err); }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid task ID." });
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found." });
    res.json({ message: "Task deleted successfully." });
  } catch (err) { next(err); }
});

export default router;
