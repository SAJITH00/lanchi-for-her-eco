import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function MobileBottomNav() {
  const { isAuthenticated } = useAuth();
  const navItems = [
    { label: 'Home', path: '/', icon: 'home' },
    { label: 'Shop', path: '/category', icon: 'storefront' },
    { label: 'Models', path: '/models', icon: 'person' },
    { label: 'Contact', path: '/contact', icon: 'call' },
    { label: 'Account', path: isAuthenticated ? '/account' : '/login', icon: 'person_outline' }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/10 bg-[#8B5037] pb-[env(safe-area-inset-bottom,0px)] lg:hidden">
      <div className="mx-auto flex h-[68px] max-w-lg items-center justify-around px-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex min-w-0 flex-1 flex-col items-center justify-center gap-1 py-2 transition-colors duration-300 ${
                isActive ? 'text-[#ebbb83]' : 'text-white'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`material-symbols-outlined text-[23px] ${isActive ? 'filled' : ''}`}>
                  {item.icon}
                </span>
                <span className={`text-[10px] tracking-wide ${isActive ? 'font-bold' : 'font-medium'}`}>
                  {item.label}
                </span>
                {isActive && (
                  <span className="absolute bottom-1 h-[3px] w-5 rounded-full bg-[#ebbb83]" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
