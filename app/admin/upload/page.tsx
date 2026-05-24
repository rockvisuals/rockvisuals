'use client';

import { useState, useRef } from 'react';
import { UploadCloud, Loader2, CheckCircle2, X } from 'lucide-react';
import Image from 'next/image';

const CATEGORIES = {
  graduation: ['Individual Portraits', 'Cap & Gown', 'Group Photos', 'Class of 2026', 'All'],
  portfolio: ['Photography', 'Videography', 'Graphic Design'],
};

export default function AdminUpload() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isGraduation, setIsGraduation] = useState(true);
  const [category, setCategory] = useState(CATEGORIES.graduation[0]);
  const [uploading, setUploading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      if (!selected.type.startsWith('image/')) {
        setError('Please select an image file.');
        return;
      }
      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
      setError('');
      setSuccessMessage('');
    }
  };

  const clearSelection = () => {
    setFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setError('');
    setSuccessMessage('');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('category', category);
    formData.append('isGraduation', isGraduation.toString());

    try {
      const res = await fetch('/api/cloudinary/upload', {
        method: 'POST',
        body: formData,
      });
      
      const data = await res.json();

      if (res.ok) {
        setSuccessMessage('Image uploaded successfully!');
        clearSelection();
      } else {
        setError(data.error || 'Upload failed');
      }
    } catch (err) {
      setError('An error occurred during upload.');
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div>
        <h1 className="text-3xl font-serif font-bold text-emerald-950 mb-2">Upload Media</h1>
        <p className="text-neutral-500">Publish new images directly to your website portfolio.</p>
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-neutral-100">
        
        {/* Type Selection */}
        <div className="mb-8 p-1 bg-neutral-100 rounded-xl flex">
          <button 
            type="button"
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${isGraduation ? 'bg-white text-emerald-950 shadow-sm' : 'text-neutral-500 hover:text-emerald-950'}`}
            onClick={() => { setIsGraduation(true); setCategory(CATEGORIES.graduation[0]); }}
          >
            Graduation Portfolio
          </button>
          <button 
            type="button"
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${!isGraduation ? 'bg-white text-emerald-950 shadow-sm' : 'text-neutral-500 hover:text-emerald-950'}`}
            onClick={() => { setIsGraduation(false); setCategory(CATEGORIES.portfolio[0]); }}
          >
            General Portfolio
          </button>
        </div>

        {/* Category Selection */}
        <div className="mb-8">
          <label className="block text-sm font-semibold text-emerald-950 mb-3">Select Specific Category</label>
          <div className="flex flex-wrap gap-3">
            {(isGraduation ? CATEGORIES.graduation : CATEGORIES.portfolio).map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all border ${
                  category === cat 
                    ? 'bg-emerald-950 border-emerald-950 text-amber-500 shadow-md' 
                    : 'bg-white border-neutral-200 text-neutral-600 hover:border-emerald-950/30 hover:bg-neutral-50'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* File Dropzone / Preview */}
        <div className="mb-8">
          <label className="block text-sm font-semibold text-emerald-950 mb-3">Image File</label>
          
          {!previewUrl ? (
            <button 
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full h-64 border-2 border-dashed border-neutral-300 rounded-2xl flex flex-col items-center justify-center gap-4 text-neutral-500 hover:bg-neutral-50 hover:border-amber-500 hover:text-emerald-950 transition-all cursor-pointer group"
            >
              <div className="w-16 h-16 rounded-full bg-neutral-100 flex items-center justify-center group-hover:bg-amber-100 transition-colors">
                <UploadCloud className="w-8 h-8 group-hover:text-amber-600" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-lg">Click to browse files</p>
                <p className="text-sm opacity-70">JPG, PNG, WEBP up to 10MB</p>
              </div>
            </button>
          ) : (
            <div className="relative w-full h-64 bg-neutral-100 rounded-2xl overflow-hidden border border-neutral-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={previewUrl} alt="Preview" className="w-full h-full object-contain" />
              <button 
                type="button"
                onClick={clearSelection}
                className="absolute top-4 right-4 w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-red-600 transition-colors"
                disabled={uploading}
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          )}
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            className="hidden" 
            accept="image/*" 
          />
        </div>

        {/* Feedback Messages */}
        {error && <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl border border-red-100 text-sm font-semibold">{error}</div>}
        {successMessage && (
          <div className="mb-6 p-4 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-100 text-sm font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" /> {successMessage}
          </div>
        )}

        {/* Submit */}
        <button
          onClick={handleUpload}
          disabled={!file || uploading}
          className="w-full bg-amber-500 text-emerald-950 font-bold text-lg rounded-xl py-4 hover:bg-amber-400 focus:ring-4 focus:ring-amber-500/30 transition-all shadow-lg shadow-amber-500/20 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {uploading ? (
            <><Loader2 className="w-6 h-6 animate-spin" /> Publishing...</>
          ) : (
            <><UploadCloud className="w-5 h-5" /> Publish to Portfolio</>
          )}
        </button>

      </div>
    </div>
  );
}
