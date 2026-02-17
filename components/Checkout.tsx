
import React, { useState, useMemo } from 'react';
import { CartItem, Product, User } from '../types';

interface CheckoutProps {
  cartItems: CartItem[];
  products: Product[];
  onRemove: (id: string) => void;
  onSuccess: (productIds: string[]) => void;
  onCancel: () => void;
  currentUser: User | null;
  onLogin: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ 
  cartItems, 
  products, 
  onRemove, 
  onSuccess, 
  onCancel,
  currentUser,
  onLogin
}) => {
  const [email, setEmail] = useState(currentUser?.email || '');
  const [coupon, setCoupon] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);

  const cartProducts = useMemo(() => {
    return cartItems.map(item => products.find(p => p.id === item.productId)).filter(Boolean) as Product[];
  }, [cartItems, products]);

  const subtotal = cartProducts.reduce((sum, p) => sum + p.price, 0);
  const discount = coupon === 'FUTURE20' ? subtotal * 0.2 : 0;
  const total = subtotal - discount;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return alert('Please enter your email');
    
    setIsProcessing(true);
    // Simulate payment process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    onSuccess(cartProducts.map(p => p.id));
  };

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
        </div>
        <h2 className="text-3xl font-bold text-white mb-4">Your cart is empty</h2>
        <button onClick={onCancel} className="px-8 py-3 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-700 transition-all">
          Browse Products
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 lg:py-20">
      <h1 className="text-3xl font-heading font-bold text-white mb-10">Checkout</h1>
      
      {!currentUser && (
        <div className="mb-10 glass-card p-6 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border-blue-500/30">
          <div className="flex items-center">
            <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center mr-4">
              <svg className="w-5 h-5 text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-6-3a2 2 0 11-4 0 2 2 0 014 0zm-2 4a5 5 0 00-4.546 2.916A5.986 5.986 0 0010 16a5.986 5.986 0 004.546-2.084A5 5 0 0010 11z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="text-white font-bold">Have an account?</p>
              <p className="text-gray-400 text-sm">Log in for a faster checkout and to save items to your library.</p>
            </div>
          </div>
          <button onClick={onLogin} className="px-6 py-2 bg-gray-800 text-white rounded-xl text-sm font-bold hover:bg-gray-700 transition-all">
            Login
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left: Summary */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-white/5">
              <h3 className="font-bold text-white">Order Summary ({cartItems.length} items)</h3>
            </div>
            <div className="divide-y divide-white/5">
              {cartProducts.map(p => (
                <div key={p.id} className="p-6 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <img src={p.image} alt={p.title} className="w-16 h-16 rounded-xl object-cover" />
                    <div>
                      <h4 className="font-bold text-white">{p.title}</h4>
                      <p className="text-xs text-gray-400">{p.type} • Instant Delivery</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6">
                    <span className="font-bold text-white">${p.price}</span>
                    <button onClick={() => onRemove(p.id)} className="text-gray-500 hover:text-red-400 transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="glass-card rounded-3xl p-6">
            <h3 className="font-bold text-white mb-4">Refund Policy</h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Due to the digital nature of our products, we generally do not offer refunds once the assets have been accessed. 
              However, if you encounter any technical issues, our support team is available 24/7 to assist you. 
              <span className="text-blue-400 cursor-pointer ml-1">Learn more.</span>
            </p>
          </div>
        </div>

        {/* Right: Payment */}
        <div className="space-y-6">
          <form onSubmit={handleCheckout} className="glass-card rounded-3xl p-8 space-y-6 sticky top-24">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Delivery Email</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-gray-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
              <p className="text-[10px] text-gray-500 mt-2 italic">Your download link will be sent to this address.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Coupon Code</label>
              <div className="flex space-x-2">
                <input 
                  type="text" 
                  value={coupon}
                  onChange={e => setCoupon(e.target.value.toUpperCase())}
                  placeholder="CODE"
                  className="flex-1 bg-gray-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <button type="button" className="px-4 py-3 bg-gray-700 text-white rounded-xl font-bold text-sm">Apply</button>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 space-y-3">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Discount (20%)</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-xl font-extrabold text-white">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isProcessing}
              className={`w-full py-4 rounded-xl gradient-bg text-white font-bold text-lg shadow-lg transition-all flex items-center justify-center ${isProcessing ? 'opacity-70 cursor-not-allowed' : 'hover:scale-[1.02] active:scale-95'}`}
            >
              {isProcessing ? (
                <svg className="animate-spin h-6 w-6 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : `Pay $${total.toFixed(2)} Now`}
            </button>

            <div className="text-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-4">Secured by</p>
              <div className="flex justify-center space-x-4 opacity-50">
                <span className="text-xs font-bold">VISA</span>
                <span className="text-xs font-bold">MASTERCARD</span>
                <span className="text-xs font-bold">STRIPE</span>
                <span className="text-xs font-bold">BITCOIN</span>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
