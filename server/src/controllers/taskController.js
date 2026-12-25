import Task from '../models/Task.js';

const allowed = ['title', 'description', 'status', 'priority', 'dueDate'];
const MAX_SEARCH_LENGTH = 100;
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

function cleanPayload(body) {
  return Object.fromEntries(allowed.filter((key) => key in body).map((key) => [key, body[key]]));
}

export async function getTasks(req, res, next) {
  try {
    const filter = {};
    if (req.query.status && ['Todo', 'In Progress', 'Completed'].includes(req.query.status)) filter.status = req.query.status;
    if (req.query.priority && ['Low', 'Medium', 'High'].includes(req.query.priority)) filter.priority = req.query.priority;
    if (req.query.search !== undefined) {
      if (typeof req.query.search !== 'string') {
        return res.status(400).json({ message: 'Search must be a string' });
      }
      const search = req.query.search.trim();
      if (search.length > MAX_SEARCH_LENGTH) {
        return res.status(400).json({ message: `Search cannot exceed ${MAX_SEARCH_LENGTH} characters` });
      }
      if (search) filter.$or = [
        { title: { $regex: escapeRegex(search), $options: 'i' } },
        { description: { $regex: escapeRegex(search), $options: 'i' } }
      ];
    }
    const tasks = await Task.find(filter).sort({ createdAt: -1 });
    res.json(tasks);
  } catch (error) { next(error); }
}
export async function getTask(req, res, next) {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (error) { next(error); }
}
export async function createTask(req, res, next) {
  try {
    const task = await Task.create(cleanPayload(req.body || {}));
    res.status(201).json(task);
  } catch (error) { next(error); }
}
export async function updateTask(req, res, next) {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, cleanPayload(req.body || {}), { new: true, runValidators: true });
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json(task);
  } catch (error) { next(error); }
}
export async function deleteTask(req, res, next) {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: 'Task not found' });
    res.json({ message: 'Task deleted successfully', id: task.id });
  } catch (error) { next(error); }
}
