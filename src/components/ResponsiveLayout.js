'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Sidebar from '@/components/Sidebar';
import { Menu, X } from 'lucide-react';

export default function ResponsiveLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  // If on login or register page, just return the content without layout
  if (pathname?.startsWith('/login') || pathname?.startsWith('/register')) {
    return <main>{children}</main>;
  }

  return (
    <div className="flex min-h-screen bg-[#0a0e1e]">
      {/* Sidebar with responsiveness */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0 md:pl-[260px]">
        {/* Mobile Top Header */}
        <header className="md:hidden flex items-center justify-between px-5 py-4 bg-[rgba(10,14,30,0.95)] border-b border-indigo-500/10 sticky top-0 z-40 backdrop-blur-xl">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-violet-400 rounded-lg flex items-center justify-center font-extrabold text-sm text-white shadow-md shadow-indigo-500/20">
              KO
            </div>
            <span className="text-sm font-bold text-slate-100">Krishi OS</span>
          </div>
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-lg border border-indigo-500/15 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50 transition-colors"
            aria-label="Toggle Sidebar"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </header>

        {/* Backdrop for mobile when sidebar is open */}
        {sidebarOpen && (
          <div 
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm transition-opacity duration-300"
          />
        )}
        
        {/* Page Content */}
        <main className="flex-1 w-full max-w-full overflow-x-hidden p-5 sm:p-7 min-h-screen">
          {children}
        </main>
      </div>
    </div>
  );
}
