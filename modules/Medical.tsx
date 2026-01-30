import React, { useEffect, useState } from 'react';
import { Heart, Activity, User, Dna, Brain, Zap, ScanLine, Thermometer, AlertCircle } from 'lucide-react';
import { PATIENTS } from '../constants';
import { PatientRecord } from '../types';

interface MedicalProps {
    onSelectPatient: (p: PatientRecord) => void;
}

const DetailedHumanSVG = () => (
    <div className="relative h-[400px] w-full flex items-center justify-center">
        {/* Holographic Scan Effect Container */}
        <div className="relative h-full w-auto aspect-square">
            <svg 
                version="1.1" 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 206.326 206.326"
                className="h-full w-full drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]"
            >
                <defs>
                    <linearGradient id="bodyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.1" />
                        <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.1" />
                    </linearGradient>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                        <feMerge>
                            <feMergeNode in="coloredBlur"/>
                            <feMergeNode in="SourceGraphic"/>
                        </feMerge>
                    </filter>
                </defs>
                <g>
                    <path 
                        fill="url(#bodyGradient)" 
                        stroke="#06b6d4" 
                        strokeWidth="1.5"
                        filter="url(#glow)"
                        d="M104.265,117.959c-0.304,3.58,2.126,22.529,3.38,29.959c0.597,3.52,2.234,9.255,1.645,12.3
                        c-0.841,4.244-1.084,9.736-0.621,12.934c0.292,1.942,1.211,10.899-0.104,14.175c-0.688,1.718-1.949,10.522-1.949,10.522
                        c-3.285,8.294-1.431,7.886-1.431,7.886c1.017,1.248,2.759,0.098,2.759,0.098c1.327,0.846,2.246-0.201,2.246-0.201
                        c1.139,0.943,2.467-0.116,2.467-0.116c1.431,0.743,2.758-0.627,2.758-0.627c0.822,0.414,1.023-0.109,1.023-0.109
                        c2.466-0.158-1.376-8.05-1.376-8.05c-0.92-7.088,0.913-11.033,0.913-11.033c6.004-17.805,6.309-22.53,3.909-29.24
                        c-0.676-1.937-0.847-2.704-0.536-3.545c0.719-1.941,0.195-9.748,1.072-12.848c1.692-5.979,3.361-21.142,4.231-28.217
                        c1.169-9.53-4.141-22.308-4.141-22.308c-1.163-5.2,0.542-23.727,0.542-23.727c2.381,3.705,2.29,10.245,2.29,10.245
                        c-0.378,6.859,5.541,17.342,5.541,17.342c2.844,4.332,3.921,8.442,3.921,8.747c0,1.248-0.273,4.269-0.273,4.269l0.109,2.631
                        c0.049,0.67,0.426,2.977,0.365,4.092c-0.444,6.862,0.646,5.571,0.646,5.571c0.92,0,1.931-5.522,1.931-5.522
                        c0,1.424-0.348,5.687,0.42,7.295c0.919,1.918,1.595-0.329,1.607-0.78c0.243-8.737,0.768-6.448,0.768-6.448
                        c0.511,7.088,1.139,8.689,2.265,8.135c0.853-0.407,0.073-8.506,0.073-8.506c1.461,4.811,2.569,5.577,2.569,5.577
                        c2.411,1.693,0.92-2.983,0.585-3.909c-1.784-4.92-1.839-6.625-1.839-6.625c2.229,4.421,3.909,4.257,3.909,4.257
                        c2.174-0.694-1.9-6.954-4.287-9.953c-1.218-1.528-2.789-3.574-3.245-4.789c-0.743-2.058-1.304-8.674-1.304-8.674
                        c-0.225-7.807-2.155-11.198-2.155-11.198c-3.3-5.282-3.921-15.135-3.921-15.135l-0.146-16.635
                        c-1.157-11.347-9.518-11.429-9.518-11.429c-8.451-1.258-9.627-3.988-9.627-3.988c-1.79-2.576-0.767-7.514-0.767-7.514
                        c1.485-1.208,2.058-4.415,2.058-4.415c2.466-1.891,2.345-4.658,1.206-4.628c-0.914,0.024-0.707-0.733-0.707-0.733
                        C115.068,0.636,104.01,0,104.01,0h-1.688c0,0-11.063,0.636-9.523,13.089c0,0,0.207,0.758-0.715,0.733
                        c-1.136-0.03-1.242,2.737,1.215,4.628c0,0,0.572,3.206,2.058,4.415c0,0,1.023,4.938-0.767,7.514c0,0-1.172,2.73-9.627,3.988
                        c0,0-8.375,0.082-9.514,11.429l-0.158,16.635c0,0-0.609,9.853-3.922,15.135c0,0-1.921,3.392-2.143,11.198
                        c0,0-0.563,6.616-1.303,8.674c-0.451,1.209-2.021,3.255-3.249,4.789c-2.408,2.993-6.455,9.24-4.29,9.953
                        c0,0,1.689,0.164,3.909-4.257c0,0-0.046,1.693-1.827,6.625c-0.35,0.914-1.839,5.59,0.573,3.909c0,0,1.117-0.767,2.569-5.577
                        c0,0-0.779,8.099,0.082,8.506c1.133,0.555,1.751-1.047,2.262-8.135c0,0,0.524-2.289,0.767,6.448
                        c0.012,0.451,0.673,2.698,1.596,0.78c0.779-1.608,0.429-5.864,0.429-7.295c0,0,0.999,5.522,1.933,5.522
                        c0,0,1.099,1.291,0.648-5.571c-0.073-1.121,0.32-3.422,0.369-4.092l0.106-2.631c0,0-0.274-3.014-0.274-4.269
                        c0-0.311,1.078-4.415,3.921-8.747c0,0,5.913-10.488,5.532-17.342c0,0-0.082-6.54,2.299-10.245c0,0,1.69,18.526,0.545,23.727
                        c0,0-5.319,12.778-4.146,22.308c0.864,7.094,2.53,22.237,4.226,28.217c0.886,3.094,0.362,10.899,1.072,12.848
                        c0.32,0.847,0.152,1.627-0.536,3.545c-2.387,6.71-2.083,11.436,3.921,29.24c0,0,1.848,3.945,0.914,11.033
                        c0,0-3.836,7.892-1.379,8.05c0,0,0.192,0.523,1.023,0.109c0,0,1.327,1.37,2.761,0.627c0,0,1.328,1.06,2.463,0.116
                        c0,0,0.91,1.047,2.237,0.201c0,0,1.742,1.175,2.777-0.098c0,0,1.839,0.408-1.435-7.886c0,0-1.254-8.793-1.945-10.522
                        c-1.318-3.275-0.387-12.251-0.106-14.175c0.453-3.216,0.21-8.695-0.618-12.934c-0.606-3.038,1.035-8.774,1.641-12.3
                        c1.245-7.423,3.685-26.373,3.38-29.959l1.008,0.354C103.809,118.312,104.265,117.959,104.265,117.959z"/>
                </g>
                
                {/* Status Indicators overlaid on body */}
                <circle cx="104" cy="20" r="3" className="fill-porus-alert animate-[pulse_2s_infinite]" /> {/* Brain */}
                <circle cx="104" cy="50" r="4" className="fill-porus-success animate-[pulse_1s_infinite]" /> {/* Heart */}
                
                {/* Horizontal Scanning Line */}
                <line x1="0" y1="0" x2="206" y2="0" stroke="#06b6d4" strokeWidth="2" strokeOpacity="0.8">
                    <animate attributeName="y1" from="0" to="206" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="y2" from="0" to="206" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0;1;0" dur="3s" repeatCount="indefinite" />
                </line>
            </svg>

            {/* Floating Labels */}
            <div className="absolute top-[8%] left-[60%] border-l border-porus-alert pl-2">
                 <div className="text-[10px] text-porus-alert font-bold">CEREBRAL CORTEX</div>
                 <div className="text-[8px] text-porus-dim">ACTIVITY: 14% (DELTA)</div>
            </div>
            <div className="absolute top-[22%] right-[65%] border-r border-porus-success pr-2 text-right">
                 <div className="text-[10px] text-porus-success font-bold">CARDIAC RHYTHM</div>
                 <div className="text-[8px] text-porus-dim">STABLE (CRYO)</div>
            </div>
        </div>
    </div>
);

