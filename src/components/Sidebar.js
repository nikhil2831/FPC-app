'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  Package,
  CreditCard,
  BarChart3,
  Settings,
  X,
  LogOut,
} from 'lucide-react';
import { logoutAction } from '@/app/actions/auth';

const navItems = [
  {
    section: 'Overview',
    items: [
      { label: 'Dashboard', href: '/', icon: LayoutDashboard },
    ],
  },
  {
    section: 'Modules',
    items: [
      { label: 'Farmer 360°', href: '/farmers', icon: Users },
      { label: 'Sales Analytics', href: '/sales', icon: ShoppingCart },
      { label: 'Inventory', href: '/inventory', icon: Package },
      { label: 'Recovery', href: '/recovery', icon: CreditCard },
    ],
  },
  {
    section: 'System',
    items: [
      { label: 'Reports', href: '/reports', icon: BarChart3 },
      { label: 'Settings', href: '/settings', icon: Settings },
    ],
  },
];

export default function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname();

  return (
    <aside className={`fixed top-0 left-0 w-[260px] h-screen bg-[rgba(10,14,30,0.95)] border-r border-indigo-500/10 flex flex-col z-50 backdrop-blur-xl transition-transform duration-300 md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      {/* Logo */}
      <div className="px-5 py-6 border-b border-indigo-500/10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-violet-400 rounded-lg flex items-center justify-center font-extrabold text-lg text-white shadow-lg shadow-indigo-500/30 shrink-0">
            KO
          </div>
          <div className="flex flex-col">
            <h1 className="text-[15px] font-bold text-slate-100 tracking-tight leading-tight">Krishi OS</h1>
            <span className="text-[10px] text-slate-500 font-medium tracking-widest uppercase">Farmer Portal</span>
          </div>
        </div>
        {/* Close Button for mobile */}
        <button 
          onClick={onClose}
          className="md:hidden p-1.5 rounded-lg border border-indigo-500/15 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-colors"
          aria-label="Close Sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 flex flex-col gap-1 overflow-y-auto">
        {navItems.map((section) => (
          <div key={section.section}>
            <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-[0.1em] px-3 pt-4 pb-2">
              {section.section}
            </div>
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium transition-all duration-150 border border-transparent no-underline
                    ${isActive
                      ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20 font-semibold'
                      : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200 hover:border-indigo-500/10'
                    }`}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${isActive ? 'opacity-100 text-indigo-400' : 'opacity-70'}`} />
                  {item.label}
                  {item.badge && (
                    <span className="ml-auto bg-red-500 text-white text-[10px] font-bold px-[7px] py-[2px] rounded-full min-w-[20px] text-center">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User Footer */}
      <div className="px-5 py-4 border-t border-indigo-500/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-violet-400 flex items-center justify-center font-bold text-sm text-white shrink-0">
            NS
          </div>
          <div className="flex flex-col">
            <span className="text-[13px] font-semibold text-slate-200">Nishant Kumar</span>
            <span className="text-[11px] text-slate-500">CEO</span>
          </div>
        </div>
        <form action={logoutAction} onSubmit={() => {
          // Clear any client side caches or state if needed before submitting
          localStorage.clear();
        }}>
          <button 
            type="submit"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 hover:text-red-400 transition-colors"
            title="Log out"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </form>
      </div>
    </aside>
  );
}
