import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom'; 
import { Menu, X, LogOut, PlusCircle, Eye } from 'lucide-react';

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const navigate = useNavigate(); 

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("accessToken");

      await fetch("http://localhost:8002/api/v1/users/logout", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      
      navigate("/login", { replace: true });
    }
  };

  const menuItems = [
    { id: 1, label: 'Create', icon: PlusCircle, path: '/dashboard/create' },
    { id: 2, label: 'Read', icon: Eye, path: '/dashboard/read' },
  ];

  const navLinkClass = ({ isActive }) => 
    `w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors group ${
      isActive 
        ? 'bg-blue-50 text-blue-600' 
        : 'text-slate-700 hover:bg-slate-100'
    }`;

  return (
    <aside
      className={`bg-white transition-all duration-300 ease-in-out h-screen ${
        isOpen ? 'w-64' : 'w-20'
      } flex flex-col border-r border-slate-200 shadow-sm`}
    >
      <div className="flex items-center justify-between px-6 py-6 border-b border-slate-200 h-20">
        {isOpen && (
          <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap">
            <div className="w-8 h-8 shrink-0 rounded-lg bg-linear-to-br from-blue-500 to-cyan-500 flex items-center justify-center font-bold text-sm text-white">
              Y
            </div>
            <h1 className="text-lg font-bold text-slate-900">Yash</h1>
          </div>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-slate-100 rounded-lg transition-colors shrink-0"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={navLinkClass}
            >
              <Icon size={20} className="shrink-0 transition-colors" />
              {isOpen && (
                <span className="text-sm font-medium truncate">
                  {item.label}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="px-3 py-4 border-t border-slate-200">
        {/* 5. Attach the handleLogout function here */}
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 transition-colors group text-slate-600 hover:text-red-600"
        >
          <LogOut size={20} className="shrink-0" />
          {isOpen && <span className="text-sm font-medium">Logout</span>}
        </button>
      </div>
    </aside>
  );
}