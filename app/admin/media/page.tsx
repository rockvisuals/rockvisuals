'use client';

import { useState, useEffect } from 'react';
import { Loader2, Trash2, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import Image from 'next/image';

interface CloudinaryResource {
  public_id: string;
  secure_url: string;
  folder: string;
  tags: string[];
}

export default function MediaLibrary() {
  const [images, setImages] = useState<CloudinaryResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    let active = true;
    const loadImages = async () => {
      // Async setState to avoid cascading render lint error
      await Promise.resolve();
      if (active) setLoading(true);
      try {
        const res = await fetch(`/api/cloudinary/images?folder=rock_visuals/*&tag=${filter}`);
        const data = await res.json();
        if (active && res.ok) setImages(data.resources || []);
      } catch (e) {
        console.error(e);
      } finally {
        if (active) setLoading(false);
      }
    };
    loadImages();
    return () => { active = false; };
  }, [filter]);

  const handleDelete = async (public_id: string) => {
    if (!confirm('Are you sure you want to delete this image? It will be removed from your public portfolio immediately.')) return;
    
    setDeletingId(public_id);
    try {
      const res = await fetch('/api/cloudinary/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ public_id }),
      });
      if (res.ok) {
        setImages(images.filter(img => img.public_id !== public_id));
      }
    } catch (e) {
      console.error(e);
      alert('Failed to delete image');
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-serif font-bold text-emerald-950 mb-2">Media Library</h1>
          <p className="text-neutral-500">Manage images currently published on your website.</p>
        </div>

        <select 
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-white border border-neutral-200 rounded-xl px-4 py-3 font-semibold text-emerald-950 focus:outline-none focus:ring-2 focus:ring-amber-500 shadow-sm"
        >
          <option value="All">All Images</option>
          <option value="graduation">Graduation</option>
          <option value="portfolio">General Portfolio</option>
        </select>
      </div>

      <div className="bg-white rounded-3xl p-6 md:p-8 shadow-sm border border-neutral-100 min-h-[60vh]">
        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center text-emerald-950/50 gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-amber-500" />
            <p className="font-semibold">Loading media...</p>
          </div>
        ) : images.length === 0 ? (
           <div className="h-64 flex flex-col items-center justify-center text-emerald-950/50 gap-4">
             <div className="w-20 h-20 bg-neutral-50 rounded-full flex items-center justify-center">
                <ImageIcon className="w-10 h-10 text-neutral-300" />
             </div>
             <p className="font-semibold text-lg text-neutral-600">No images found</p>
             <p className="text-sm text-neutral-400">Upload some images to see them here.</p>
           </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {images.map(img => (
              <div key={img.public_id} className="group relative aspect-square bg-neutral-100 rounded-2xl overflow-hidden border border-neutral-200">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.secure_url} alt="Published media" className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" loading="lazy" />
                
                <div className="absolute inset-0 bg-emerald-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                  <div className="flex flex-wrap justify-center gap-2 mb-4">
                    {img.tags.map(tag => (
                      <span key={tag} className="bg-white/20 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button 
                    onClick={() => handleDelete(img.public_id)}
                    disabled={deletingId === img.public_id}
                    className="p-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg disabled:opacity-50"
                    title="Delete Image"
                  >
                    {deletingId === img.public_id ? <Loader2 className="w-5 h-5 animate-spin" /> : <Trash2 className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
