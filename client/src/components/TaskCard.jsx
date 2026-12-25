import { CalendarDays, MoreHorizontal, Pencil, Trash2, CheckCircle2 } from 'lucide-react';
const statusClass = (s) => s.toLowerCase().replace(' ', '-');
export default function TaskCard({ task, onEdit, onDelete, onStatus }) {
  const overdue = task.dueDate && new Date(task.dueDate) < new Date(new Date().toDateString()) && task.status !== 'Completed';
  return <article className="task-card">
    <div className="task-card-top"><span className={`priority ${task.priority.toLowerCase()}`}><i/> {task.priority} priority</span><div className="card-actions"><button title="Edit task" onClick={() => onEdit(task)}><Pencil size={15}/></button><button title="Delete task" onClick={() => onDelete(task)}><Trash2 size={15}/></button></div></div>
    <h3>{task.title}</h3>{task.description && <p className="task-description">{task.description}</p>}
    <div className="task-card-bottom"><span className={`status ${statusClass(task.status)}`}>{task.status}</span>{task.dueDate && <span className={`due-date ${overdue ? 'overdue' : ''}`}><CalendarDays size={14}/>{new Date(task.dueDate).toLocaleDateString(undefined,{month:'short',day:'numeric'})}</span>}</div>
    {task.status !== 'Completed' && <button className="complete-action" onClick={() => onStatus(task, task.status === 'Todo' ? 'In Progress' : 'Completed')}><CheckCircle2 size={15}/> {task.status === 'Todo' ? 'Start task' : 'Mark complete'}</button>}
  </article>;
}
