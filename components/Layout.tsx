import React from 'react';
import { Activity, Archive, Radio, Skull, Target, Terminal, Lock } from 'lucide-react';
import { ModuleType } from '../types';
import { GlitchText } from './GlitchText';

interface LayoutProps {
  activeModule: ModuleType;
  onNavigate: (module: ModuleType) => void;
  children: React.ReactNode;
  contextPanel: React.ReactNode;
}

const NAV_ITEMS = [
  { id: ModuleType.OVERVIEW, icon: Terminal, label: 'MISSION OVERVIEW' },
  { id: ModuleType.VESSEL, icon: Target, label: 'VESSEL TRACKING' },
  { id: ModuleType.COMMS, icon: Radio, label: 'COMMUNICATION LOGS' },
  { id: ModuleType.MEDICAL, icon: Activity, label: 'MEDICAL & BIO' },
  { id: ModuleType.ARCHIVES, icon: Archive, label: 'ARCHIVAL RECORDS' },
  { id: ModuleType.ANOMALY, icon: Skull, label: 'ANOMALY WATCH' },
  { id: ModuleType.ACCESS, icon: Lock, label: 'SYSTEM ACCESS' },
];

export const Layout: React.FC<LayoutProps> = ({ activeModule, onNavigate, children, contextPanel }) => {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const t = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const hasContext = !!contextPanel;
  // If no context panel, collapse the right column (0px)
  const gridLayoutClass = hasContext 
    ? "grid-cols-[280px_1fr_350px]" 
    : "grid-cols-[280px_1fr_0px]";
  
  // Modules that take over the full content area (no padding, no default header)
  const isFullScreenModule = activeModule === ModuleType.VESSEL || activeModule === ModuleType.COMMS;

  const missionClock = time.toLocaleTimeString('en-US', { hour12: false });

  return (
    <div className="flex h-screen w-screen bg-porus-bg text-porus-primary font-mono select-none overflow-hidden crt">
      {/* Scanline Effect */}
      <div className="scanline"></div>

      {/* Grid Layout */}
      <div className={`grid ${gridLayoutClass} grid-rows-[60px_1fr_40px] w-full h-full gap-[1px] bg-porus-border transition-all duration-500 ease-in-out`}>
        
        {/* 1. Header (Spans all cols) */}
        <header className="col-span-3 bg-porus-panel flex items-center justify-between px-6 border-b border-porus-border z-10 relative">
          <div className="flex items-center gap-4">
            <div className="w-3 h-3 bg-porus-accent animate-pulse rounded-full shadow-[0_0_10px_#06b6d4]"></div>
            <h1 className="text-xl font-display tracking-widest text-porus-accent">
              ISRO-NWD :: <span className="text-white opacity-80">PORUS</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-8 text-xs tracking-wider opacity-70">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-porus-dim">MISSION TIME</span>
              <span className="font-bold">MC-T+1492.4</span>
            </div>
            <div className="flex flex-col items-end w-32">
              <span className="text-[10px] text-porus-dim">STATION CLOCK</span>
              <span>CYCLE 73 :: {missionClock}</span>
            </div>
            <div className="px-3 py-1 border border-porus-alert text-porus-alert bg-porus-alert/10">
              CLEARANCE: LVL 4
            </div>
          </div>
        </header>

        {/* 2. Left Navigation */}
        <nav className="row-span-1 col-span-1 bg-porus-panel flex flex-col pt-4 border-r border-porus-border relative z-10">
           <div className="px-4 mb-6">
             <div className="text-[10px] text-porus-dim mb-2">OPERATIONAL MODULES</div>
             <div className="h-[1px] w-full bg-gradient-to-r from-porus-dim to-transparent mb-2"></div>
           </div>
           
           <div className="flex flex-col gap-1 px-2">
             {NAV_ITEMS.map((item) => {
               const isActive = activeModule === item.id;
               const Icon = item.icon;
               return (
                 <button
                   key={item.id}
                   onClick={() => onNavigate(item.id)}
                   className={`
                     group flex items-center gap-3 px-4 py-3 text-xs tracking-wide transition-all duration-75 relative
                     ${isActive 
                       ? 'text-porus-bg bg-porus-accent font-bold' 
                       : 'text-porus-primary hover:text-white hover:bg-porus-dim/20'}
                   `}
                 >
                   {isActive && (
                     <div className="absolute left-0 top-0 bottom-0 w-1 bg-white" />
                   )}
                   <Icon size={16} className={isActive ? 'text-porus-bg' : 'text-porus-dim group-hover:text-white'} />
                   <GlitchText text={item.label} />
                 </button>
               )
             })}
           </div>

           <div className="mt-auto p-4 opacity-50 text-[10px]">
             <div className="border border-porus-dim p-2 text-center">
               SECURE TERMINAL<br/>
               ID: #99-AX-02
             </div>
           </div>
        </nav>

        {/* 3. Primary Data Pane */}
        <main className="bg-porus-bg relative overflow-hidden flex flex-col col-span-1">
          <div className="absolute top-0 left-0 p-2 opacity-20 text-[200px] font-display text-porus-dim pointer-events-none leading-none -ml-10 -mt-10">
            {activeModule.split(' ')[0]}
          </div>
          
          <div className={`relative z-10 h-full ${isFullScreenModule ? 'overflow-hidden p-0' : 'overflow-y-auto p-8 custom-scrollbar'}`}>
            {!isFullScreenModule && (
              <div className="mb-8 border-l-2 border-porus-accent pl-4">
                 <h2 className="text-2xl font-display text-white mb-1">{activeModule}</h2>
                 <div className="text-xs text-porus-accent opacity-60">SYSTEM READY :: LOGGING ACTIVE</div>
              </div>
            )}
            {children}
          </div>
        </main>

        {/* 4. Secondary Context Pane (Conditional) */}
        {hasContext && (
          <aside className="bg-porus-panel border-l border-porus-border p-6 flex flex-col relative z-10 overflow-hidden">
             <div className="text-xs font-bold text-porus-dim mb-4 flex items-center justify-between">
               <span>CONTEXT_WINDOW</span>
               <div className="flex gap-1">
                 <div className="w-1 h-1 bg-porus-dim rounded-full"></div>
                 <div className="w-1 h-1 bg-porus-dim rounded-full"></div>
                 <div className="w-1 h-1 bg-porus-dim rounded-full"></div>
               </div>
             </div>
             <div className="flex-1 overflow-y-auto custom-scrollbar border border-porus-border/30 bg-black/20 p-4">
               {contextPanel}
             </div>
          </aside>
        )}
        
        {/* If no context panel, render an empty div to maintain grid structure (though width is 0) or let grid handle it */}
        {!hasContext && <div className="hidden"></div>}

        {/* 5. Footer */}
        <footer className="col-span-3 bg-porus-panel border-t border-porus-border flex items-center justify-between px-6 text-[10px] text-porus-dim z-10">
          <div className="flex gap-8">
            <span>LINK_STATUS: <span className="text-porus-success animate-pulse">STABLE (98%)</span></span>
            <span>ENCRYPTION: AES-4096-GCM</span>
          </div>
          <div className="flex items-center gap-2">
             <span className="w-2 h-2 bg-porus-alert rounded-full animate-ping opacity-20"></span>
             <span>WARNING: DEEP SPACE NETWORK LATENCY DETECTED</span>
          </div>
        </footer>

      </div>
    </div>
  );
};