import { useCallback, useEffect, useMemo, useState } from 'react';
import { LayoutDashboard, CheckSquare, Clock3, CircleCheck, Plus, Search, ListTodo, RefreshCw, Sparkles } from 'lucide-react';
import { fetchTasks, createTask, updateTask, deleteTask } from './api/tasks.js';
import TaskForm from './components/TaskForm.jsx';
import TaskCard from './components/TaskCard.jsx';

const tabs = ['All tasks', 'Todo', 'In Progress', 'Completed'];
export default function App() {
  const [tasks, setTasks] = useState([]);
  const [tab, setTab] = useState('All tasks');
  const [priority, setPriority] = useState('All priorities');
  const [search, setSearch] = useState('');
  const [formTask, setFormTask] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [toast, setToast] = useState('');
  const load = useCallback(async () => {
    setLoading(true); setError('');
    try { setTasks(await fetchTasks({ ...(tab !== 'All tasks' ? { status: tab } : {}), ...(priority !== 'All priorities' ? { priority } : {}), ...(search.trim() ? { search: search.trim() } : {}) })); }
    catch { setError('Could not connect to the API. Check that the server and MongoDB are running.'); }
    finally { setLoading(false); }
  }, [tab, priority, search]);
  useEffect(() => { load(); }, [load]);
  const counts = useMemo(() => ({ all: tasks.length, todo: tasks.filter(t => t.status === 'Todo').length, progress: tasks.filter(t => t.status === 'In Progress').length, done: tasks.filter(t => t.status === 'Completed').length }), [tasks]);
  async function save(payload) {
    if (formTask?._id) await updateTask(formTask._id, payload); else await createTask(payload);
    setShowForm(false); setFormTask(null); setToast(formTask ? 'Task updated' : 'Task created'); await load();
  }
  async function remove(task) {
    if (!window.confirm(`Delete "${task.title}"? This cannot be undone.`)) return;
    try { await deleteTask(task._id); setToast('Task deleted'); await load(); } catch { setError('Unable to delete task.'); }
  }
  async function changeStatus(task, status) {
    try { await updateTask(task._id, { status }); setToast('Task status updated'); await load(); } catch { setError('Unable to update task status.'); }
  }
  const greeting = new Date().getHours() < 12 ? 'Good morning' : new Date().getHours() < 18 ? 'Good afternoon' : 'Good evening';
  return <div className="app-shell">
    <aside className="sidebar"><div className="brand"><span className="brand-mark"><CheckSquare size={21}/></span><span>TaskFlow<small>WORKSPACE</small></span></div><div className="nav-label">MENU</div><button className="nav-item active"><LayoutDashboard size={18}/> Overview</button><button className="nav-item" onClick={() => setTab('All tasks')}><ListTodo size={18}/> My tasks</button><div className="sidebar-bottom"><div className="upgrade-card"><Sparkles size={18}/><b>Stay on top of it</b><p>Small steps make big progress.</p></div><div className="profile"><div className="avatar">TF</div><div><b>TaskFlow User</b><small>Personal workspace</small></div></div></div></aside>
    <main className="main-content"><header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <b>Overview</b></div><div className="today-pill"><Clock3 size={15}/>{new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'})}</div></header>
      <section className="welcome-row"><div><span className="eyebrow">{greeting} 👋</span><h1>Let’s get things done.</h1><p>Here’s what’s happening with your tasks today.</p></div><button className="button primary create-button" onClick={() => {setFormTask(null);setShowForm(true)}}><Plus size={18}/> New task</button></section>
      <section className="stats-grid"><Stat icon={<ListTodo/>} label="Total tasks" value={counts.all} color="purple" sub="In your workspace"/><Stat icon={<Clock3/>} label="To do" value={counts.todo} color="orange" sub="Waiting to get started"/><Stat icon={<RefreshCw/>} label="In progress" value={counts.progress} color="blue" sub="Currently underway"/><Stat icon={<CircleCheck/>} label="Completed" value={counts.done} color="green" sub="Great work!"/></section>
      <section className="tasks-section"><div className="section-heading"><div><h2>Your tasks</h2><p>Manage and keep track of your work</p></div><span className="task-count">{tasks.length} tasks</span></div>
        <div className="toolbar"><div className="tabs">{tabs.map(t => <button key={t} className={tab===t?'selected':''} onClick={() => setTab(t)}>{t}</button>)}</div><div className="filters"><div className="search-box"><Search size={16}/><input placeholder="Search tasks..." value={search} onChange={e=>setSearch(e.target.value)}/></div><select value={priority} onChange={e=>setPriority(e.target.value)}><option>All priorities</option><option>Low</option><option>Medium</option><option>High</option></select></div></div>
        {error && <div className="error-banner">{error} <button onClick={load}>Retry</button></div>}
        {loading ? <div className="empty-state">Loading your tasks…</div> : tasks.length ? <div className="task-grid">{tasks.map(task=><TaskCard key={task._id} task={task} onEdit={t=>{setFormTask(t);setShowForm(true)}} onDelete={remove} onStatus={changeStatus}/>)}</div> : <div className="empty-state"><span className="empty-icon"><CheckSquare size={25}/></span><h3>No tasks found</h3><p>Create a task or adjust your filters to see your work here.</p><button className="button primary" onClick={()=>{setFormTask(null);setShowForm(true)}}><Plus size={16}/> Create your first task</button></div>}
      </section><footer>Made to keep your day organized <span>·</span> TaskFlow</footer>
    </main>{showForm && <TaskForm task={formTask} onClose={()=>setShowForm(false)} onSave={save}/>}
    {toast && <div className="toast" role="status">{toast}<button onClick={()=>setToast('')}>×</button></div>}
  </div>;
}
function Stat({ icon, label, value, color, sub }) { return <div className="stat-card"><div className={`stat-icon ${color}`}>{icon}</div><span className="stat-label">{label}</span><strong>{value}</strong><small>{sub}</small></div>; }
