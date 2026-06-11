import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, List, MessageSquare, PieChart, User } from 'lucide-react';

const Layout = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/tracker', label: 'Tracker', icon: List },
    { path: '/assistant', label: 'AI Assistant', icon: MessageSquare },
    { path: '/insights', label: 'Insights', icon: PieChart },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 glass-card m-4 hidden md:flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-display font-bold text-primary-accent tracking-widest drop-shadow-[0_0_8px_rgba(0,230,118,0.5)]">
            ECOTRACE
          </h1>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link 
                key={item.path} 
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? 'bg-primary-accent/10 text-primary-accent border border-primary-accent/30 drop-shadow-[0_0_10px_rgba(0,230,118,0.2)]' 
                    : 'text-text-muted hover:text-text-primary hover:bg-surface'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-primary-accent' : ''} />
                <span className="font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        <Outlet />
      </main>

      {/* Mobile Nav (Bottom) */}
      <nav className="md:hidden glass-card fixed bottom-0 w-full flex justify-around p-4 rounded-t-2xl z-50">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.path} to={item.path} className={`p-2 rounded-full ${isActive ? 'text-primary-accent bg-primary-accent/10' : 'text-text-muted'}`}>
              <Icon size={24} />
            </Link>
          )
        })}
      </nav>
    </div>
  );
};

export default Layout;
