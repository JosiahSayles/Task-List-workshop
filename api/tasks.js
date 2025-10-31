import express from "express";
const router = express.Router();
export default router;
import requireUser from "../middleware/requireUser";
import {
  createTask,
  deleteTask,
  getTaskByUserId,
  getTasksById,
  updateTaskById,
} from "#db/queries/tasks";
import requireBody from "#middleware/requireBody";

router.use(requireUser);

router.get("/", async (req, res) => {
  const tasks = await getTaskByUserId(req.user.id);
  res.send(tasks);
});

router.post("/", requireBody(["title", "done"]), async (req, res) => {
  const { title, done } = req.body || {};
  const task = await createTask(req.user.id, title, done);
  res.status(201).send(task);
});

router.param("id", async (req, res, next, id) => {
  if (!/^\d+$/.test(id))
    return res.status(400).send("ID must be a positive integer");
  const task = await getTasksById(id);
  if (!task) return res.status(404).send("Task does not exsist");
  if (task.user_id !== req.user.id)
    return res.status(403).send("You are not authorized to view this task");
  req.task = task;
  next();
});

router.put("/:id", requireBody(["title", "done"]), async (req, res) => {
  const { title, done } = req.body;
  const task = await updateTaskById(req.task.id, title, done);
  res.send(task);
});

router.delete("/:id", async (req, res) => {
  await deleteTask(req.task.id);
  res.sendStatus(204);
});
