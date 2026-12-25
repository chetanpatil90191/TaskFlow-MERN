import mongoose from 'mongoose';

const taskSchema = new mongoose.Schema({
  title: { type: String, required: [true, 'Title is required'], trim: true, minlength: [2, 'Title must be at least 2 characters'], maxlength: [100, 'Title cannot exceed 100 characters'] },
  description: { type: String, trim: true, maxlength: [500, 'Description cannot exceed 500 characters'], default: '' },
  status: { type: String, enum: ['Todo', 'In Progress', 'Completed'], default: 'Todo' },
  priority: { type: String, enum: ['Low', 'Medium', 'High'], default: 'Medium' },
  dueDate: { type: Date, default: null }
}, { timestamps: true });

export default mongoose.model('Task', taskSchema);
