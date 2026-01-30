import React, { useState, useEffect } from 'react';
import { AreaChart, Area, ResponsiveContainer } from 'recharts';
import { TELEMETRY_DATA } from '../constants';
import { Zap, Navigation, Thermometer, Wifi, Crosshair, LocateFixed, Triangle, Maximize } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CompactStatBlock = ({ icon: Icon, label, value, unit, status = 'neutral' }: any) => {
  const statusColors = {
    neutral: 'text-white',
    warning: 'text-porus-accent',
    critical: 'text-porus-alert',
  };

  return (
    <div className="bg-black/80 backdrop-blur-sm border border-porus-border/50 p-3 flex items-center justify-between group hover:border-porus-accent/50 transition-colors w-full">
      <div className="flex items-center gap-3">
        <Icon size={14} className="text-porus-dim group-hover:text-porus-accent transition-colors" />
        <span className="text-[10px] text-porus-primary tracking-wider uppercase">{label}</span>
      </div>
      <div className="text-right leading-none">
        <div className={`text-sm font-bold font-display ${statusColors[status as keyof typeof statusColors]}`}>
          {value}
        </div>
        {unit && <div className="text-[8px] text-porus-dim mt-0.5">{unit}</div>}
      </div>
    </div>
  );
};

interface Debris {
    id: number;
    x: number;
    y: number;
    size: number;
    speed: number;
    name: string;
}

