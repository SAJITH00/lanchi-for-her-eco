import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function AccountLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const navItems = [
    { label: 'Overview', path: '/account', icon: 'dashboard' },
    { label: 'My Orders', path: '/account/orders', icon: 'shopping_bag' },
    { label: 'Delivery Address', path: '/account/address', icon: 'location_on' },
    { label: 'Personal Information', path: '/account/profile', icon: 'person' },
    { label: 'My Reviews', path: '/account/reviews', icon: 'rate_review' },
    { label: 'Help & Support', path: '/account/support', icon: 'help' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 lg:px-10 min-h-[70vh]">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar - Desktop only */}
        <aside className="hidden lg:block lg:w-64 shrink-0">
          <nav className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/account'}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? 'bg-[#8B5037] text-white'
                      : 'text-[#3E3027] hover:bg-[#F5EDE5]'
                  }`
                }
              >
                <span className="material-symbols-outlined text-lg">{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-[#8B5037] hover:bg-[#F5EDE5] transition"
            >
              <span className="material-symbols-outlined text-lg">logout</span>
              Logout
            </button>
          </nav>
        </aside>

        {/* Mobile Navigation */}
        <nav className="lg:hidden mb-4">
          <div className="flex flex-wrap gap-2 justify-center mb-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/account'}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium transition ${
                    isActive
                      ? 'bg-[#8B5037] text-white'
                      : 'bg-white border border-[#E8DCCF] text-[#3E3027] hover:bg-[#F5EDE5]'
                  }`
                }
              >
                <span className="material-symbols-outlined text-[16px]">
                  {item.icon}
                </span>
                <span className="whitespace-nowrap">{item.label}</span>
              </NavLink>
            ))}
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-3 py-2 rounded-full text-xs font-medium text-[#8B5037] bg-white border border-[#E8DCCF] hover:bg-[#F5EDE5] transition"
            >
              <span className="material-symbols-outlined text-[16px]">logout</span>
              <span className="whitespace-nowrap">Logout</span>
            </button>
          </div>
        </nav>

        {/* Content */}
        <main className="flex-1 bg-white p-6 rounded-xl border border-[#EDE5DD] shadow-sm">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
