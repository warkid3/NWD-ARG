import React from 'react';
import { ShieldAlert, Zap, Radio, Database, AlertTriangle } from 'lucide-react';

const SystemStatus = ({ label, status }: { label: string; status: 'OK' | 'WARN' | 'CRIT' | 'UNKNOWN' }) => {
  const colors = {
    OK: 'text-porus-success',
    WARN: 'text-porus-accent',
    CRIT: 'text-porus-alert',
    UNKNOWN: 'text-porus-dim'
  };
  
  return (
    <div className="flex items-center justify-between border-b border-porus-border py-3">
      <span className="text-sm font-bold tracking-wider">{label}</span>
      <span className={`text-xs font-mono ${colors[status]}`}>[{status}]</span>
    </div>
  );
};

export const OverviewModule = () => {
  return (
    <div className="grid grid-cols-2 gap-8">
      {/* Col 1: Project Info */}
      <div className="space-y-6">
        <div className="bg-porus-panel border border-porus-border p-6 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
            <ShieldAlert size={64} />
          </div>
          <h3 className="text-porus-accent text-sm font-bold mb-4 uppercase tracking-widest">Project Summary</h3>
          <div className="space-y-4 text-sm text-porus-primary">
            <div className="grid grid-cols-3 gap-2">
              <span className="text-porus-dim">DESIGNATION</span>
              <span className="col-span-2 text-white">PORUS</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <span className="text-porus-dim">FACILITY</span>
              <span className="col-span-2">CSMMRS DEEP SPACE RELAY</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <span className="text-porus-dim">STATUS</span>
              <span className="col-span-2 text-porus-alert animate-pulse">NON-RESPONSIVE</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <span className="text-porus-dim">OBJECTIVE</span>
              <div className="col-span-2 bg-black text-black select-text hover:text-white transition-colors cursor-help">
                INTERCEPTION OF GRAVITATIONAL ANOMALY. RECOVERY OF OMEGA ASSET.
              </div>
            </div>
          </div>
        </div>

        <div className="bg-porus-panel border border-porus-border p-6">
          <h3 className="text-porus-accent text-sm font-bold mb-4 uppercase tracking-widest">Risk Assessment</h3>
          <div className="flex gap-4 mb-4">
             <div className="flex-1 bg-porus-dim/20 p-2 text-center border border-porus-border">
               <div className="text-[10px] text-porus-dim">STRATEGIC</div>
               <div className="text-lg font-bold text-porus-accent">CLASS A</div>
             </div>
             <div className="flex-1 bg-porus-dim/20 p-2 text-center border border-porus-border">
               <div className="text-[10px] text-porus-dim">ETHICAL</div>
               <div className="text-lg font-bold text-porus-alert">REVIEW</div>
             </div>
             <div className="flex-1 bg-porus-dim/20 p-2 text-center border border-porus-border">
               <div className="text-[10px] text-porus-dim">EXISTENTIAL</div>
               <div className="text-lg font-bold text-porus-alert">HIGH</div>
             </div>
          </div>
          <p className="text-xs leading-relaxed opacity-70">
            Mission parameters have exceeded initial safety thresholds. 
            Automated fail-safes have been engaged but not confirmed. 
            Personnel advising extreme caution regarding biological assets.
          </p>
        </div>
      </div>

      {/* Col 2: System Grid */}
      <div className="space-y-6">
        <div className="bg-porus-panel border border-porus-border p-6">
           <h3 className="text-porus-accent text-sm font-bold mb-4 uppercase tracking-widest flex items-center gap-2">
             <Database size={14}/> Facility Systems
           </h3>
           <div className="grid grid-cols-1 gap-2">
             <SystemStatus label="MAIN POWER GRID" status="UNKNOWN" />
             <SystemStatus label="LIFE SUPPORT (PRI)" status="WARN" />
             <SystemStatus label="LIFE SUPPORT (SEC)" status="UNKNOWN" />
             <SystemStatus label="LONG-RANGE COMMS" status="CRIT" />
             <SystemStatus label="CONTAINMENT FIELDS" status="OK" />
             <SystemStatus label="AI OVERSEER" status="UNKNOWN" />
           </div>
        </div>

        <div className="border border-porus-alert/30 bg-porus-alert/5 p-4 flex items-start gap-4">
          <AlertTriangle className="text-porus-alert shrink-0" />
          <div className="text-xs">
            <strong className="text-porus-alert block mb-1">CRITICAL NOTICE</strong>
            Last transmission received 48 hours ago. <br/>
            Signature matches Vessel ID <span className="text-white">VYOM</span>.
          </div>
        </div>
      </div>
    </div>
  );
};
