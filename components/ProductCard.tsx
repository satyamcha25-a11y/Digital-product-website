
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: () => void;
  onAdd: () => void;
  onQuickView: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick, onAdd, onQuickView }) => {
  return (
    <div className="group relative flex flex-col bg-gray-900/50 dark:bg-gray-900/50 border border-white/10 dark:border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-500 hover:translate-y-[-8px] hover:shadow-2xl hover:shadow-blue-500/10">
      {/* Image Container with Consistent Aspect Ratio */}
      <div 
        className="relative aspect-[16/10] cursor-pointer overflow-hidden"
        onClick={onClick}
      >
        {/* Parallax Image Effect */}
        <img 
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-115 group-hover:-translate-y-4" 
        />
        
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500"></div>
        
        {/* Quick View Overlay Button */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 bg-black/30 backdrop-blur-[2px]">
          <button 
            onClick={(e) => { e.stopPropagation(); onQuickView(product); }}
            className="px-6 py-3 bg-white text-black rounded-full text-sm font-bold shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center transform translate-y-4 group-hover:translate-y-0 duration-500"
          >
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            Quick View
          </button>
        </div>

        {/* Enhanced Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
          {product.isBestseller && (
            <div className="flex items-center space-x-1.5 bg-gradient-to-r from-orange-500 to-amber-600 text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-[0_0_15px_rgba(249,115,22,0.4)] animate-in fade-in slide-in-from-left-4 duration-500">
              <svg className="w-3 h-3 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span>Bestseller</span>
            </div>
          )}
        </div>
        
        <div className="absolute top-4 right-4 flex items-center space-x-2 z-10">
          <span className="bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-md border border-white/10 uppercase tracking-tighter">
            {product.type}
          </span>
        </div>
      </div>
      
      {/* Content Area */}
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-3">
          <h3 
            className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors cursor-pointer line-clamp-1"
            onClick={onClick}
          >
            {product.title}
          </h3>
          <span className="text-xl font-extrabold text-blue-400 ml-2">${product.price}</span>
        </div>
        
        <p className="text-gray-400 text-sm mb-6 flex-grow line-clamp-2 leading-relaxed">
          {product.description}
        </p>
        
        <div className="flex items-center space-x-3 mt-auto">
          <button 
            onClick={onAdd}
            className="flex-1 px-4 py-2.5 gradient-bg text-white rounded-xl text-sm font-bold hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-blue-500/10"
          >
            Add to Cart
          </button>
          <button 
            onClick={onClick}
            className="px-4 py-2.5 bg-gray-800 text-gray-300 rounded-xl text-sm font-bold hover:bg-gray-700 hover:text-white transition-all"
          >
            Details
          </button>
        </div>
      </div>
      
      {/* Footer Info */}
      <div className="px-6 py-3 bg-gray-900/40 border-t border-white/5 flex items-center justify-between text-[11px] text-gray-500">
        <div className="flex items-center">
          <div className="flex text-yellow-500 mr-2">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <span className="font-bold text-gray-300">{product.rating}</span>
          <span className="ml-1 opacity-60">({product.reviews})</span>
        </div>
        <div className="flex items-center space-x-1">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
          <span>Instant Access</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
