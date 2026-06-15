import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard, Users, Building2, Wrench, CalendarCheck,
  UserCheck, Megaphone, ShoppingBag, CreditCard, Package,
  Bell, Settings, LogOut, Home
} from 'lucide-react';
import { useAuthStore } from '../../lib/auth';
import clsx from 'clsx';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/residents', icon: Users, label: 'Residents' },
  { to: '/units', icon: Home, label: 'Units' },
  { to: '/maintenance', icon: Wrench, label: 'Maintenance' },
  { to: '/facilities', icon: CalendarCheck, label: 'Facilities & Bookings' },
  { to: '/visitors', icon: UserCheck, label: 'Visitors' },
  { to: '/community', icon: Megaphone, label: 'Community Feed' },
  { to: '/services', icon: ShoppingBag, label: 'Services' },
  { to: '/payments', icon: CreditCard, label: 'Payments' },
  { to: '/parcels', icon: Package, label: 'Parcels' },
  { to: '/notifications', icon: Bell, label: 'Notifications' },
  { to: '/communities', icon: Building2, label: 'Communities' },
];

export function Sidebar() {
  const { user, clearAuth } = useAuthStore();

  return (
    <div className="w-64 bg-primary-700 text-white flex flex-col h-screen fixed left-0 top-0 z-10">
      <div className="p-6 border-b border-primary-600">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-accent-500 rounded-lg flex items-center justify-center font-bold text-white text-lg">
            M
          </div>
          <div>
            <h1 className="font-bold text-lg leading-tight">Marya</h1>
            <p className="text-primary-300 text-xs">Community Platform</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 scrollbar-hide">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 px-6 py-3 text-sm transition-colors',
                isActive
                  ? 'bg-primary-600 text-white border-r-2 border-accent-400'
                  : 'text-primary-200 hover:bg-primary-600 hover:text-white',
              )
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-primary-600 p-4">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-accent-500 rounded-full flex items-center justify-center text-sm font-semibold">
            {user?.firstName?.[0]}{user?.lastName?.[0]}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user?.firstName} {user?.lastName}</p>
            <p className="text-xs text-primary-300 truncate">{user?.role}</p>
          </div>
        </div>
        <button
          onClick={clearAuth}
          className="flex items-center gap-2 text-primary-300 hover:text-white text-sm w-full py-1.5 transition-colors"
        >
          <LogOut size={16} />
          Sign Out
        </button>
      </div>
    </div>
  );
}
