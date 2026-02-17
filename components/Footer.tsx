
import React from 'react';
import { Page } from '../types';

interface FooterProps {
  onNavigate: (p: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-gray-950 border-t border-white/5 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center cursor-pointer mb-6" onClick={() => onNavigate(Page.HOME)}>
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center mr-2">
                <span className="text-white font-bold text-xl">F</span>
              </div>
              <span className="font-heading text-xl font-bold tracking-tight text-white">Future<span className="gradient-text">Gen</span></span>
            </div>
            <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
              Empowering the next generation with cutting-edge digital assets, 
              AI tools, and premium learning materials. Join the revolution today.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Shop</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><button onClick={() => onNavigate(Page.HOME)} className="hover:text-blue-400 transition-colors">All Products</button></li>
              <li><button className="hover:text-blue-400 transition-colors">Templates</button></li>
              <li><button className="hover:text-blue-400 transition-colors">Courses</button></li>
              <li><button className="hover:text-blue-400 transition-colors">AI Tools</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Support</h4>
            <ul className="space-y-4 text-sm text-gray-500">
              <li><button className="hover:text-blue-400 transition-colors">Help Center</button></li>
              <li><button className="hover:text-blue-400 transition-colors">Refund Policy</button></li>
              <li><button className="hover:text-blue-400 transition-colors">Contact Us</button></li>
              <li><button className="hover:text-blue-400 transition-colors">Affiliate</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Newsletter</h4>
            <div className="relative">
              <input type="email" placeholder="Email" className="w-full bg-gray-900 border border-white/10 rounded-full px-4 py-2 text-xs text-white" />
              <button className="absolute right-1 top-1 bottom-1 px-3 bg-blue-600 text-white rounded-full text-[10px] font-bold">JOIN</button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-600">© 2024 FutureGen AI. All rights reserved.</p>
          <div className="flex space-x-6">
            <button className="text-gray-600 hover:text-white transition-colors"><span className="sr-only">Twitter</span>𝕏</button>
            <button className="text-gray-600 hover:text-white transition-colors"><span className="sr-only">LinkedIn</span>in</button>
            <button className="text-gray-600 hover:text-white transition-colors"><span className="sr-only">GitHub</span>gh</button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