const HospitalECG = () => {
    return (
        <div className="relative w-full h-32 bg-[#020502] border-2 border-[#1e293b] rounded-md overflow-hidden shadow-[inset_0_0_20px_rgba(0,0,0,0.8)]">
            {/* Fine Grid Background */}
            <div 
                className="absolute inset-0 opacity-20 pointer-events-none" 
                style={{ 
                    backgroundImage: `
                        linear-gradient(rgba(16, 185, 129, 0.2) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(16, 185, 129, 0.2) 1px, transparent 1px)
                    `,
                    backgroundSize: '20px 20px'
                }}
            ></div>
            
            {/* The Green Line */}
            <div className="absolute inset-0 flex items-center">
                 <svg className="w-full h-full" preserveAspectRatio="none">
                    <polyline 
                        points="
                            0,64 20,64 35,64 45,40 55,90 65,30 75,64 90,64 
                            100,64 120,64 135,64 145,40 155,90 165,30 175,64 190,64 
                            200,64 220,64 235,64 245,40 255,90 265,30 275,64 290,64
                            300,64 320,64 335,64 345,40 355,90 365,30 375,64 390,64
                            400,64 420,64 435,64 445,40 455,90 465,30 475,64 490,64
                        "
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="2"
                        className="drop-shadow-[0_0_6px_rgba(16,185,129,1)]"
                    >
                         <animateTransform 
                            attributeName="transform" 
                            type="translate" 
                            from="0 0" 
                            to="-100 0" 
                            dur="1s" 
                            repeatCount="indefinite" 
                        />
                    </polyline>
                 </svg>
            </div>

            {/* The Leading Dot (Beep cursor) */}
            <div className="absolute top-0 bottom-0 right-[20%] w-20 bg-gradient-to-r from-transparent to-[#020502] z-10"></div>
        </div>
    );
};

