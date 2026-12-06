import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { ArrowLeft, Plus, Trash2 } from 'lucide-react';

const STATUSES = ['To Do', 'In Progress', 'Review', 'Done'];

export default function ProjectBoard() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState('Medium');

  const loadBoard = async () => {
    const { data } = await api.get(`/projects/${id}`);
    setProject(data.project);
    setTasks(data.tasks);
  };

  useEffect(() => {
    loadBoard();
  }, [id]);

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const { data } = await api.post('/tasks', {
      project: id,
      title,
      priority,
    });
    setTasks([data, ...tasks]);
    setTitle('');
  };

  const handleStatusChange = async (taskId, newStatus) => {
    const { data } = await api.patch(`/tasks/${taskId}/status`, {
      status: newStatus,
    });
    setTasks(tasks.map((t) => (t._id === taskId ? data : t)));
  };

  const handleDeleteTask = async (taskId) => {
    await api.delete(`/tasks/${taskId}`);
    setTasks(tasks.filter((t) => t._id !== taskId));
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-sm text-slate-600 hover:text-indigo-600 mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">{project?.name}</h1>
              <p className="text-sm text-slate-500">{project?.description}</p>
            </div>

            <form onSubmit={handleCreateTask} className="flex flex-wrap gap-2">
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Add a new task..."
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white w-64"
              />
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
              >
                <option value="Low">Low Priority</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>
              <button className="flex items-center gap-1 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
                <Plus className="w-4 h-4" />
                Add Task
              </button>
            </form>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          {STATUSES.map((status) => {
            const colTasks = tasks.filter((t) => t.status === status);
            return (
              <div
                key={status}
                className="bg-slate-100 rounded-xl p-4 border border-slate-200 min-h-[450px]"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-800">{status}</h3>
                  <span className="bg-slate-200 text-slate-700 text-xs font-bold px-2 py-0.5 rounded-full">
                    {colTasks.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {colTasks.map((task) => (
                    <div
                      key={task._id}
                      className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded ${
                            task.priority === 'High'
                              ? 'bg-red-100 text-red-700'
                              : task.priority === 'Medium'
                              ? 'bg-amber-100 text-amber-700'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}
                        >
                          {task.priority}
                        </span>
                        <button
                          onClick={() => handleDeleteTask(task._id)}
                          className="text-slate-400 hover:text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <h4 className="font-medium text-slate-900 text-sm mb-3">
                        {task.title}
                      </h4>

                      <select
                        value={task.status}
                        onChange={(e) => handleStatusChange(task._id, e.target.value)}
                        className="w-full text-xs border border-slate-200 rounded px-2 py-1.5 bg-slate-50 text-slate-700"
                      >
                        {STATUSES.map((s) => (
                          <option key={s} value={s}>
                            Move to: {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
