import { useEffect, useMemo, useRef, useState } from "react";
import { BookOpen, CalendarDays, CheckCircle2, CircleDashed, Clock3, Filter, ListTodo, Plus, Search, Trash2, Pencil, X, ArrowUpRight } from "lucide-react";

const API = `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/tasks`;
const emptyForm = { title: "", description: "", subject: "", priority: "Medium", status: "Pending", dueDate: "" };

async function request(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { "Content-Type": "application/json", ...(options.headers || {}) } });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || "Request failed. Please try again.");
  return data;
}
function dateLabel(value) {
  if (!value) return "No deadline";
  return new Date(value).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const modalFormRef = useRef(null);

  async function loadTasks() {
    setLoading(true); setError("");
    try { setTasks(await request(API)); }
    catch (e) { setError(e.message); }
    finally { setLoading(false); }
  }
  useEffect(() => { loadTasks(); }, []);

  const visible = useMemo(() => tasks.filter(t => {
    const text = `${t.title} ${t.subject || ""} ${t.description || ""}`.toLowerCase();
    return text.includes(query.toLowerCase()) &&
      (statusFilter === "All" || t.status === statusFilter) &&
      (priorityFilter === "All" || t.priority === priorityFilter);
  }), [tasks, query, statusFilter, priorityFilter]);

  const counts = {
    total: tasks.length,
    pending: tasks.filter(t => t.status === "Pending").length,
    progress: tasks.filter(t => t.status === "In Progress").length,
    completed: tasks.filter(t => t.status === "Completed").length
  };

  function openCreate() { setEditing(null); setForm(emptyForm); setError(""); setModal(true); }
  function openEdit(task) {
    setEditing(task._id);
    setForm({ title: task.title, description: task.description || "", subject: task.subject || "", priority: task.priority, status: task.status, dueDate: task.dueDate ? new Date(task.dueDate).toISOString().slice(0, 10) : "" });
    setError(""); setModal(true);
  }
  async function saveTask(e) {
    e.preventDefault(); setSaving(true); setError("");
    try {
      const payload = { ...form, title: form.title.trim(), dueDate: form.dueDate || null };
      if (editing) await request(`${API}/${editing}`, { method: "PUT", body: JSON.stringify(payload) });
      else await request(API, { method: "POST", body: JSON.stringify(payload) });
      setModal(false); await loadTasks();
    } catch (e) { setError(e.message); }
    finally { setSaving(false); }
  }
  async function deleteTask(id) {
    if (!window.confirm("Delete this task permanently?")) return;
    try { await request(`${API}/${id}`, { method: "DELETE" }); await loadTasks(); }
    catch (e) { setError(e.message); }
  }
  async function updateStatus(task, status) {
    try { await request(`${API}/${task._id}`, { method: "PUT", body: JSON.stringify({ status }) }); await loadTasks(); }
    catch (e) { setError(e.message); }
  }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><BookOpen size={21}/></div><span>campus<span className="brand-light">task</span></span></div>
      <div className="side-label">WORKSPACE</div>
      <div className="nav-item active"><ListTodo size={18}/> My Tasks</div>
      <div className="side-note"><div className="note-icon"><CalendarDays size={18}/></div><div><b>Stay on track</b><p>Small steps make big progress.</p></div></div>
      <div className="sidebar-bottom">MADE FOR STUDENT LIFE <span>•</span> 2026</div>
    </aside>

    <main className="main">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> My Tasks</div><div className="top-pill"><span className="live-dot"></span> Your study space</div></header>
      <section className="hero">
        <div><div className="eyebrow">YOUR PERSONAL STUDY ORGANISER</div><h1>Make room for<br/><em>what matters.</em></h1><p>Keep assignments, deadlines and priorities in one calm place.</p></div>
        <div className="hero-art"><div className="art-card art-back"></div><div className="art-card art-front"><div className="art-check"><CheckCircle2 size={22}/></div><div className="art-lines"><i></i><i></i><i></i></div><span>One task at a time</span></div><div className="art-spark">✳</div></div>
      </section>

      <section className="stats">
        <Stat icon={<ListTodo/>} label="TOTAL TASKS" value={counts.total} tone="violet"/>
        <Stat icon={<CircleDashed/>} label="PENDING" value={counts.pending} tone="amber"/>
        <Stat icon={<Clock3/>} label="IN PROGRESS" value={counts.progress} tone="blue"/>
        <Stat icon={<CheckCircle2/>} label="COMPLETED" value={counts.completed} tone="green"/>
      </section>

      <section className="tasks-section">
        <div className="section-heading"><div><div className="eyebrow">YOUR OVERVIEW</div><h2>Task board <span>{visible.length}</span></h2></div><button className="primary-btn" onClick={openCreate}><Plus size={17}/> Add new task</button></div>
        <div className="toolbar">
          <div className="searchbox"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search tasks or subjects..."/></div>
          <div className="filterbox"><Filter size={16}/><select value={statusFilter} onChange={e=>setStatusFilter(e.target.value)}><option>All</option><option>Pending</option><option>In Progress</option><option>Completed</option></select></div>
          <div className="filterbox"><select value={priorityFilter} onChange={e=>setPriorityFilter(e.target.value)}><option>All</option><option>High</option><option>Medium</option><option>Low</option></select></div>
        </div>
        {error && !modal && tasks.length > 0 && <div className="alert" role="alert">{error}<button aria-label="Dismiss error" onClick={()=>setError("")}><X size={15}/></button></div>}
        {loading ? <div className="empty-state">Loading your tasks…</div> : error && tasks.length === 0 ? <div className="empty-state" role="alert"><div className="empty-icon"><ListTodo size={25}/></div><h3>Tasks couldn't load</h3><p>{error}</p><button className="primary-btn" onClick={loadTasks}>Try again</button></div> : visible.length === 0 ? <div className="empty-state"><div className="empty-icon"><ListTodo size={25}/></div><h3>{tasks.length ? "No matching tasks" : "Your board is clear"}</h3><p>{tasks.length ? "Try changing your search or filters." : "Add your first task and make today count."}</p>{!tasks.length && <button className="primary-btn" onClick={openCreate}><Plus size={16}/> Create first task</button>}</div> :
          <div className="task-grid">{visible.map(task=><article className="task-card" key={task._id}>
            <div className="task-top"><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority} priority</span><div className="task-actions"><button title="Edit task" onClick={()=>openEdit(task)}><Pencil size={15}/></button><button title="Delete task" onClick={()=>deleteTask(task._id)}><Trash2 size={15}/></button></div></div>
            <div className="subject">{task.subject || "PERSONAL TASK"}</div><h3>{task.title}</h3><p className="description">{task.description || "No description added."}</p>
            <div className="task-footer"><span><CalendarDays size={15}/>{dateLabel(task.dueDate)}</span><select aria-label={`Status for ${task.title}`} value={task.status} onChange={e=>updateStatus(task,e.target.value)}><option>Pending</option><option>In Progress</option><option>Completed</option></select></div>
          </article>)}</div>}
      </section>
      <footer>CampusTask <span>•</span> Focus on progress, not perfection. <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={12}/></a></footer>
    </main>

    {modal && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setModal(false);}}><form ref={modalFormRef} role="dialog" aria-modal="true" aria-labelledby="task-modal-title" className="modal" onKeyDown={e=>{if(e.key==="Escape"){setModal(false);return;}if(e.key==="Tab"){const focusable=Array.from(e.currentTarget.querySelectorAll("button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled)"));const first=focusable[0];const last=focusable[focusable.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}}}} onSubmit={saveTask}>
      <div className="modal-head"><div><div className="eyebrow">{editing ? "UPDATE YOUR WORK" : "MAKE A PLAN"}</div><h2 id="task-modal-title">{editing ? "Edit task" : "Add a new task"}</h2></div><button type="button" className="close-btn" aria-label="Close task form" onClick={()=>setModal(false)}><X/></button></div>
      <label>Task title <input autoFocus required maxLength="100" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Complete machine learning report"/></label>
      <label>Subject <input maxLength="60" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})} placeholder="e.g. Deep Learning"/></label>
      <label>Description <textarea maxLength="500" rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Add a few details..."/></label>
      <div className="form-row"><label>Priority <select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></label><label>Status <select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>Pending</option><option>In Progress</option><option>Completed</option></select></label></div>
      <label>Due date <input type="date" value={form.dueDate} onChange={e=>setForm({...form,dueDate:e.target.value})}/></label>
      {error && <div className="alert">{error}</div>}
      <div className="modal-actions"><button type="button" className="secondary-btn" onClick={()=>setModal(false)}>Cancel</button><button className="primary-btn" disabled={saving}>{saving ? "Saving…" : editing ? "Save changes" : "Create task"}</button></div>
    </form></div>}
  </div>;
}
function Stat({icon,label,value,tone}) { return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div><div className="stat-label">{label}</div><div className="stat-value">{value}</div></div></div>; }