export const MedicalModule: React.FC<MedicalProps> = ({ onSelectPatient }) => {
  // We only have one patient now: Vandana
  const patient = PATIENTS[0];

  useEffect(() => {
      if (patient) {
          onSelectPatient(patient);
      }
  }, []);

  if (!patient) return <div>NO SUBJECT DATA</div>;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_350px] gap-6 h-full p-2">
      
      {/* LEFT COL: Detailed Human Scan */}
      <div className="bg-porus-panel border border-porus-border relative flex flex-col p-6 overflow-hidden">
        {/* Decorative Corner Markers */}
        <div className="absolute top-2 left-2 w-4 h-4 border-l-2 border-t-2 border-porus-accent"></div>
        <div className="absolute top-2 right-2 w-4 h-4 border-r-2 border-t-2 border-porus-accent"></div>
        <div className="absolute bottom-2 left-2 w-4 h-4 border-l-2 border-b-2 border-porus-accent"></div>
        <div className="absolute bottom-2 right-2 w-4 h-4 border-r-2 border-b-2 border-porus-accent"></div>

        <div className="flex justify-between items-start mb-4 relative z-10">
            <div>
                <h2 className="text-3xl font-display text-white tracking-[0.2em] mb-1">{patient.name}</h2>
                <div className="flex items-center gap-3">
                    <span className="bg-porus-accent/20 text-porus-accent px-2 py-0.5 text-[10px] font-bold">SUBJ-001</span>
                    <span className="text-xs text-porus-dim">CRYOGENIC STASIS</span>
                </div>
            </div>
            <div className="text-right">
                <div className="text-[10px] text-porus-dim">BIO-MONITOR</div>
                <div className="text-xl font-mono text-porus-success animate-pulse">ACTIVE</div>
            </div>
        </div>

        <div className="flex-1 flex items-center justify-center relative">
            <DetailedHumanSVG />
            
            {/* Background decorative rings */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                <div className="w-[400px] h-[400px] border border-porus-accent/30 rounded-full animate-[spin_20s_linear_infinite]"></div>
                <div className="w-[300px] h-[300px] border border-porus-accent/30 rounded-full border-dashed animate-[spin_15s_linear_infinite_reverse]"></div>
            </div>
        </div>

        <div className="grid grid-cols-4 gap-4 mt-6 border-t border-porus-border pt-4">
             <div className="text-center">
                 <div className="text-[9px] text-porus-dim mb-1">CORE TEMP</div>
                 <div className="text-xl font-display text-white">36.1°C</div>
             </div>
             <div className="text-center border-l border-porus-border">
                 <div className="text-[9px] text-porus-dim mb-1">BPM</div>
                 <div className="text-xl font-display text-porus-success">{patient.heartRate}</div>
             </div>
             <div className="text-center border-l border-porus-border">
                 <div className="text-[9px] text-porus-dim mb-1">O2 SAT</div>
                 <div className="text-xl font-display text-porus-accent">{patient.oxygen}%</div>
             </div>
             <div className="text-center border-l border-porus-border">
                 <div className="text-[9px] text-porus-dim mb-1">TOXINS</div>
                 <div className="text-xl font-display text-porus-primary">0.0%</div>
             </div>
        </div>
      </div>

      {/* RIGHT COL: Vitals Monitor Stack */}
      <div className="flex flex-col gap-4">
         
         {/* Genetic Match Card */}
         <div className="bg-porus-panel border border-porus-border p-4 flex items-center gap-4">
            <div className="p-3 bg-porus-dim/10 rounded-full">
                <Dna size={24} className="text-porus-accent" />
            </div>
            <div>
               <div className="text-xs font-bold text-porus-accent tracking-wider mb-1">GENOME SEQUENCE</div>
               <div className="text-[10px] text-porus-primary">99.9% Match • Type O+</div>
               <div className="w-full h-1 bg-porus-dim/30 mt-2 rounded-full overflow-hidden">
                    <div className="h-full bg-porus-accent w-[99%]" />
               </div>
            </div>
         </div>

         {/* The Hospital ECG Machine */}
         <div className="bg-porus-panel border border-porus-border p-5 flex flex-col gap-2">
             <div className="flex justify-between items-center mb-2">
                 <div className="flex items-center gap-2">
                     <span className="w-2 h-2 bg-porus-success rounded-full animate-pulse"></span>
                     <span className="text-xs font-bold text-porus-success tracking-widest">ECG LIVE</span>
                 </div>
                 <span className="text-[10px] text-porus-dim">LEAD II</span>
             </div>
             <HospitalECG />
             <div className="flex justify-between text-[10px] text-porus-dim font-mono mt-1">
                 <span>25mm/s</span>
                 <span>10mm/mV</span>
                 <span>FILTER: ON</span>
             </div>
         </div>

         {/* Brain Activity Stack */}
         <div className="bg-porus-panel border border-porus-border p-4 flex-1 flex flex-col">
             <div className="flex items-center gap-2 text-porus-dim text-xs font-bold uppercase mb-6">
                 <Brain size={16} className="text-purple-400" /> Neural State
             </div>
             
             <div className="space-y-6 flex-1">
                 {/* Alpha Wave */}
                 <div className="relative">
                     <div className="flex justify-between text-[10px] text-porus-primary mb-1">
                        <span>ALPHA (Waking)</span>
                        <span>12 Hz</span>
                     </div>
                     <svg className="w-full h-8 border-b border-porus-dim/20" preserveAspectRatio="none">
                         <path d="M0,4 Q10,0 20,4 T40,4 T60,4 T80,4 T100,4" fill="none" stroke="#a855f7" strokeWidth="1" strokeOpacity="0.3" />
                     </svg>
                 </div>

                 {/* Delta Wave (Active) */}
                 <div className="relative">
                     <div className="flex justify-between text-[10px] text-white font-bold mb-1">
                        <span>DELTA (Deep Sleep)</span>
                        <span className="text-purple-400 animate-pulse">3.5 Hz</span>
                     </div>
                     <svg className="w-full h-12 border-b border-porus-dim/20" preserveAspectRatio="none">
                         <path d="M0,20 Q40,0 80,20 T160,20 T240,20" fill="none" stroke="#a855f7" strokeWidth="2">
                             <animate attributeName="d" 
                                values="M0,20 Q40,0 80,20 T160,20 T240,20; M0,20 Q40,40 80,20 T160,20 T240,20; M0,20 Q40,0 80,20 T160,20 T240,20" 
                                dur="4s" 
                                repeatCount="indefinite" />
                         </path>
                     </svg>
                 </div>
             </div>

             <div className="mt-4 p-3 bg-purple-900/20 border border-purple-500/30">
                 <div className="flex items-start gap-2">
                     <AlertCircle size={14} className="text-purple-400 mt-0.5" />
                     <div className="space-y-1">
                        <div className="text-[10px] font-bold text-purple-300">REM CYCLE DETECTED</div>
                        <div className="text-[9px] text-purple-200/70 leading-relaxed">
                            Subject is experiencing heightened limbic system activity. Dream patterns suggest external stimulus.
                        </div>
                     </div>
                 </div>
             </div>
         </div>

      </div>
    </div>
  );
};