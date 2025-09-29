import express from "express";
import Todo from "../models/Todo.js";
import auth from "../middleware/auth.js";

const router = express.Router();

// Get Todos
router.get("/", auth, async (req, res) => {
  const todos = await Todo.find({ userId: req.user });
  res.json(todos);
});

// Add Todo
router.post("/", auth, async (req, res) => {
  const todo = new Todo({ text: req.body.text, userId: req.user });
  await todo.save();
  res.json(todo);
});

// Toggle Complete
router.put("/:id", auth, async (req, res) => {
  const todo = await Todo.findById(req.params.id);
  todo.completed = !todo.completed;
  await todo.save();
  res.json(todo);
});

// Delete
router.delete("/:id", auth, async (req, res) => {
  await Todo.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

export default router;
