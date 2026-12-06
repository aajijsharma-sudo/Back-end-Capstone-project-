import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, LogOut } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white border-b border-slate-200 px-6 py-3 flex items-center justify-between">
      <Link to="/" className="flex items-center gap-2 font-bold text-xl text-indigo-600">
        <LayoutDashboard className="w-6 h-6" />
        <span>TaskFlow</span>
      </Link>

      {user && (
        <div className="flex items-center gap-4">
          <span className="text-sm text-slate-600">Hi, {user.name}</span>
          <button
            onClick={logout}
            className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700 font-medium"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
