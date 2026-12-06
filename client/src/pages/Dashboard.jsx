import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import { FolderKanban, Plus, Users } from 'lucide-react';

export default function Dashboard() {
  const [workspaces, setWorkspaces] = useState([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);
  const [projects, setProjects] = useState([]);
  const [wsName, setWsName] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [projName, setProjName] = useState('');
  const [projDesc, setProjDesc] = useState('');

  const fetchWorkspaces = async () => {
    const { data } = await api.get('/workspaces');
    setWorkspaces(data);
    if (data.length > 0 && !selectedWorkspace) {
      setSelectedWorkspace(data[0]);
    }
  };

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  useEffect(() => {
    if (selectedWorkspace) {
      api
        .get(`/projects/workspace/${selectedWorkspace._id}`)
        .then((res) => setProjects(res.data))
        .catch(console.error);
    }
  }, [selectedWorkspace]);

  const handleCreateWorkspace = async (e) => {
    e.preventDefault();
    if (!wsName.trim()) return;
    const { data } = await api.post('/workspaces', { name: wsName });
    setWsName('');
    await fetchWorkspaces();
    setSelectedWorkspace(data);
  };

  const handleJoinWorkspace = async (e) => {
    e.preventDefault();
    if (!inviteCode.trim()) return;
    const { data } = await api.post('/workspaces/join', { inviteCode });
    setInviteCode('');
    await fetchWorkspaces();
    setSelectedWorkspace(data);
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    if (!projName.trim() || !selectedWorkspace) return;
    const { data } = await api.post('/projects', {
      workspace: selectedWorkspace._id,
      name: projName,
      description: projDesc,
    });
    setProjName('');
    setProjDesc('');
    setProjects([...projects, data]);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-3">Create Workspace</h3>
            <form onSubmit={handleCreateWorkspace} className="flex gap-2">
              <input
                type="text"
                value={wsName}
                onChange={(e) => setWsName(e.target.value)}
                placeholder="e.g. Design Team"
                className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg"
              />
              <button className="bg-indigo-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
                Create
              </button>
            </form>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-3">Join via Invite Code</h3>
            <form onSubmit={handleJoinWorkspace} className="flex gap-2">
              <input
                type="text"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
                placeholder="Enter 8-char code"
                className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg uppercase"
              />
              <button className="bg-slate-800 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-900">
                Join
              </button>
            </form>
          </div>

          <div className="bg-white p-5 rounded-xl border border-slate-200">
            <h3 className="font-semibold text-slate-800 mb-3">Select Workspace</h3>
            <select
              value={selectedWorkspace?._id || ''}
              onChange={(e) =>
                setSelectedWorkspace(workspaces.find((w) => w._id === e.target.value))
              }
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg"
            >
              {workspaces.map((ws) => (
                <option key={ws._id} value={ws._id}>
                  {ws.name} (Code: {ws.inviteCode})
                </option>
              ))}
            </select>
          </div>
        </div>

        {selectedWorkspace && (
          <>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div>
                <h1 className="text-2xl font-bold text-slate-900">
                  {selectedWorkspace.name} — Projects
                </h1>
                <p className="text-sm text-slate-500 flex items-center gap-2 mt-1">
                  <Users className="w-4 h-4" />
                  <span>{selectedWorkspace.members?.length || 1} Members</span>
                  <span>• Invite Code:</span>
                  <code className="bg-slate-200 px-1.5 py-0.5 rounded font-mono text-xs">
                    {selectedWorkspace.inviteCode}
                  </code>
                </p>
              </div>

              <form onSubmit={handleCreateProject} className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={projName}
                  onChange={(e) => setProjName(e.target.value)}
                  placeholder="New project title"
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                />
                <input
                  type="text"
                  value={projDesc}
                  onChange={(e) => setProjDesc(e.target.value)}
                  placeholder="Short description"
                  className="px-3 py-2 text-sm border border-slate-300 rounded-lg bg-white"
                />
                <button className="flex items-center gap-1 bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700">
                  <Plus className="w-4 h-4" />
                  New Project
                </button>
              </form>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.map((proj) => (
                <Link
                  key={proj._id}
                  to={`/project/${proj._id}`}
                  className="bg-white p-6 rounded-xl border border-slate-200 hover:border-indigo-400 hover:shadow-sm transition block"
                >
                  <div className="flex items-center gap-2 text-indigo-600 mb-2">
                    <FolderKanban className="w-5 h-5" />
                    <span className="text-xs font-semibold uppercase tracking-wider">
                      {proj.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{proj.name}</h3>
                  <p className="text-sm text-slate-500 line-clamp-2">
                    {proj.description || 'No description provided.'}
                  </p>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
