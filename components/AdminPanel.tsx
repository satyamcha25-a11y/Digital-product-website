
import React, { useState, useMemo, useRef } from 'react';
import { Product, ProductType } from '../types';
import { generateMarketingCopy } from '../services/geminiService';
import { apiService } from '../services/apiService';

interface AdminPanelProps {
  products: Product[];
  setProducts: (products: Product[]) => void;
}

const AdminPanel: React.FC<AdminPanelProps> = ({ products, setProducts }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isGeneratingCopy, setIsGeneratingCopy] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState<Partial<Product>>({
    title: '',
    description: '',
    longDescription: '',
    price: 0,
    type: ProductType.COURSE,
    image: '',
    features: [''],
    targetAudience: '',
    status: 'Live'
  });

  const filteredProducts = useMemo(() => {
    return products.filter(p => 
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.type.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  const handleEditClick = (product: Product) => {
    setEditingId(product.id);
    setFormData({
      title: product.title,
      description: product.description,
      longDescription: product.longDescription,
      price: product.price,
      type: product.type,
      image: product.image,
      features: product.features.length > 0 ? [...product.features] : [''],
      targetAudience: product.targetAudience,
      status: product.status || 'Live'
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      longDescription: '',
      price: 0,
      type: ProductType.COURSE,
      image: '',
      features: [''],
      targetAudience: '',
      status: 'Live'
    });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("Image size must be less than 2MB");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, image: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || formData.price === undefined) return alert('Please fill in title and price');

    setIsSaving(true);
    try {
      const productData: Product = {
        id: editingId || Math.random().toString(36).substr(2, 9),
        title: formData.title || '',
        description: formData.description || '',
        longDescription: formData.longDescription || '',
        price: Number(formData.price),
        type: (formData.type as ProductType) || ProductType.COURSE,
        image: formData.image || `https://picsum.photos/seed/${formData.title}/800/600`,
        features: (formData.features || []).filter(f => f.trim() !== ''),
        targetAudience: formData.targetAudience || '',
        rating: editingId ? (products.find(p => p.id === editingId)?.rating || 5.0) : 5.0,
        reviews: editingId ? (products.find(p => p.id === editingId)?.reviews || 0) : 0,
        isBestseller: editingId ? products.find(p => p.id === editingId)?.isBestseller : false,
        status: formData.status || 'Live'
      };

      await apiService.saveProduct(productData);
      
      // Update local state to reflect changes immediately
      if (editingId) {
        setProducts(products.map(p => p.id === editingId ? productData : p));
        setEditingId(null);
      } else {
        setProducts([...products, productData]);
      }
      resetForm();
      alert(editingId ? 'Global Update Pushed!' : 'New Asset Initialized!');
    } catch (err) {
      alert("Failed to save to cloud ledger.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this product permanently?')) {
      setIsSaving(true);
      try {
        await apiService.deleteProduct(id);
        setProducts(products.filter(p => p.id !== id));
        if (editingId === id) handleCancelEdit();
      } catch (err) {
        alert("Failed to delete asset.");
      } finally {
        setIsSaving(false);
      }
    }
  };

  const handleFeatureChange = (index: number, value: string) => {
    const newFeatures = [...(formData.features || [])];
    newFeatures[index] = value;
    setFormData({ ...formData, features: newFeatures });
  };

  const addFeatureField = () => {
    setFormData({ ...formData, features: [...(formData.features || []), ''] });
  };

  const removeFeatureField = (index: number) => {
    const newFeatures = (formData.features || []).filter((_, i) => i !== index);
    setFormData({ ...formData, features: newFeatures.length > 0 ? newFeatures : [''] });
  };

  const handleAiCopyGen = async () => {
    if (!formData.title) return alert('Enter a product title first.');
    setIsGeneratingCopy(true);
    try {
      const copy = await generateMarketingCopy(formData.title);
      setFormData(prev => ({ ...prev, description: copy }));
    } catch (err) {
      alert('Failed to generate copy.');
    } finally {
      setIsGeneratingCopy(false);
    }
  };

  return (
    <div className={`max-w-7xl mx-auto px-4 py-12 lg:py-20 animate-in fade-in duration-700 ${isSaving ? 'opacity-50 pointer-events-none' : ''}`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-4xl font-heading font-extrabold text-white mb-2 tracking-tight">Product Studio</h1>
          <p className="text-gray-400">Manage your digital inventory and launch new releases.</p>
        </div>
        <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full">
          <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
          <span className="text-emerald-400 text-[10px] font-black uppercase tracking-widest">Master Admin Active</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          <div className="glass-card rounded-3xl p-8 border-white/5 shadow-2xl sticky top-24">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-white flex items-center">
                <svg className="w-6 h-6 mr-3 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                {editingId ? "Refine Release" : "Publish New Asset"}
              </h2>
              {editingId && (
                <button onClick={handleCancelEdit} className="text-xs font-bold text-gray-500 hover:text-white uppercase tracking-widest transition-colors">Discard Changes</button>
              )}
            </div>
            
            <form onSubmit={handleSaveProduct} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 px-1">Internal Title</label>
                  <input 
                    type="text" 
                    required
                    value={formData.title}
                    placeholder="e.g., Ultimate AI Toolkit"
                    onChange={e => setFormData({...formData, title: e.target.value})}
                    className="w-full bg-gray-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" 
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 px-1">Market Price ($)</label>
                  <input 
                    type="number" 
                    required
                    step="0.01"
                    value={formData.price}
                    placeholder="49.99"
                    onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                    className="w-full bg-gray-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all font-mono" 
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 px-1">Category</label>
                  <select 
                    value={formData.type}
                    onChange={e => setFormData({...formData, type: e.target.value as ProductType})}
                    className="w-full bg-gray-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none cursor-pointer"
                  >
                    {Object.values(ProductType).map(t => <option key={t} value={t} className="bg-gray-900">{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 px-1">Market Status</label>
                  <select 
                    value={formData.status}
                    onChange={e => setFormData({...formData, status: e.target.value as 'Live' | 'Draft'})}
                    className="w-full bg-gray-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white focus:outline-none"
                  >
                    <option value="Live">Public (Live)</option>
                    <option value="Draft">Restricted (Draft)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 px-1">Product Visual</label>
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="flex-1 space-y-4">
                    <div 
                      onClick={() => fileInputRef.current?.click()}
                      className="group cursor-pointer w-full h-32 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center bg-white/[0.02] hover:bg-white/[0.05] hover:border-blue-500/50 transition-all"
                    >
                      <svg className="w-8 h-8 text-gray-600 group-hover:text-blue-500 mb-2 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="text-[10px] font-bold text-gray-500 uppercase tracking-tighter group-hover:text-white">Upload High-Res Media</p>
                      <input 
                        ref={fileInputRef}
                        type="file" 
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden" 
                      />
                    </div>
                  </div>
                  {formData.image && (
                    <div className="w-full sm:w-48 aspect-square rounded-2xl overflow-hidden border border-white/10 bg-black flex-shrink-0 relative group">
                      <img src={formData.image} alt="Preview" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <button type="button" onClick={() => setFormData(p => ({...p, image: ''}))} className="bg-red-500 text-white p-2 rounded-full">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-2 px-1">
                  <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest">Card Description (Pitch)</label>
                  <button 
                    type="button"
                    onClick={handleAiCopyGen}
                    disabled={isGeneratingCopy}
                    className="text-[9px] text-blue-400 font-bold hover:text-blue-300 flex items-center uppercase tracking-widest group"
                  >
                    <span className="mr-1.5 group-hover:animate-spin">✨</span>
                    {isGeneratingCopy ? 'Processing...' : 'Generate with Gemini'}
                  </button>
                </div>
                <textarea 
                  value={formData.description}
                  placeholder="A short, catchy description for the browse view..."
                  onChange={e => setFormData({...formData, description: e.target.value})}
                  className="w-full bg-gray-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm h-24 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none" 
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-2 px-1">In-Depth Details (Full Copy)</label>
                <textarea 
                  value={formData.longDescription}
                  placeholder="The full sales pitch for the details page..."
                  onChange={e => setFormData({...formData, longDescription: e.target.value})}
                  className="w-full bg-gray-950/50 border border-white/10 rounded-2xl px-5 py-4 text-white text-sm h-40 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all" 
                />
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-500 uppercase tracking-widest mb-4 px-1">Key Features & Technical Perks</label>
                <div className="grid grid-cols-1 gap-3">
                  {formData.features?.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 group/feature">
                      <div className="w-10 h-10 flex-shrink-0 bg-gray-900 rounded-xl flex items-center justify-center border border-white/5 text-gray-600 font-mono text-xs">
                        {index + 1}
                      </div>
                      <input 
                        type="text"
                        value={feature}
                        placeholder="Instant access, Full source code, 24/7 Support..."
                        onChange={(e) => handleFeatureChange(index, e.target.value)}
                        className="flex-1 bg-gray-900/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-blue-500/30 transition-all"
                      />
                      <button 
                        type="button" 
                        onClick={() => removeFeatureField(index)}
                        className="p-2 text-gray-700 hover:text-red-500 transition-colors opacity-0 group-hover/feature:opacity-100"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    </div>
                  ))}
                  <button 
                    type="button" 
                    onClick={addFeatureField}
                    className="w-full py-3 border border-dashed border-white/10 rounded-xl text-[10px] font-black text-blue-400 hover:bg-blue-400/5 uppercase tracking-widest transition-all mt-2"
                  >
                    + Append New Feature
                  </button>
                </div>
              </div>

              <button 
                type="submit"
                className="w-full py-5 rounded-2xl font-black text-white shadow-2xl transition-all hover:scale-[1.01] active:scale-95 text-lg uppercase tracking-widest gradient-bg"
              >
                {editingId ? 'Push Global Update' : 'Initialize Asset Release'}
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="glass-card rounded-3xl overflow-hidden border-white/5 flex flex-col shadow-2xl bg-black/20">
            <div className="p-8 border-b border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
              <h3 className="font-black text-white text-xl tracking-tight uppercase italic">Vault Inventory</h3>
              <div className="relative w-full sm:w-auto">
                <input 
                  type="text" 
                  placeholder="Quick Search..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full bg-gray-950/80 border border-white/10 rounded-full py-2 px-10 text-xs text-white focus:outline-none focus:ring-1 focus:ring-blue-500/50"
                />
              </div>
            </div>
            
            <div className="divide-y divide-white/5 overflow-y-auto max-h-[1000px] custom-scrollbar">
              {filteredProducts.length > 0 ? (
                filteredProducts.map(p => (
                  <div key={p.id} className={`p-6 flex items-center justify-between group hover:bg-white/[0.03] transition-all ${editingId === p.id ? 'bg-blue-500/5' : ''}`}>
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 rounded-2xl overflow-hidden flex-shrink-0 border border-white/10">
                        <img src={p.image} className="w-full h-full object-cover" alt="" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold group-hover:text-blue-400 transition-colors">{p.title}</h4>
                        <div className="flex items-center space-x-2 mt-0.5">
                          <span className={`text-[9px] font-bold uppercase tracking-widest ${p.status === 'Live' ? 'text-emerald-500' : 'text-amber-500'}`}>{p.status}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => handleEditClick(p)} 
                        className="w-9 h-9 flex items-center justify-center bg-gray-900 border border-white/5 text-gray-500 hover:text-blue-400 hover:border-blue-400/30 rounded-xl transition-all"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                      </button>
                      <button 
                        onClick={() => handleDelete(p.id)} 
                        className="w-9 h-9 flex items-center justify-center bg-gray-900 border border-white/5 text-gray-500 hover:text-red-500 hover:border-red-500/30 rounded-xl transition-all"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-20 text-center">
                  <p className="text-gray-600 text-sm font-bold uppercase tracking-widest">No assets found</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      
      {isSaving && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
          <div className="bg-gray-900 p-6 rounded-2xl border border-white/10 shadow-2xl flex items-center space-x-4">
            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-white font-bold text-sm">Committing to Cloud Ledger...</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;
