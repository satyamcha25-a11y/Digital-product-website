
import React from 'react';
import { User, Product } from '../types';

interface DashboardProps {
  user: User;
  products: Product[];
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, products, onLogout }) => {
  const purchasedProducts = products.filter(p => user.purchasedIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 lg:py-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-4xl font-heading font-extrabold text-white mb-2">Welcome Back, {user.name.split(' ')[0]}!</h1>
          <p className="text-gray-400">Manage your learning journey and tools.</p>
        </div>
        <div className="glass-card p-4 rounded-2xl flex items-center space-x-4">
          <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center text-blue-400 font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-bold text-white">{user.name}</p>
            <p className="text-xs text-gray-500">{user.email}</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar Nav */}
        <div className="lg:col-span-1 space-y-2">
          <button className="w-full text-left px-4 py-3 rounded-xl bg-blue-600 text-white font-bold transition-all">My Library</button>
          <button className="w-full text-left px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-all">Download History</button>
          <button className="w-full text-left px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-all">Profile Settings</button>
          <button className="w-full text-left px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-gray-800 transition-all">Affiliate Program</button>
          <button onClick={onLogout} className="w-full text-left px-4 py-3 rounded-xl text-red-400 hover:bg-red-400/10 transition-all mt-10">Sign Out</button>
        </div>

        {/* Main Library */}
        <div className="lg:col-span-3">
          <h2 className="text-2xl font-bold text-white mb-6">Purchased Products</h2>
          
          {purchasedProducts.length === 0 ? (
            <div className="glass-card p-12 text-center rounded-3xl">
              <svg className="w-16 h-16 text-gray-700 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.168.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
              <h3 className="text-xl font-bold text-gray-500 mb-2">You haven't purchased anything yet.</h3>
              <p className="text-gray-600 mb-6">Start your journey by exploring our premium assets.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {purchasedProducts.map(p => (
                <div key={p.id} className="glass-card rounded-3xl overflow-hidden flex flex-col group">
                  <div className="relative h-40">
                    <img src={p.image} alt={p.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="px-6 py-2 bg-white text-black font-bold rounded-full text-sm">View Details</button>
                    </div>
                  </div>
                  <div className="p-6">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-2 block">{p.type}</span>
                    <h3 className="text-lg font-bold text-white mb-4">{p.title}</h3>
                    <div className="flex space-x-2">
                      <button className="flex-1 py-2 gradient-bg text-white rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20">
                        Access Now
                      </button>
                      <button className="px-4 py-2 bg-gray-800 text-white rounded-xl text-sm font-bold">
                        Invoice
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
