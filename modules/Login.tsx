import React, { useState } from 'react';
import { GlitchText } from '../components/GlitchText';
import { Lock, ShieldAlert, ChevronRight, Terminal, AlertTriangle } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export const LoginModule: React.FC<LoginProps> = ({ onLogin }) => {
  const [id, setId] = useState('');
  const [pwd, setPwd] = useState('');
  const [status, setStatus] = useState<'IDLE' | 'CHECKING' | 'DENIED' | 'GRANTED'>('IDLE');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !pwd) return;
    
    setStatus('CHECKING');

    // Simulated network authentication delay
    setTimeout(() => {
      // Credentials matching Officer R. Nair's lore
      if (id.trim().toUpperCase() === 'R.NAIR' && pwd.trim().toUpperCase() === 'RAKTHRATNA') {
        setStatus('GRANTED');
        setTimeout(onLogin, 1500);
      } else {
        setStatus('DENIED');
        setTimeout(() => {
          setStatus('IDLE');
          setPwd(''); // Clear password on failure
        }, 2000);
      }
    }, 1200);
  };

  return (
    <div className="fixed inset-0 bg-[#020406] flex items-center justify-center z-50 p-6 font-mono text-porus-primary selection:bg-porus-accent selection:text-black crt overflow-hidden">
        {/* Background Atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#06b6d4_0%,transparent_60%)] opacity-[0.03] pointer-events-none"></div>
        <div className="scanline"></div>

        {/* Login Container */}
        <div className="w-full max-w-md relative">
            {/* Holographic Border Effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-b from-porus-accent/30 to-transparent opacity-20 blur-sm rounded-lg"></div>
            
            <div className="relative bg-[#0a0f14] border border-porus-border p-8 shadow-2xl backdrop-blur-xl">
                {/* Header */}
                <div className="flex flex-col items-center mb-8 space-y-4">
                    <div className="p-4 bg-porus-accent/5 rounded-full border border-porus-accent/20 animate-pulse-fast">
                        <ShieldAlert size={48} className="text-porus-accent" />
                    </div>
                    <div className="text-center">
                        <h1 className="text-2xl font-display tracking-[0.2em] text-white glow-text">ISRO-NWD</h1>
                        <div className="text-[10px] text-porus-dim font-bold tracking-widest mt-1">
                            PROJECT <span className="text-porus-primary">PORUS</span> // MISSION CONTROL
                        </div>
                    </div>
                </div>

                {/* Status Message Display */}
                <div className="h-8 mb-6 flex items-center justify-center">
                    {status === 'IDLE' && <div className="text-[10px] text-porus-dim tracking-widest">AUTHENTICATION REQUIRED</div>}
                    {status === 'CHECKING' && <div className="text-xs text-porus-accent animate-pulse">ESTABLISHING SECURE HANDSHAKE...</div>}
                    {status === 'DENIED' && (
                        <div className="flex items-center gap-2 text-xs text-porus-alert font-bold">
                            <AlertTriangle size={12} /> INVALID CREDENTIALS
                        </div>
                    )}
                    {status === 'GRANTED' && (
                        <div className="text-xs text-porus-success font-bold tracking-widest animate-pulse">
                            IDENTITY CONFIRMED. WELCOME, OFFICER.
                        </div>
                    )}
                </div>

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-5">
                    <div className="space-y-1 group">
                        <label className="text-[9px] uppercase tracking-wider text-porus-dim font-bold group-focus-within:text-porus-accent transition-colors">Officer ID</label>
                        <div className="relative">
                            <Terminal size={14} className="absolute left-3 top-3 text-porus-dim group-focus-within:text-porus-accent transition-colors" />
                            <input 
                                type="text" 
                                value={id}
                                onChange={(e) => setId(e.target.value)}
                                disabled={status !== 'IDLE'}
                                className="w-full bg-black/40 border border-porus-border p-2.5 pl-9 text-sm text-white focus:outline-none focus:border-porus-accent focus:ring-1 focus:ring-porus-accent/50 transition-all font-mono uppercase placeholder-porus-dim/30 disabled:opacity-50"
                                placeholder="ENTER ID"
                                autoFocus
                            />
                        </div>
                    </div>

                    <div className="space-y-1 group">
                        <label className="text-[9px] uppercase tracking-wider text-porus-dim font-bold group-focus-within:text-porus-accent transition-colors">Passcode</label>
                        <div className="relative">
                            <Lock size={14} className="absolute left-3 top-3 text-porus-dim group-focus-within:text-porus-accent transition-colors" />
                            <input 
                                type="password" 
                                value={pwd}
                                onChange={(e) => setPwd(e.target.value)}
                                disabled={status !== 'IDLE'}
                                className="w-full bg-black/40 border border-porus-border p-2.5 pl-9 text-sm text-white focus:outline-none focus:border-porus-accent focus:ring-1 focus:ring-porus-accent/50 transition-all font-mono placeholder-porus-dim/30 disabled:opacity-50"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button 
                        type="submit" 
                        disabled={status !== 'IDLE'}
                        className={`
                            w-full py-3 mt-4 text-xs font-bold tracking-[0.15em] uppercase border transition-all duration-200
                            ${status === 'IDLE' 
                                ? 'bg-porus-accent/10 border-porus-accent/30 text-porus-accent hover:bg-porus-accent hover:text-[#0a0f14] hover:shadow-[0_0_15px_rgba(6,182,212,0.4)]' 
                                : 'opacity-80 cursor-not-allowed'}
                            ${status === 'DENIED' ? 'bg-porus-alert/10 border-porus-alert text-porus-alert' : ''}
                            ${status === 'GRANTED' ? 'bg-porus-success/10 border-porus-success text-porus-success' : ''}
                        `}
                    >
                        {status === 'IDLE' ? (
                            <span className="flex items-center justify-center gap-2">Initialize Link <ChevronRight size={14}/></span>
                        ) : (
                            <GlitchText text={status === 'CHECKING' ? 'DECRYPTING...' : status === 'GRANTED' ? 'ACCESS GRANTED' : 'LOCKED'} />
                        )}
                    </button>
                </form>

                {/* Footer */}
                <div className="mt-8 pt-6 border-t border-porus-border/30 flex flex-col items-center gap-4">
                    <p className="text-[8px] text-center text-porus-dim max-w-[280px] leading-relaxed">
                        WARNING: SYSTEM IS MONITORED. UNAUTHORIZED ACCESS ATTEMPTS WILL RESULT IN IMMEDIATE TERMINATION OF EMPLOYMENT AND/OR LIFE SUPPORT.
                    </p>
                </div>
            </div>
        </div>
    </div>
  );
};