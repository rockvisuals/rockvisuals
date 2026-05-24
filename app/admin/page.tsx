import Link from 'next/link';
import { Camera, Image as ImageIcon, Upload, Eye } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-serif font-bold text-white mb-2">Welcome back, Peter</h1>
        <p className="text-white/70">Manage your Rock Visuals portfolio and uploads.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Link 
          href="/admin/upload"
          className="bg-green-900 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-green-800/50 group flex items-start gap-6"
        >
          <div className="w-16 h-16 rounded-2xl bg-yellow-500/10 text-yellow-500 flex items-center justify-center group-hover:scale-110 transition-transform">
            <Upload className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Upload New Media</h3>
            <p className="text-white/70 text-sm">Add new photos to your graduation or general portfolio sections.</p>
          </div>
        </Link>

        <Link 
          href="/admin/media"
          className="bg-green-900 p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-green-800/50 group flex items-start gap-6"
        >
          <div className="w-16 h-16 rounded-2xl bg-green-800 text-yellow-500 flex items-center justify-center group-hover:scale-110 transition-transform">
            <ImageIcon className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Media Library</h3>
            <p className="text-white/70 text-sm">Manage, delete, or organize your existing uploaded images.</p>
          </div>
        </Link>
      </div>

      <div className="bg-green-950 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10 space-y-2 text-center md:text-left">
          <h3 className="text-2xl font-serif font-bold">Your Live Site</h3>
          <p className="text-white/70 max-w-md">
            Any changes you make to the media library are instantly published to your public portfolio.
          </p>
        </div>
        <Link 
          href="/" 
          target="_blank"
          className="relative z-10 bg-yellow-500 text-white px-8 py-4 rounded-xl font-bold hover:bg-yellow-400 transition-colors flex items-center gap-2 shadow-lg shadow-yellow-500/20 whitespace-nowrap"
        >
          <Eye className="w-5 h-5" /> View Public Site
        </Link>
      </div>
    </div>
  );
}
