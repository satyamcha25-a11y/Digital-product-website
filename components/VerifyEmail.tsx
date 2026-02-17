
import React, { useEffect, useState } from 'react';
import { generateVerificationEmail } from '../services/geminiService';

interface VerifyEmailProps {
  userName: string;
  email: string;
  onVerify: () => void;
  onResend: () => void;
}

const VerifyEmail: React.FC<VerifyEmailProps> = ({ userName, email, onVerify, onResend }) => {
  const [emailContent, setEmailContent] = useState<string>('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [inboxState, setInboxState] = useState<'delivering' | 'ready' | 'open'>('delivering');

  useEffect(() => {
    const timer = setTimeout(() => {
      setInboxState('ready');
    }, 2000);

    const fetchEmail = async () => {
      const content = await generateVerificationEmail(userName);
      setEmailContent(content);
    };
    fetchEmail();

    return () => clearTimeout(timer);
  }, [userName]);

  const handleVerifyClick = () => {
    setIsSimulating(true);
    setTimeout(() => {
      onVerify();
    }, 1800);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 relative py-12">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[160px] -z-10"></div>
      
      <div className="w-full max-w-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-heading font-extrabold text-white mb-3">Activate Your Identity</h1>
          <p className="text-gray-400">
            We've sent a secure handshake to <span className="text-blue-400 font-bold">{email}</span>
          </p>
        </div>

        {inboxState === 'delivering' && (
          <div className="glass-card rounded-3xl p-12 text-center animate-pulse border-blue-500/20">
            <div className="flex justify-center mb-6">
              <div className="w-12 h-1 bg-gray-800 rounded-full overflow-hidden">
                <div className="w-1/2 h-full gradient-bg animate-[loading_1.5s_infinite]"></div>
              </div>
            </div>
            <p className="text-blue-400 font-bold uppercase tracking-[0.2em] text-xs">Transmitting Credentials...</p>
          </div>
        )}

        {inboxState === 'ready' && (
          <div 
            onClick={() => setInboxState('open')}
            className="glass-card rounded-3xl p-6 border-blue-500/30 cursor-pointer hover:border-blue-500 transition-all group animate-in slide-in-from-bottom-4 duration-500"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="relative">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center border border-blue-500/20">
                    <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                  </span>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">FutureGen Security</p>
                  <p className="text-blue-400 font-medium text-xs">Handshake: Activate Your Digital Vault</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-gray-500 uppercase">Just Now</span>
            </div>
          </div>
        )}

        {inboxState === 'open' && (
          <div className="glass-card rounded-3xl overflow-hidden shadow-2xl border-white/5 animate-in zoom-in-95 duration-300">
            <div className="bg-gray-900/50 p-6 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center font-bold text-white text-xs">F</div>
                <p className="text-xs font-bold text-gray-300">support@futuregen.ai</p>
              </div>
              <div className="flex space-x-2">
                <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
              </div>
            </div>

            <div className="p-8 sm:p-12">
              <div className="mb-10 text-center">
                <h2 className="text-2xl font-bold text-white mb-6">Welcome to the Nexus, {userName}!</h2>
                <div className="max-w-md mx-auto">
                  <p className="text-gray-400 text-sm leading-relaxed mb-10">
                    {emailContent || 'Initializing secure message...'}
                  </p>
                </div>
                
                <button 
                  onClick={handleVerifyClick}
                  disabled={isSimulating}
                  className={`group relative inline-flex items-center justify-center px-10 py-5 font-bold text-white transition-all duration-200 bg-blue-600 font-pj rounded-2xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900 ${isSimulating ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}
                >
                  {isSimulating ? (
                    <div className="flex items-center">
                      <svg className="animate-spin h-5 w-5 mr-3 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Synchronizing...
                    </div>
                  ) : (
                    <>
                      Verify My Identity
                      <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-8 border-t border-white/5 text-center">
                <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-4">Secure Transmission Layer 4.0</p>
                <div className="flex justify-center space-x-6 opacity-30">
                  <span className="text-[9px] font-mono text-blue-400">RSA-4096</span>
                  <span className="text-[9px] font-mono text-blue-400">AES-256-GCM</span>
                  <span className="text-[9px] font-mono text-blue-400">P2P-ENCRYPT</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-12 text-center space-y-4">
          <p className="text-sm text-gray-500">
            Didn't receive the handshake? 
            <button 
              onClick={onResend} 
              className="ml-2 font-bold text-blue-400 hover:text-blue-300 transition-colors"
            >
              Request New Link
            </button>
          </p>
          <p className="text-[10px] text-gray-600 max-w-sm mx-auto">
            Note: This is a secure simulation for the FutureGen ecosystem. Clicking "Verify My Identity" completes the mock registration funnel.
          </p>
        </div>
      </div>
      
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default VerifyEmail;
