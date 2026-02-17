
import React, { useEffect, useState } from 'react';
import { Product, ProductType } from '../types';
import { getProductRecommendations, generateMarketingCopy } from '../services/geminiService';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (id: string) => void;
  onBack: () => void;
  allProducts: Product[];
  onNavigateToProduct: (p: Product) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ 
  product, 
  onAddToCart, 
  onBack, 
  allProducts,
  onNavigateToProduct
}) => {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [aiPitch, setAiPitch] = useState<string>('');

  useEffect(() => {
    const fetchAiContent = async () => {
      const recIds = await getProductRecommendations(product, allProducts);
      const recs = allProducts.filter(p => recIds.includes(p.id) && p.id !== product.id);
      setRecommendations(recs.slice(0, 3));
      
      const pitch = await generateMarketingCopy(product.title);
      setAiPitch(pitch);
    };
    fetchAiContent();
  }, [product, allProducts]);

  const shareUrl = window.location.href;
  const shareText = `Check out this amazing digital asset on FutureGen: ${product.title}! #FutureGen #AITools`;

  const handleShare = (platform: 'twitter' | 'facebook' | 'linkedin') => {
    let url = '';
    switch (platform) {
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'linkedin':
        url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
        break;
    }
    window.open(url, '_blank', 'width=600,height=400');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={onBack}
        className="flex items-center text-gray-400 hover:text-white mb-8 transition-colors group"
      >
        <svg className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Explore
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
        <div className="space-y-6">
          <div className="relative rounded-3xl overflow-hidden border border-white/10 aspect-video lg:aspect-auto lg:h-[450px]">
            <img 
              src={product.image} 
              alt={product.title} 
              className="w-full h-full object-cover" 
            />
            <div className="absolute top-6 left-6">
              <span className="bg-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                {product.type}
              </span>
            </div>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="rounded-xl overflow-hidden border border-white/10 opacity-60 hover:opacity-100 transition-opacity cursor-pointer">
                <img src={`https://picsum.photos/seed/thumb${i}-${product.id}/400/300`} alt="Thumbnail" />
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col">
          <h1 className="text-4xl md:text-5xl font-heading font-extrabold text-white mb-4">
            {product.title}
          </h1>
          
          <div className="flex items-center space-x-4 mb-6">
            <div className="flex items-center">
              <span className="text-yellow-500 font-bold mr-1">{product.rating}</span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-yellow-500' : 'text-gray-600'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </div>
            <span className="text-gray-500">|</span>
            <span className="text-gray-400 font-medium">{product.reviews} verified reviews</span>
          </div>

          <div className="bg-blue-600/5 border border-blue-500/20 rounded-2xl p-6 mb-8 italic text-blue-200">
            <div className="flex items-start">
              <svg className="w-5 h-5 text-blue-400 mr-3 mt-1 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
              <div>
                <span className="font-bold text-xs uppercase tracking-wider block mb-1">AI Insight</span>
                "{aiPitch || 'Loading AI insights...'}"
              </div>
            </div>
          </div>

          <p className="text-gray-300 text-lg leading-relaxed mb-8">
            {product.longDescription}
          </p>

          <div className="grid grid-cols-2 gap-4 mb-10">
            {product.features.map((feature, i) => (
              <div key={i} className="flex items-center text-gray-400">
                <svg className="w-5 h-5 text-green-500 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center gap-6">
            <div className="flex flex-col min-w-[120px]">
              <span className="text-sm text-gray-500 line-through">$ {(product.price * 1.5).toFixed(2)}</span>
              <span className="text-4xl font-extrabold text-white">${product.price.toFixed(2)}</span>
            </div>
            
            <button 
              onClick={() => onAddToCart(product.id)}
              className="w-full flex-1 px-8 py-4 rounded-2xl gradient-bg text-white font-bold text-lg shadow-xl shadow-blue-500/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center"
            >
              Add to Cart
              <svg className="ml-2 w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </button>
          </div>

          <div className="mt-8 pt-8 border-t border-white/10">
            <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4">Share with your network</p>
            <div className="flex items-center space-x-4">
              <button onClick={() => handleShare('twitter')} className="w-10 h-10 rounded-full bg-gray-900 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-400 hover:bg-blue-400/10 transition-all group">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </button>
              <button onClick={() => handleShare('facebook')} className="w-10 h-10 rounded-full bg-gray-900 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-600 hover:bg-blue-600/10 transition-all">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" /></svg>
              </button>
              <button onClick={() => handleShare('linkedin')} className="w-10 h-10 rounded-full bg-gray-900 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:border-blue-500 hover:bg-blue-500/10 transition-all">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
              </button>
            </div>
          </div>
          
          <div className="mt-8 flex items-center justify-center space-x-6">
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg" alt="Stripe" className="h-5 opacity-40 hover:opacity-100 transition-opacity" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="PayPal" className="h-5 opacity-40 hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </div>

      {recommendations.length > 0 && (
        <div className="border-t border-white/10 pt-16">
          <h3 className="text-2xl font-heading font-bold text-white mb-8">You might also need</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recommendations.map(p => (
              <div 
                key={p.id} 
                onClick={() => onNavigateToProduct(p)}
                className="glass-card p-6 rounded-2xl cursor-pointer hover:border-blue-500/50 transition-all group"
              >
                <img src={p.image} alt={p.title} className="w-full h-32 object-cover rounded-xl mb-4" />
                <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors">{p.title}</h4>
                <div className="flex justify-between items-center mt-2">
                  <span className="text-gray-400 text-sm">{p.type}</span>
                  <span className="text-blue-400 font-bold">${p.price}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
