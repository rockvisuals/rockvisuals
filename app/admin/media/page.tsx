'use client';

import { useState, useEffect } from 'react';
import { Loader2, Trash2, CheckCircle2, Image as ImageIcon, Search, Filter } from 'lucide-react';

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
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [folderFilter, setFolderFilter] = useState('All');
  const [tagSearch, setTagSearch] = useState('');
  const [selectedTag, setSelectedTag] = useState('All');

  // Load images
  useEffect(() => {
    let active = true;
    const loadImages = async () => {
      await Promise.resolve();
      if (active) setLoading(true);
      try {
        // Query by folder depending on selection
        const folderParam = folderFilter === 'All' ? 'rock_visuals/*' : `rock_visuals/${folderFilter}`;
        const res = await fetch(`/api/cloudinary/images?folder=${folderParam}`);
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
  }, [folderFilter]);

  // Handle auto-resetting the confirm delete state
  useEffect(() => {
    if (!confirmDeleteId) return;
    const t = setTimeout(() => {
      setConfirmDeleteId(null);
    }, 4000);
    return () => clearTimeout(t);
  }, [confirmDeleteId]);

  const handleDelete = async (public_id: string) => {
    setDeletingId(public_id);
    setConfirmDeleteId(null);
    try {
      const res = await fetch('/api/cloudinary/delete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ public_id }),
      });
      if (res.ok) {
        setImages(images.filter(img => img.public_id !== public_id));
      } else {
        alert('Failed to delete image');
      }
    } catch (e) {
      console.error(e);
      alert('Failed to delete image');
    } finally {
      setDeletingId(null);
    }
  };

  // Compile all unique tags present in the loaded images for dynamic filter tabs
  const allUniqueTags = Array.from(
    new Set(images.flatMap(img => img.tags || []))
  ).filter(t => t.trim() !== '');

  // Clientside filtering matching both dynamic typed tags and direct click states
  const filteredImages = images.filter(img => {
    const tagsArr = img.tags || [];
    // Filter by selected tag badge
    if (selectedTag !== 'All' && !tagsArr.includes(selectedTag)) {
      return false;
    }
    // Filter by manual search input
    if (tagSearch) {
      const searchLower = tagSearch.toLowerCase().trim();
      return tagsArr.some(t => t.toLowerCase().includes(searchLower)) || 
             img.public_id.toLowerCase().includes(searchLower);
    }
    return true;
  });

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Media Library</h1>
          <p className="text-white/70">Manage, preview, and instantly filter your published media items.</p>
        </div>

        {/* Library Folder categorization selector */}
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 b-4 text-white/40" />
            <input 
              type="text" 
              placeholder="Search tag or public ID..."
              value={tagSearch}
              onChange={(e) => setTagSearch(e.target.value)}
              className="w-full bg-green-950 border border-green-800 rounded-xl pl-10 pr-4 py-3 font-medium text-sm text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-all"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-yellow-500 shrink-0 hidden sm:block" />
            <select 
              value={folderFilter}
              onChange={(e) => {
                setFolderFilter(e.target.value);
                setSelectedTag('All'); // Reset tag when swap libraries
              }}
              className="bg-green-900 border border-green-800 rounded-xl px-4 py-3 font-semibold text-white focus:outline-none focus:ring-2 focus:ring-yellow-500 shadow-sm font-display cursor-pointer"
            >
              <option value="All">All Folders</option>
              <option value="graduation">Graduation Folder</option>
              <option value="portfolio">General Portfolio</option>
            </select>
          </div>
        </div>
      </div>

      {/* Dynamic Taxonomy Tag Filters inside the dashboard view */}
      {images.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-mono font-bold tracking-wider text-white/50 uppercase">Filter with Tags:</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedTag('All')}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold font-display transition-all cursor-pointer ${
                selectedTag === 'All'
                  ? 'bg-yellow-500 text-white shadow-md'
                  : 'bg-green-950 text-white/70 hover:bg-green-900/40 border border-green-800'
              }`}
            >
              All Tags ({images.length})
            </button>
            {/* Added custom tags mentioned by user plus any discovered ones parsed from resources */}
            {['photography', 'videography', 'brand design', 'portrait'].map((preBuilt) => {
              if (selectedTag === 'All' && !images.some(img => (img.tags || []).includes(preBuilt))) return null;
              return (
                <button
                  key={preBuilt}
                  onClick={() => setSelectedTag(preBuilt)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold font-display transition-all uppercase tracking-wider cursor-pointer ${
                    selectedTag === preBuilt
                      ? 'bg-yellow-500 text-white shadow-md'
                      : 'bg-green-950 text-white/70 hover:bg-green-900/40 border border-green-800'
                  }`}
                >
                  {preBuilt}
                </button>
              );
            })}
            {/* Unique discovered tags from the library */}
            {allUniqueTags
              .filter(t => !['photography', 'videography', 'brand design', 'portrait'].includes(t.toLowerCase()))
              .map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold font-display transition-all uppercase tracking-wider cursor-pointer ${
                    selectedTag === tag
                      ? 'bg-yellow-500 text-white shadow-md'
                      : 'bg-green-950 text-white/70 hover:bg-green-900/40 border border-green-800'
                  }`}
                >
                  {tag}
                </button>
              ))}
          </div>
        </div>
      )}

      {/* Main Grid display area */}
      <div className="bg-green-900 rounded-3xl p-6 md:p-8 shadow-sm border border-green-800/50 min-h-[60vh]">
        {loading ? (
          <div className="h-64 flex flex-col items-center justify-center text-white/50 gap-4">
            <Loader2 className="w-10 h-10 animate-spin text-yellow-500" />
            <p className="font-semibold font-display">Loading media gallery...</p>
          </div>
        ) : filteredImages.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-white/50 gap-4">
            <div className="w-20 h-20 bg-green-950 rounded-full flex items-center justify-center">
              <ImageIcon className="w-10 h-10 text-white/50" />
            </div>
            <p className="font-semibold text-lg text-white/80 font-display">No tagged images found</p>
            <p className="text-sm text-white/60">Try choosing a different category badge or search phrase.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredImages.map(img => (
              <div key={img.public_id} className="group relative aspect-square bg-green-950 rounded-2xl overflow-hidden border border-green-805 shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={img.secure_url} alt="Published media" className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-500" loading="lazy" />
                
                <div className="absolute inset-0 bg-green-950/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4">
                  <div className="flex flex-wrap justify-center gap-1.5 mb-4 max-h-[45%] overflow-y-auto">
                    {(img.tags || []).map(tag => (
                      <span key={tag} className="bg-green-900/40 text-yellow-400 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full uppercase tracking-wider border border-green-800 backdrop-blur-sm">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* DOUBLE CONFIRM DELETE ACTION BUTTON */}
                  {confirmDeleteId === img.public_id ? (
                    <div className="flex flex-col items-center gap-2 bg-red-950/90 border border-red-500/30 p-2.5 rounded-xl z-20 animate-in fade-in zoom-in duration-205">
                      <span className="text-red-400 font-mono font-bold text-[10px] uppercase tracking-wide text-center">Are you sure?</span>
                      <div className="flex items-center gap-2">
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleDelete(img.public_id); }}
                          disabled={deletingId === img.public_id}
                          className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white text-[11px] font-bold rounded-md transition-all cursor-pointer shadow"
                        >
                          Delete
                        </button>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setConfirmDeleteId(null); }}
                          className="px-2.5 py-1 bg-green-850 hover:bg-green-700 text-white text-[11px] font-semibold rounded-md border border-green-700 transition-all cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button 
                      onClick={(e) => { e.stopPropagation(); setConfirmDeleteId(img.public_id); }}
                      disabled={deletingId === img.public_id}
                      className="p-3 bg-red-800/10 hover:bg-red-600 text-white rounded-full hover:scale-105 transition-all shadow-lg border border-red-800/20 cursor-pointer"
                      title="Direct Image Deletion (Double Confirm)"
                    >
                      {deletingId === img.public_id ? <Loader2 className="w-5 h-5 animate-spin" /> : <Trash2 className="w-5 h-5" />}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