export const VesselTrackingModule = () => {
    // Generate random debris positions
    const [debris, setDebris] = useState<Debris[]>([]);
    const [hoveredObject, setHoveredObject] = useState<string | null>(null);
    const [eta, setEta] = useState("44:12:09");

    // ETA Glitch Effect
    useEffect(() => {
        const interval = setInterval(() => {
            const chars = "0123456789X-:.";
            if (Math.random() > 0.7) {
                setEta(prev => prev.split('').map(c => Math.random() > 0.8 ? chars[Math.floor(Math.random() * chars.length)] : c).join(''));
            } else {
                setEta("44:12:09");
            }
        }, 150);
        return () => clearInterval(interval);
    }, []);

    // Debris Animation Loop
    useEffect(() => {
        const OBJECT_NAMES = ['AST-104', 'UNK-MASS', 'DIPEE-X', 'DEBRIS-09', 'SAT-REMNANT', 'ICE-CLUSTER', 'VOID-R3'];
        
        // Initial debris
        const newDebris = Array.from({ length: 20 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            size: Math.random() * 3 + 1,
            speed: Math.random() * 0.1 + 0.02,
            name: OBJECT_NAMES[Math.floor(Math.random() * OBJECT_NAMES.length)]
        }));
        setDebris(newDebris);

        const interval = setInterval(() => {
            setDebris(prev => prev.map(d => {
                let newY = d.y + d.speed;
                let newX = d.x;
                // Wrap around logic
                if (newY > 100) {
                    newY = -5;
                    newX = Math.random() * 100;
                }
                return { ...d, x: newX, y: newY };
            }));
        }, 30);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="relative h-full w-full bg-[#020406] overflow-hidden flex flex-col group cursor-crosshair">
             
             {/* === LAYER 0: RADAR MAP BACKGROUND === */}
             <div className="absolute inset-0 z-0">
                 {/* Radar Grid */}
                 <div className="absolute inset-0 opacity-20 pointer-events-none">
                    <svg className="w-full h-full" width="100%" height="100%">
                        <defs>
                            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#06b6d4" strokeWidth="0.5"/>
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                 </div>

                 {/* Radar Sweep Animation (Massive) */}
                 <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                     <div className="w-[200vmax] h-[200vmax] bg-[conic-gradient(transparent_270deg,rgba(6,182,212,0.05)_360deg)] rounded-full animate-[spin_12s_linear_infinite] origin-center"></div>
                 </div>

                 {/* Vertical Trajectory Line */}
                 <div className="absolute inset-0 pointer-events-none">
                    {/* Top Half: Animated Dotted Line (Future/Path) */}
                    <div className="absolute top-0 bottom-1/2 left-1/2 w-[2px] -translate-x-1/2 overflow-hidden">
                        <svg className="h-full w-full">
                             <motion.line 
                                x1="1" y1="0" x2="1" y2="100%" 
                                stroke="#06b6d4" 
                                strokeWidth="2" 
                                strokeDasharray="4 6"
                                strokeOpacity="0.5"
                                animate={{ strokeDashoffset: [0, -20] }}
                                transition={{ repeat: Infinity, ease: "linear", duration: 0.5 }}
                            />
                        </svg>
                    </div>
                    
                    {/* Bottom Half: Clean Blue Gradient (Trail) */}
                    <div className="absolute top-1/2 bottom-0 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-porus-accent via-porus-accent/20 to-transparent shadow-[0_0_15px_#06b6d4]"></div>
                 </div>

                 {/* Floating Debris */}
                 {debris.map((d) => (
                     <motion.div
                        key={d.id}
                        className="absolute rounded-full bg-porus-dim shadow-[0_0_5px_rgba(255,255,255,0.2)] hover:bg-porus-alert hover:scale-150 transition-all duration-300 z-10"
                        style={{
                            left: `${d.x}%`,
                            top: `${d.y}%`,
                            width: d.size,
                            height: d.size
                        }}
                        onMouseEnter={() => setHoveredObject(d.name)}
                        onMouseLeave={() => setHoveredObject(null)}
                     >
                        <AnimatePresence>
                            {hoveredObject === d.name && (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute left-3 top-0 bg-black/90 border border-porus-alert px-2 py-1 z-30 pointer-events-none whitespace-nowrap backdrop-blur-md"
                                >
                                    <div className="text-[9px] font-bold text-porus-alert">{d.name}</div>
                                    <div className="text-[7px] text-porus-dim">DIST: {Math.floor(Math.random() * 5000)}km</div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                     </motion.div>
                 ))}

                 {/* The Vessel (Center) */}
                 <div 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center justify-center"
                    onMouseEnter={() => setHoveredObject('MANIKANIKA')}
                    onMouseLeave={() => setHoveredObject(null)}
                 >
                     <div className="relative cursor-pointer">
                        <div className="absolute inset-0 bg-porus-accent/20 rounded-full animate-ping"></div>
                        <div className="relative z-10 p-3 bg-[#020406] border border-porus-accent rounded-full hover:bg-porus-accent/20 transition-colors shadow-[0_0_20px_rgba(6,182,212,0.4)]">
                            {/* Triangle points UP now (default orientation) */}
                            <Triangle size={18} fill="#06b6d4" className="text-porus-accent" />
                        </div>
                     </div>
                     
                     <AnimatePresence>
                        {(hoveredObject === 'MANIKANIKA' || true) && ( // Always show for clarity in full screen
                            <motion.div 
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="absolute top-full mt-4 flex flex-col items-center"
                            >
                                <div className="bg-porus-accent text-porus-bg px-2 py-0.5 font-bold text-[10px] tracking-[0.2em] border border-white">
                                    MANIKANIKA
                                </div>
                                <div className="text-[8px] font-mono text-porus-accent/70 mt-1">
                                    VECTOR: +Z (FWD)
                                </div>
                            </motion.div>
                        )}
                     </AnimatePresence>
                 </div>
             </div>

             {/* === LAYER 1: HUD OVERLAYS === */}
             
             {/* Top Left: Stats Panel */}
             <div className="absolute top-6 left-6 z-30 w-64 space-y-2 pointer-events-none">
                 <div className="flex items-center gap-2 mb-2">
                    <Maximize size={12} className="text-porus-accent" />
                    <span className="text-[10px] font-display text-porus-accent tracking-widest">TELEMETRY_HUD_V2</span>
                 </div>
                 <div className="pointer-events-auto space-y-2">
                    <CompactStatBlock icon={Zap} label="VELOCITY" value="0.992c" unit="LIGHT SPEED" status="warning" />
                    <CompactStatBlock icon={Navigation} label="ETA" value={eta} unit="HOURS" status="critical" />
                    <CompactStatBlock icon={Thermometer} label="TEMP" value="-240.5" unit="°C" />
                    <CompactStatBlock icon={Wifi} label="SIGNAL" value="-89" unit="dBm" />
                 </div>
             </div>

             {/* Top Right: Anomaly Warning */}
             <div className="absolute top-6 right-6 z-30 text-right pointer-events-none">
                 <div className="flex items-center justify-end gap-2 text-porus-alert mb-1">
                     <span className="animate-pulse font-bold tracking-widest text-xs">PROXIMITY ALERT</span>
                     <div className="w-2 h-2 bg-porus-alert rounded-full animate-ping"></div>
                 </div>
                 <div className="text-[10px] text-porus-dim font-mono bg-black/60 px-2 py-1 border-r-2 border-porus-alert inline-block">
                     SECTOR 7G // GRAVITATIONAL SHEAR DETECTED
                 </div>
             </div>

             {/* Bottom: Charts HUD */}
             <div className="absolute bottom-6 left-6 right-6 z-30 h-32 flex gap-6 pointer-events-none">
                 
                 {/* Chart 1 */}
                 <div className="flex-1 bg-black/80 backdrop-blur-sm border border-porus-border/50 p-3 flex flex-col relative pointer-events-auto">
                    <div className="absolute top-2 right-2 text-porus-dim"><Crosshair size={12} /></div>
                    <h4 className="text-[10px] text-porus-dim mb-2 uppercase tracking-widest flex items-center gap-2">
                        <div className="w-1 h-1 bg-porus-accent rounded-full"></div> Reactor Output
                    </h4>
                    <div className="flex-1 w-full min-h-0 -ml-2">
                        <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={TELEMETRY_DATA}>
                            <defs>
                            <linearGradient id="colorVel" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                            </linearGradient>
                            </defs>
                            <Area type="monotone" dataKey="velocity" stroke="#06b6d4" strokeWidth={1} fill="url(#colorVel)" isAnimationActive={false} />
                        </AreaChart>
                        </ResponsiveContainer>
                    </div>
                 </div>

                 {/* Chart 2 */}
                 <div className="flex-1 bg-black/80 backdrop-blur-sm border border-porus-border/50 p-3 flex flex-col relative pointer-events-auto">
                    <div className="absolute top-2 right-2 text-porus-dim"><LocateFixed size={12} /></div>
                    <h4 className="text-[10px] text-porus-dim mb-2 uppercase tracking-widest flex items-center gap-2">
                        <div className="w-1 h-1 bg-porus-alert rounded-full"></div> Hull Integrity
                    </h4>
                    <div className="flex-1 w-full min-h-0 -ml-2">
                        <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={TELEMETRY_DATA}>
                            <defs>
                            <linearGradient id="colorInt" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                            </linearGradient>
                            </defs>
                            <Area type="step" dataKey="integrity" stroke="#ef4444" strokeWidth={1} fill="url(#colorInt)" isAnimationActive={false} />
                        </AreaChart>
                        </ResponsiveContainer>
                    </div>
                 </div>

             </div>
        </div>
    );
};
