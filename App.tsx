import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { ModuleType, LogEntry, PatientRecord } from './types';
import { OverviewModule } from './modules/Overview';
import { VesselTrackingModule } from './modules/VesselTracking';
import { CommsLogsModule } from './modules/CommsLogs';
import { MedicalModule } from './modules/Medical';
import { LoginModule } from './modules/Login'; // Imported Login Module
import { GlitchText } from './components/GlitchText';
import { Lock, FileWarning, EyeOff } from 'lucide-react';

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeModule, setActiveModule] = useState<ModuleType>(ModuleType.OVERVIEW);
  const [selectedLog, setSelectedLog] = useState<LogEntry | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<PatientRecord | null>(null);

  // If not authenticated, show Login screen
  if (!isAuthenticated) {
    return <LoginModule onLogin={() => setIsAuthenticated(true)} />;
  }

  // Context Panel Renderer
  const renderContextPanel = () => {
    // Hide context for Vessel Tracking to maximize radar view
    if (activeModule === ModuleType.VESSEL) {
        return null;
    }
    
    // Hide context for Comms to allow split-pane view
    if (activeModule === ModuleType.COMMS) {
        return null;
    }

    // 1. Module Specific Context
    
    if (activeModule === ModuleType.MEDICAL && selectedPatient) {
        return (
            <div className="space-y-4">
                <div className="flex items-center gap-2 mb-4">
                   <div className="w-16 h-16 bg-porus-dim/20 border border-porus-border flex items-center justify-center">
                      <UserIconPlaceholder />
                   </div>
                   <div>
                       <div className="font-bold text-white">{selectedPatient.name}</div>
                       <div className="text-[10px] text-porus-dim">{selectedPatient.id}</div>
                   </div>
                </div>
                <div className="space-y-2">
                   <div className="text-[10px] text-porus-dim">MEDICAL NOTES</div>
                   {selectedPatient.notes.map((note, i) => (
                       <div key={i} className="text-xs p-2 bg-black border border-porus-border/50 text-porus-primary">
                           {note.includes('DENIED') ? <span className="text-porus-alert">{note}</span> : note}
                       </div>
                   ))}
                </div>
            </div>
        )
    }

    // Default / Fallback Context
    return (
      <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
        <EyeOff size={32} className="mb-2 text-porus-dim" />
        <div className="text-xs text-porus-dim">NO DATA SELECTED</div>
        <div className="text-[10px] text-porus-dim mt-2 max-w-[150px]">
          Select an item from the primary pane to view details.
        </div>
      </div>
    );
  };

  const UserIconPlaceholder = () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-porus-dim opacity-50">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
          <circle cx="12" cy="7" r="4"></circle>
      </svg>
  );

  return (
    <Layout 
      activeModule={activeModule} 
      onNavigate={(m) => {
          setActiveModule(m);
          setSelectedLog(null); // Reset selection
          setSelectedPatient(null);
      }}
      contextPanel={renderContextPanel()}
    >
      {activeModule === ModuleType.OVERVIEW && <OverviewModule />}
      {activeModule === ModuleType.VESSEL && <VesselTrackingModule />}
      {activeModule === ModuleType.COMMS && <CommsLogsModule onSelectLog={setSelectedLog} selectedLogId={selectedLog?.id} />}
      {activeModule === ModuleType.MEDICAL && <MedicalModule onSelectPatient={setSelectedPatient} />}
      
      {(activeModule === ModuleType.ARCHIVES || activeModule === ModuleType.ANOMALY || activeModule === ModuleType.ACCESS) && (
        <div className="h-full flex flex-col items-center justify-center border border-dashed border-porus-dim/30 p-12 text-center">
            {activeModule === ModuleType.ACCESS ? <Lock size={48} className="text-porus-alert mb-4" /> : <FileWarning size={48} className="text-porus-primary mb-4" />}
            <h2 className="text-xl font-display text-white mb-2">ACCESS RESTRICTED</h2>
            <p className="text-sm text-porus-dim max-w-md">
                You do not have the required security clearance (Level 5) to view this module. 
                This attempt has been logged.
            </p>
            <div className="mt-8 font-mono text-xs text-porus-alert bg-porus-alert/5 p-2 border border-porus-alert/20">
                ERROR_CODE: 0x99_AUTH_FAIL
            </div>
        </div>
      )}
    </Layout>
  );
};

export default App;