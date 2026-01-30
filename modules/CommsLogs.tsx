import React, { useEffect, useRef } from 'react';
import { Mail, MessageSquare, AlertCircle, Search, Filter, Reply, Archive, Trash2, MoreHorizontal, Paperclip } from 'lucide-react';
import { COMMS_LOGS } from '../constants';
import { LogEntry } from '../types';
import { GlitchText } from '../components/GlitchText';

interface CommsLogsProps {
  onSelectLog: (log: LogEntry) => void;
  selectedLogId?: string;
}

export const CommsLogsModule: React.FC<CommsLogsProps> = ({ onSelectLog, selectedLogId }) => {
  const selectedLog = COMMS_LOGS.find(l => l.id === selectedLogId);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
      // Auto-select first if none selected
      if (!selectedLogId && COMMS_LOGS.length > 0) {
          onSelectLog(COMMS_LOGS[0]);
      }
  }, [selectedLogId, onSelectLog]);

  return (
    <div className="h-full w-full flex overflow-hidden bg-porus-panel/20">
      
      {/* === LEFT PANE: LIST (Fixed Width) === */}
      <div className="w-[420px] flex flex-col border-r border-porus-border bg-porus-panel/80 backdrop-blur-sm z-10">
         
         {/* List Header */}
         <div className="p-4 border-b border-porus-border space-y-4">
             <div className="flex items-center justify-between">
                 <div className="flex items-center gap-2">
                     <div className="w-2 h-2 bg-porus-accent rounded-full animate-pulse"></div>
                     <h2 className="text-sm font-bold tracking-widest text-white">COMMUNICATION LOGS</h2>
                 </div>
                 <div className="text-[10px] text-porus-dim font-mono">NET_ID: 99.4</div>
             </div>
             
             {/* Search Fake Input */}
             <div className="relative">
                 <input 
                    type="text" 
                    placeholder="SEARCH ENCRYPTED LOGS..." 
                    className="w-full bg-black/40 border border-porus-border/50 text-xs p-2 pl-8 text-porus-primary focus:outline-none focus:border-porus-accent/50 placeholder-porus-dim/50"
                 />
                 <Search size={12} className="absolute left-2.5 top-2.5 text-porus-dim" />
             </div>

             {/* Filter Tabs */}
             <div className="flex gap-1 text-[10px] font-bold">
                 <button className="flex-1 py-1.5 bg-porus-accent/10 text-porus-accent border border-porus-accent/20">INBOX (3)</button>
                 <button className="flex-1 py-1.5 hover:bg-porus-dim/10 text-porus-dim border border-transparent hover:border-porus-dim/20 transition-colors">FLAGGED</button>
                 <button className="flex-1 py-1.5 hover:bg-porus-dim/10 text-porus-dim border border-transparent hover:border-porus-dim/20 transition-colors">SENT</button>
             </div>
         </div>

         {/* Scrollable List Items */}
         <div className="flex-1 overflow-y-auto custom-scrollbar">
            {COMMS_LOGS.map((log) => {
                const isSelected = selectedLogId === log.id;
                return (
                    <div
                    key={log.id}
                    onClick={() => onSelectLog(log)}
                    className={`
                        group p-4 border-b border-porus-border/50 cursor-pointer transition-all relative overflow-hidden
                        ${isSelected ? 'bg-porus-accent/5' : 'hover:bg-porus-dim/5'}
                    `}
                    >
                    {isSelected && <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-porus-accent"></div>}
                    
                    <div className="flex justify-between items-start mb-1">
                        <div className="flex items-center gap-2">
                             {log.status === 'corrupted' ? (
                                <AlertCircle size={12} className="text-porus-alert" />
                             ) : log.sender === 'SYSTEM [AUTO]' ? (
                                <div className="w-3 h-3 bg-porus-dim rounded-sm flex items-center justify-center">
                                    <span className="text-[8px] font-bold text-black">S</span>
                                </div>
                             ) : (
                                <div className="w-3 h-3 bg-porus-primary/20 rounded-full"></div>
                             )}
                             <span className={`text-xs font-bold truncate max-w-[150px] ${isSelected ? 'text-white' : 'text-porus-primary'}`}>
                                {log.sender}
                             </span>
                        </div>
                        <span className="text-[10px] text-porus-dim font-mono">{log.timestamp.split(' ')[0]}</span>
                    </div>

                    <div className={`text-xs mb-1 truncate ${log.status === 'unread' ? 'text-white font-bold' : 'text-porus-dim'}`}>
                        {log.subject}
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                        <span className="text-[9px] border border-porus-dim/30 px-1 rounded text-porus-dim">{log.clearance}</span>
                        {log.status === 'unread' && <span className="w-1.5 h-1.5 bg-porus-accent rounded-full"></span>}
                        {log.thread.length > 0 && (
                            <div className="flex items-center gap-1 text-[9px] text-porus-dim ml-auto">
                                <MessageSquare size={10} /> {log.thread.length}
                            </div>
                        )}
                    </div>
                    </div>
                );
            })}
            
            {/* Filler content to make list look populated */}
            {Array.from({length: 10}).map((_, i) => (
                <div key={`fill-${i}`} className="p-4 border-b border-porus-border/30 opacity-30 grayscale pointer-events-none">
                    <div className="h-3 w-24 bg-porus-dim/20 mb-2 rounded"></div>
                    <div className="h-2 w-full bg-porus-dim/10 rounded"></div>
                </div>
            ))}
         </div>
      </div>

      {/* === RIGHT PANE: READING VIEW (Fluid) === */}
      <div className="flex-1 flex flex-col bg-[#05080c] relative">
          
          {/* Subtle Background Radial */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(6,182,212,0.05),transparent_40%)] pointer-events-none"></div>

          {selectedLog ? (
              <>
                {/* Message Header */}
                <div className="p-6 border-b border-porus-border/60 z-10 bg-[#05080c]/95 backdrop-blur-md">
                    <div className="flex items-start justify-between mb-4">
                        <h1 className="text-xl text-white font-display tracking-wide leading-snug max-w-2xl">
                            <GlitchText text={selectedLog.subject} />
                        </h1>
                        <div className="flex items-center gap-1">
                            <button className="p-2 hover:bg-porus-dim/20 rounded text-porus-dim hover:text-white transition-colors"><Reply size={16} /></button>
                            <button className="p-2 hover:bg-porus-dim/20 rounded text-porus-dim hover:text-white transition-colors"><Archive size={16} /></button>
                            <button className="p-2 hover:bg-porus-dim/20 rounded text-porus-dim hover:text-porus-alert transition-colors"><Trash2 size={16} /></button>
                            <div className="w-[1px] h-4 bg-porus-border mx-1"></div>
                            <button className="p-2 hover:bg-porus-dim/20 rounded text-porus-dim hover:text-white transition-colors"><MoreHorizontal size={16} /></button>
                        </div>
                    </div>

                    <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-4">
                            <div className="flex flex-col">
                                <span className="text-porus-dim text-[10px]">FROM</span>
                                <span className="text-porus-accent font-bold">{selectedLog.sender}</span>
                            </div>
                            <div className="flex flex-col">
                                <span className="text-porus-dim text-[10px]">TO</span>
                                <span className="text-porus-primary">MISSION CONTROL [MAIN]</span>
                            </div>
                        </div>
                        <div className="flex flex-col items-end">
                             <span className="text-porus-dim text-[10px]">TIMESTAMP</span>
                             <span className="text-porus-primary font-mono">{selectedLog.timestamp}</span>
                        </div>
                    </div>
                </div>

                {/* Message Body */}
                <div className="flex-1 overflow-y-auto custom-scrollbar p-8 space-y-8" ref={scrollRef}>
                    
                    {/* Main Content */}
                    <div className="font-mono text-sm leading-relaxed text-porus-primary whitespace-pre-wrap max-w-4xl">
                        {selectedLog.body}
                    </div>

                    {/* Thread History */}
                    {selectedLog.thread && selectedLog.thread.length > 0 && (
                        <div className="mt-12 pt-8 border-t border-porus-border border-dashed relative">
                            <div className="absolute -top-3 left-0 bg-[#05080c] pr-2 text-[10px] text-porus-dim uppercase tracking-widest flex items-center gap-2">
                                <MessageSquare size={10} /> Thread History
                            </div>
                            
                            <div className="space-y-6 pl-4 border-l-2 border-porus-border/30 ml-2">
                                {selectedLog.thread.map((reply, idx) => (
                                    <div key={reply.id} className="relative">
                                        {/* Connector Line */}
                                        <div className="absolute -left-[1.6rem] top-3 w-4 h-[2px] bg-porus-border/30"></div>
                                        
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="text-xs font-bold text-porus-accent">{reply.sender}</div>
                                            <div className="text-[10px] text-porus-dim">{reply.timestamp}</div>
                                        </div>
                                        <div className="text-xs text-porus-primary/80 bg-porus-panel/30 p-3 rounded border border-porus-border/30 whitespace-pre-wrap">
                                            {reply.body}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Footer decoration */}
                    <div className="pt-12 pb-4 flex items-center justify-center opacity-30">
                        <div className="h-[1px] w-24 bg-porus-dim"></div>
                        <div className="mx-4 text-[10px] text-porus-dim">END OF TRANSMISSION</div>
                        <div className="h-[1px] w-24 bg-porus-dim"></div>
                    </div>
                </div>
              </>
          ) : (
              <div className="flex-1 flex flex-col items-center justify-center opacity-30">
                  <Mail size={48} className="text-porus-dim mb-4" />
                  <div className="text-sm">SELECT A TRANSMISSION TO DECRYPT</div>
              </div>
          )}
      </div>

    </div>
  );
};
