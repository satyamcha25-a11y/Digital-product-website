
import React, { useState, useMemo } from 'react';
import { Product, ProductType } from '../types';
import ProductCard from './ProductCard';
import QuickViewModal from './QuickViewModal';

interface ProductGridProps {
  products: Product[];
  onSelectProduct: (p: Product) => void;
  onAddToCart: (id: string) => void;
  searchTerm: string;
  onSearchChange: (val: string) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ products = [], onSelectProduct, onAddToCart, searchTerm, onSearchChange }) => {
  const [filter, setFilter] = useState<string>('All');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  const categories = ['All', ...Object.values(ProductType)];
  
  const filteredProducts = useMemo(() => {
    if (!Array.isArray(products)) return [];
    return products.filter(p => {
      const matchesCategory = filter === 'All' || p.type === filter;
      const matchesSearch = (p.title || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
                           (p.description || '').toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, filter, searchTerm]);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
        <div>
          <h2 className="text-3xl font-heading font-bold dark:text-white text-gray-900 mb-2">
            {searchTerm ? `Results for "${searchTerm}"` : 'Our Digital Assets'}
          </h2>
          <p className="text-gray-500 dark:text-gray-400">
            {filteredProducts.length} premium tools found
          </p>
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                filter === cat 
                ? 'bg-blue-600 text-white ring-2 ring-blue-400 ring-offset-2 ring-offset-white dark:ring-offset-black' 
                : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400 hover:text-blue-600 dark:hover:text-white hover:bg-white dark:hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
      
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onClick={() => onSelectProduct(product)} 
              onAdd={() => onAddToCart(product.id)}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass-card rounded-3xl border-dashed border-2 border-white/10">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold dark:text-white text-gray-900">No assets found</h3>
          <button 
            onClick={() => { setFilter('All'); onSearchChange?.(''); }}
            className="mt-6 text-blue-500 font-bold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}

      {quickViewProduct && (
        <QuickViewModal 
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
          onAddToCart={onAddToCart}
          onFullPreview={onSelectProduct}
        />
      )}
    </section>
  );
};

export default ProductGrid;
