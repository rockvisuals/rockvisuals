import Link from 'next/link';
import { Camera, Image as ImageIcon, Upload, Eye } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-emerald-950 mb-2">Welcome back, Peter</h1>
        <p className="text-neutral-500">Manage your Rock Visuals portfolio and uploads.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Link 
          href="/admin/upload"
          className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-neutral-100 group flex items-start gap-6"
        >
          <div className="w-16 h-16 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Upload className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-emerald-950 mb-2">Upload New Media</h3>
            <p className="text-neutral-500 text-sm">Add new photos to your graduation or general portfolio sections.</p>
          </div>
        </Link>

        <Link 
          href="/admin/media"
          className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-neutral-100 group flex items-start gap-6"
        >
          <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:scale-110 transition-transform">
            <ImageIcon className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-emerald-950 mb-2">Media Library</h3>
            <p className="text-neutral-500 text-sm">Manage, delete, or organize your existing uploaded images.</p>
          </div>
        </Link>
      </div>

      <div className="bg-emerald-950 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10 space-y-2 text-center md:text-left">
          <h3 className="text-2xl font-serif font-bold">Your Live Site</h3>
          <p className="text-emerald-100/70 max-w-md">
            Any changes you make to the media library are instantly published to your public portfolio.
          </p>
        </div>
        <Link 
          href="/" 
          target="_blank"
          className="relative z-10 bg-amber-500 text-emerald-950 px-8 py-4 rounded-xl font-bold hover:bg-amber-400 transition-colors flex items-center gap-2 shadow-lg shadow-amber-500/20 whitespace-nowrap"
        >
          <Eye className="w-5 h-5" /> View Public Site
        </Link>
      </div>
    </div>
  );
}
