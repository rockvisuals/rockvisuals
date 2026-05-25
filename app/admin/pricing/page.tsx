'use client';

import { useState, useEffect } from 'react';
import { Loader2, Plus, Trash2, Save, GripVertical, ChevronUp, ChevronDown } from 'lucide-react';

interface PricingItem {
  id: string;
  service: string;
  price: string;
  category: string;
}

export default function AdminPricing() {
  const [pricing, setPricing] = useState<PricingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  useEffect(() => {
    fetch('/api/pricing')
      .then(res => res.json())
      .then(data => {
        setPricing(data);
        setLoading(false);
      })
      .catch(e => {
        console.error(e);
        setError('Failed to load pricing');
        setLoading(false);
      });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('/api/pricing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(pricing)
      });
      const data = await res.json();
      if (res.ok) {
        setSuccess('Pricing updated and reordered successfully!');
        setTimeout(() => setSuccess(''), 3000);
      } else {
        throw new Error(data.error || 'Failed to save');
      }
    } catch (e: any) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const updateItem = (id: string, field: keyof PricingItem, value: string) => {
    setPricing(pricing.map(item => item.id === id ? { ...item, [field]: value } : item));
  };

  const deleteItem = (id: string) => {
    setPricing(pricing.filter(item => item.id !== id));
  };

  const addItem = () => {
    const newItem: PricingItem = {
      id: Date.now().toString(),
      service: 'New Service',
      price: 'MWK 0',
      category: 'Photography'
    };
    setPricing([...pricing, newItem]);
  };

  // Drag and Drop ordering handlers
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    // To ensure compatibility with older browsers/Vercel environments
    e.dataTransfer.setData('text/plain', index.toString());
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === index) return;

    const reordered = [...pricing];
    const [removed] = reordered.splice(draggedIndex, 1);
    reordered.splice(index, 0, removed);

    setPricing(reordered);
    setDraggedIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  // Arrow utility reordering handlers
  const moveUp = (index: number) => {
    if (index === 0) return;
    const reordered = [...pricing];
    const temp = reordered[index];
    reordered[index] = reordered[index - 1];
    reordered[index - 1] = temp;
    setPricing(reordered);
  };

  const moveDown = (index: number) => {
    if (index === pricing.length - 1) return;
    const reordered = [...pricing];
    const temp = reordered[index];
    reordered[index] = reordered[index + 1];
    reordered[index + 1] = temp;
    setPricing(reordered);
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-yellow-500" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-white mb-2">Pricing Management</h1>
          <p className="text-white/70">Reorder list with Drag-and-Drop or arrow indicators, then save your changes.</p>
        </div>
        <button 
          onClick={handleSave}
          disabled={saving}
          className="bg-yellow-500 hover:bg-yellow-400 text-white px-6 py-3 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 disabled:opacity-50 font-display cursor-pointer"
        >
          {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
          Save Changes
        </button>
      </div>

      {error && (
        <div className="p-4 bg-green-900 border border-yellow-500 text-yellow-500 font-semibold rounded-xl">
          {error}
        </div>
      )}

      {success && (
        <div className="p-4 bg-green-800 text-white font-semibold rounded-xl border border-green-700">
          {success}
        </div>
      )}

      <div className="bg-green-900 rounded-3xl p-6 md:p-8 shadow-sm border border-green-800/50 space-y-6">
        {pricing.length === 0 ? (
          <p className="text-white/50 text-center py-8">No pricing items configured.</p>
        ) : (
          <div className="space-y-4">
            {pricing.map((item, index) => (
              <div 
                key={item.id} 
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDrop={(e) => handleDrop(e, index)}
                onDragEnd={handleDragEnd}
                className={`flex flex-col md:flex-row gap-4 items-start md:items-center bg-green-950 p-4 rounded-xl border transition-all ${
                  draggedIndex === index ? 'opacity-40 border-yellow-500 border-dashed' : 'border-green-850 hover:border-green-700'
                }`}
              >
                {/* Drag Grip indicator */}
                <div className="hidden md:flex items-center gap-1 cursor-grab text-white/40 hover:text-white transition-colors py-2">
                  <GripVertical className="w-5 h-5" />
                </div>

                <div className="flex-1 space-y-1 w-full">
                  <label className="text-[10px] text-white/50 uppercase font-mono tracking-wider">Service Name</label>
                  <input
                    type="text"
                    value={item.service}
                    onChange={(e) => updateItem(item.id, 'service', e.target.value)}
                    className="w-full bg-transparent border-b border-green-800 text-white focus:outline-none focus:border-yellow-500 py-1 font-display"
                  />
                </div>
                
                <div className="flex-1 space-y-1 w-full">
                  <label className="text-[10px] text-white/50 uppercase font-mono tracking-wider">Category</label>
                  <select
                    value={item.category}
                    onChange={(e) => updateItem(item.id, 'category', e.target.value)}
                    className="w-full bg-transparent border-b border-green-800 text-white focus:outline-none focus:border-yellow-500 py-1 [&>option]:bg-green-950 font-display"
                  >
                    <option value="Photography">Photography</option>
                    <option value="Videography">Videography</option>
                    <option value="Graphic Design">Graphic Design</option>
                    <option value="Events">Events</option>
                  </select>
                </div>

                <div className="flex-1 space-y-1 w-full">
                  <label className="text-[10px] text-white/50 uppercase font-mono tracking-wider">Price</label>
                  <input
                    type="text"
                    value={item.price}
                    onChange={(e) => updateItem(item.id, 'price', e.target.value)}
                    className="w-full bg-transparent border-b border-green-800 text-white focus:outline-none focus:border-yellow-500 py-1 font-mono text-yellow-500"
                  />
                </div>

                {/* Move Controls and Delete Button */}
                <div className="flex items-center gap-2 self-end md:self-auto md:mt-4">
                  <div className="flex bg-green-900 border border-green-800 rounded-lg p-0.5">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => moveUp(index)}
                      className="p-1.5 text-white/60 hover:text-yellow-500 disabled:opacity-20 disabled:hover:text-white/60 transition-colors"
                      title="Move Up"
                    >
                      <ChevronUp className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={index === pricing.length - 1}
                      onClick={() => moveDown(index)}
                      className="p-1.5 text-white/60 hover:text-yellow-500 disabled:opacity-20 disabled:hover:text-white/60 transition-colors"
                      title="Move Down"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    onClick={() => deleteItem(item.id)}
                    className="p-2 text-white/40 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <button 
          onClick={addItem}
          className="w-full py-4 border-2 border-dashed border-green-800 text-yellow-500 font-bold rounded-xl hover:bg-green-800/20 hover:border-yellow-500/50 transition-all flex items-center justify-center gap-2 font-display cursor-pointer"
        >
          <Plus className="w-5 h-5" /> Add Service
        </button>
      </div>
    </div>
  );
}
