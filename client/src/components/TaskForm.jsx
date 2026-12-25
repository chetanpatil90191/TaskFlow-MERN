import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const empty = { title: '', description: '', status: 'Todo', priority: 'Medium', dueDate: '' };
export default function TaskForm({ task, onClose, onSave }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  useEffect(() => {
    setForm(task ? { ...task, dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '' } : empty);
  }, [task]);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    if (form.title.trim().length < 2) return setError('Please enter a title with at least 2 characters.');
    try { await onSave({ ...form, title: form.title.trim(), dueDate: form.dueDate || null }); }
    catch (err) { setError(err.response?.data?.message || 'Could not save task. Please try again.'); }
  }
  return <div className="modal-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
    <form className="task-form" onSubmit={submit}>
      <div className="form-heading"><div><span className="eyebrow">{task ? 'UPDATE TASK' : 'NEW TASK'}</span><h2>{task ? 'Edit task' : 'Create a task'}</h2></div><button type="button" className="icon-button" onClick={onClose}><X size={19}/></button></div>
      <label>Task title *<input name="title" value={form.title} onChange={change} maxLength="100" placeholder="e.g. Prepare project presentation" required autoFocus /></label>
      <label>Description<textarea name="description" value={form.description} onChange={change} maxLength="500" rows="3" placeholder="Add a few details..." /></label>
      <div className="form-grid"><label>Status<select name="status" value={form.status} onChange={change}><option>Todo</option><option>In Progress</option><option>Completed</option></select></label><label>Priority<select name="priority" value={form.priority} onChange={change}><option>Low</option><option>Medium</option><option>High</option></select></label></div>
      <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={change}/></label>
      {error && <p className="error-text">{error}</p>}
      <div className="form-actions"><button type="button" className="button secondary" onClick={onClose}>Cancel</button><button className="button primary" type="submit">{task ? 'Save changes' : 'Create task'}</button></div>
    </form>
  </div>;
}
