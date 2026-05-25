'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Camera, LayoutDashboard, Image as ImageIcon, Upload, Settings, LogOut, Menu, X } from 'lucide-react';

const SIDEBAR_ITEMS = [
  { label: 'Dashboard', href: '/admin', icon: LayoutDashboard },
  { label: 'Media Library', href: '/admin/media', icon: ImageIcon },
  { label: 'Upload New', href: '/admin/upload', icon: Upload },
  { label: 'Pricing', href: '/admin/pricing', icon: Settings },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  return (
    <div className="min-h-screen bg-green-950 flex font-sans selection:bg-yellow-500 selection:text-white">
      {/* Mobile Sidebar Overlay */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-green-950/50 z-40 md:hidden" 
          onClick={() => setMobileOpen(false)} 
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-50 h-screen w-64 bg-green-950 text-white p-6 transform transition-transform duration-300 flex flex-col ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between mb-12">
          <Link href="/" className="flex items-center gap-2 group">
            <Camera className="w-8 h-8 text-yellow-500 group-hover:rotate-12 transition-transform" />
            <span className="font-serif font-bold tracking-widest text-lg">ROCK VISUALS</span>
          </Link>
          <button className="md:hidden text-white" onClick={() => setMobileOpen(false)}>
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="flex-1 space-y-2">
          {SIDEBAR_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  isActive 
                    ? 'bg-yellow-500 text-white font-bold' 
                    : 'text-white/70 hover:bg-green-900/10 hover:text-white font-medium'
                }`}
                onClick={() => setMobileOpen(false)}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="pt-8 border-t border-white/10 mt-auto">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-white/70 hover:bg-yellow-500/10 hover:text-yellow-500 font-medium transition-colors"
          >
            <LogOut className="w-5 h-5" />
            Log Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen max-w-full overflow-hidden">
        {/* Top Header */}
        <header className="bg-green-900 border-b border-green-800 p-4 flex items-center justify-between md:justify-end sticky top-0 z-30">
          <button 
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg bg-green-800 text-white"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-white bg-green-900 px-3 py-1.5 rounded-full border border-green-800">
              Admin / Peter K.
            </span>
            <Link 
              href="/" 
              target="_blank"
              className="text-sm font-medium text-yellow-600 hover:text-yellow-500 transition-colors"
            >
              View Live Site &rarr;
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6 md:p-10 flex-1 overflow-x-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}
