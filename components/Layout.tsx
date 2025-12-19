import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldAlert, LayoutDashboard, PlusCircle, CreditCard, Menu, X, LogOut } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const isLanding = location.pathname === '/';
  
  if (isLanding) {
    return <>{children}</>;
  }

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
    { label: 'New Case', path: '/new-case', icon: <PlusCircle size={20} /> },
    { label: 'Billing', path: '/billing', icon: <CreditCard size={20} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white h-screen sticky top-0">
        <div className="p-6 flex items-center space-x-2 border-b border-slate-800">
          <ShieldAlert className="text-blue-500" size={28} />
          <span className="text-xl font-bold tracking-tight">DisputeAI</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                location.pathname === item.path 
                  ? 'bg-blue-600 text-white' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-800">
           <Link to="/" className="flex items-center space-x-3 px-4 py-2 text-slate-400 hover:text-white transition-colors">
            <LogOut size={20} />
            <span>Sign Out</span>
           </Link>
        </div>
      </aside>

      {/* Mobile Header */}
      <div className="md:hidden bg-slate-900 text-white p-4 flex justify-between items-center sticky top-0 z-50">
         <div className="flex items-center space-x-2">
          <ShieldAlert className="text-blue-500" size={24} />
          <span className="text-lg font-bold">DisputeAI</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-slate-900 z-40 p-4">
           <nav className="space-y-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg ${
                  location.pathname === item.path 
                    ? 'bg-blue-600 text-white' 
                    : 'text-slate-400'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </Link>
            ))}
             <Link to="/" className="flex items-center space-x-3 px-4 py-3 text-slate-400">
              <LogOut size={20} />
              <span>Sign Out</span>
             </Link>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-5xl mx-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
