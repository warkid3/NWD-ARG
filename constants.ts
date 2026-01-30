import { LogEntry, PatientRecord, TelemetryPoint } from './types';

export const TELEMETRY_DATA: TelemetryPoint[] = Array.from({ length: 20 }, (_, i) => ({
  time: `T-${20 - i}00`,
  velocity: 299792 + Math.random() * 100 - 50, // Near-c relativistic velocity (km/s)
  integrity: 98 - (i * 0.5) - Math.random(),
  radiation: 12 + Math.random() * 5 + (i > 15 ? 40 : 0), // Spike at end
}));

export const COMMS_LOGS: LogEntry[] = [
  {
    id: 'LOG-9204',
    timestamp: 'MISSION DAY 1492 [04:00]',
    sender: 'CSMMRS [AUTO]',
    clearance: 'L4',
    subject: 'INBOUND PAYLOAD: BLACKBOX_DB_04',
    status: 'unread',
    body: `>>> SYSTEM NOTIFICATION
SOURCE: CSMMRS CENTRAL RELAY [EARTH-L5]
PACKET TYPE: CLASSIFIED ARCHIVE [BLK]
PAYLOAD ID: BB-04-GAMMA-73

TRANSFER STATUS: COMPLETE.
INTEGRITY: 100%

DESCRIPTION:
Automated quarterly update of the master blackbox database. Contains updated encryption keys, personnel dossiers, and mission parameter adjustments for Project PORUS.

NOTE:
Payload arrived T-168 hours ahead of schedule.
Decryption keys are held in escrow until scheduled unlock time [CYCLE 73-END].`,
    thread: [
        {
            id: 'r1',
            sender: 'OFFICER R. NAIR',
            timestamp: 'MISSION DAY 1492 [04:05]',
            body: `It's here early? That never happens. CSMMRS is usually late by a week, not early.
            
Verify the header signature. I don't want to open a Trojan horse.`
        },
        {
            id: 'r2',
            sender: 'SYS-ADMIN',
            timestamp: 'MISSION DAY 1492 [04:12]',
            body: `Signature verified, Sir. It is authentic CSMMRS. 
            
The transponder indicates it was sent via a high-priority tightbeam usually reserved for war declarations. They wanted this here fast.
It is sitting in the sandbox now. We wait for the keys.`
        },
        {
            id: 'r3',
            sender: 'OFFICER R. NAIR',
            timestamp: 'MISSION DAY 1492 [04:15]',
            body: `Fine. Log it. Keep it air-gapped.`
        }
    ]
  },
  {
    id: 'LOG-9100',
    timestamp: 'MISSION DAY 1491 [14:22]',
    sender: 'DR. JAISHEE PRASAD',
    clearance: 'MED-ONLY',
    subject: 'PATIENT UPDATE: M-002 [MEERA]',
    status: 'read',
    body: `SUBJECT: M-002 [IDENTITY REDACTED // ALIAS 'MEERA']
ATTENDING PHYSICIAN: DR. J. PRASAD

CLINICAL SUMMARY:
Subject M-002 remains under enforced coma (Protocol 5).
Despite maximum safe sedation, cortical activity remains elevated and coherent.

Observed patterns do not match distress or dream-state anomalies.
The subject appears to be maintaining structured neural loops under suppression.

This is not resistance.
This is synchronization.

PHYSIOLOGICAL RISKS:
Prolonged suppression is causing systemic stress.
However, waking the subject at this stage may allow uncontrolled resonance with the anomaly source.

We are no longer choosing between life and death.
We are choosing between silence and signal.`,
    thread: [
      { 
        id: 'r1', 
        sender: 'OFFICER R. NAIR', 
        timestamp: 'MISSION DAY 1491 [14:45]', 
        body: `Keep her suppressed. She will need an answer when she wakes up, Jaishee. And I don't have one yet. 

Project PORUS depends on her silence for now. If she synchronizes fully with the anomaly, the entire facility is compromised.` 
      },
      { 
        id: 'r2', 
        sender: 'DR. JAISHEE PRASAD', 
        timestamp: 'MISSION DAY 1491 [15:10]', 
        body: `That is a command decision, Officer. I treat the body. The lies are your department. 

She is not asleep, Nair. She is listening.

Furthermore, she is humming.` 
      },
      { 
        id: 'r3', 
        sender: 'OFFICER R. NAIR', 
        timestamp: 'MISSION DAY 1491 [15:15]', 
        body: `Humming? She is comatose. Explain.` 
      },
      { 
        id: 'r4', 
        sender: 'DR. JAISHEE PRASAD', 
        timestamp: 'MISSION DAY 1491 [15:22]', 
        body: `Her vocal cords are vibrating. Low frequency. Sub-audible to the naked ear, but the bio-sensors are picking it up. 
        
It is constant. 
I ran a spectral analysis on the sound. 
Nair, the frequency matches the background radiation hum of the Colossus anomaly exactly. 
She isn't just dreaming. She is... synchronizing.` 
      },
      { 
        id: 'r5', 
        sender: 'OFFICER R. NAIR', 
        timestamp: 'MISSION DAY 1491 [15:30]', 
        body: `Isolate her room. Now.
        
Activate the Faraday shielding around the Med-Bay. No one enters without dampening headsets. 
If she is acting as a repeater for the anomaly, she is a breach risk.` 
      },
      { 
        id: 'r6', 
        sender: 'DR. JAISHEE PRASAD', 
        timestamp: 'MISSION DAY 1491 [15:45]', 
        body: `You treat her like a piece of faulty radio equipment. She is a child, Nair. 
        
I've activated the shield. But the humming is getting louder. It's starting to interfere with the EKG monitors. 
She needs to wake up. She's trying to tell us something.` 
      }
    ]
  },
  {
    id: 'LOG-9045',
    timestamp: 'MISSION DAY 1489 [09:11]',
    sender: 'SYS-WATCHDOG',
    clearance: 'AUTO',
    subject: 'INCIDENT 899: ZONE RED INCURSION',
    status: 'read',
    body: `AUTOMATED WATCHDOG REPORT // SECTOR 9
EVENT ID: INC-899-Z

VIOLATION DETECTED:
Unregistered vessel [ID: VYOM] breached perimeter of Exclusion Zone Red at 09:11 UTC.
Vessel signature matches known independent salvager class (modified light freighter).

PAYLOAD SCAN RESULTS:
Cargo hold contains high concentrations of Class-X anomalous material [Rakthratna residue].
Estimated Volume: 400 Liters.
Purity: 98.4% (Anomalously High).

THREAT ASSESSMENT:
Target vessel is non-hostile. No weapons signature detected.
Pilot appears to be operating solo.

RECOMMENDATION:
Standard protocol requires interception and confiscation of contraband materials.
[OVERRIDE APPLIED BY: OFC. R. NAIR]`,
    thread: [
        { 
          id: 'r1', 
          sender: 'OFFICER J. VERMA', 
          timestamp: 'MISSION DAY 1489 [09:30]', 
          body: `He's getting bold. That's a lot of product for a single run. The radiation in Sector 9 should have cooked him alive. 

How is he getting in and out without triggering the perimeter drones? Should we flag him for manual intercept?` 
        },
        { 
          id: 'r2', 
          sender: 'OFFICER R. NAIR', 
          timestamp: 'MISSION DAY 1489 [09:42]', 
          body: `Negative. Let him run.` 
        },
        { 
          id: 'r3', 
          sender: 'OFFICER J. VERMA', 
          timestamp: 'MISSION DAY 1489 [09:45]', 
          body: `Sir, with respect, he is pinging our passive buoys. 
          
He knows we are watching him. He's flying lazy loops around our blind spots just to show off.
He thinks we are a ghost station, or he knows we can't engage without revealing our Black Ops status.` 
        },
        { 
          id: 'r4', 
          sender: 'OFFICER R. NAIR', 
          timestamp: 'MISSION DAY 1489 [10:00]', 
          body: `He knows exactly what we are. 
          
Check the sensor logs from his closest approach (T-minus 10 mins). Did he jettison anything?` 
        },
        { 
          id: 'r5', 
          sender: 'OFFICER J. VERMA', 
          timestamp: 'MISSION DAY 1489 [10:15]', 
          body: `Checking... 
          
Confirmed. Small canister jettisoned at vector 33.9. 
We retrieved it with a drone.
Contents: One bottle of pre-war single malt (Earth origin, 2021) and a encrypted solid-state drive.` 
        },
        { 
          id: 'r6', 
          sender: 'OFFICER R. NAIR', 
          timestamp: 'MISSION DAY 1489 [10:20]', 
          body: `The drive contains mapping data for the debris field shifts. He's paying the toll, Verma.
          
He maps the hazards for us, we let him sell his Rakthratna on the black market. 
Mark Vessel 'VYOM' as FRIENDLY-NEUTRAL. 
But keep the railguns tracked on him. If he approaches within exclusion radius, escalate to denial protocol.` 
        }
    ]
  },
  {
    id: 'LOG-9012',
    timestamp: 'MISSION DAY 1488 [18:05]',
    sender: 'DR. S. CHANDRA',
    clearance: 'L3',
    subject: 'FWD: NCHA REPORT // INCIDENT 404',
    status: 'read',
    body: `TO: OFFICER R. NAIR [SEC]
FROM: BIO-LAB B [CHANDRA]
RE: INTERCEPTED REPORT - NATIONAL CLINICAL HEALTH ASSOC.

Nair, you need to see this. 
We intercepted a distress burst from the NCHA research facility in Pune. They are trying to classify it as a gas leak or a mass hysteria event.

It is neither.
Read the symptom logs in the attachment. It matches the Omega signatures we theorized about.

Cognitive coherence degraded in stages. Subjects retained motor function after loss of semantic identity.
It started with short-term memory loss. Within 10 minutes, they forgot names. By 20 minutes, they lost language. 
By 30 minutes, the autonomic functions initiated a shutdown because the brain forgot how to signal the lungs to breathe.

It is Resonant Cognitive Dissolution. Total mind wipe.`,
    thread: [
        { 
          id: 'r1', 
          sender: 'OFFICER R. NAIR', 
          timestamp: 'MISSION DAY 1488 [18:15]', 
          body: `NCHA shouldn't have samples of that magnitude. How did they get it? 
          
And more importantly, is it contained? If that gets out, people won't even know they are dying until they forget how to stand up.` 
        },
        { 
          id: 'r2', 
          sender: 'DR. S. CHANDRA',
          timestamp: 'MISSION DAY 1488 [18:22]', 
          body: `It is not contained. The report says the facility is silent. That means everyone inside is already in a vegetative coma. 
          
We are looking at the same fate if we aren't careful.
Nair, Rakthratna resonance remains the only known stabilizing counter-frequency.
The resonance from that artifact is the only thing that anchors the neural pathways against this specific frequency of decay.` 
        },
        { 
          id: 'r3', 
          sender: 'OFFICER R. NAIR', 
          timestamp: 'MISSION DAY 1488 [18:30]', 
          body: `We've been over this. The Rakthratna samples are in Deep Storage Level 9. The locks are biometric, coded to the Director.`
        },
        { 
          id: 'r4', 
          sender: 'DR. S. CHANDRA',
          timestamp: 'MISSION DAY 1488 [18:35]', 
          body: `Then we need Meera. 
          
She has the secondary override codes woven into her neural link. She is the resonant interface.
God bless Meera. Even in her coma, she is the only thing standing between us and cognitive collapse.
We have to wake her up, Nair. Before we all forget why we are even here.`
        }
    ]
  },
  {
    id: 'LOG-9001',
    timestamp: 'MISSION DAY 1486 [08:00]',
    sender: 'OFFICER R. NAIR',
    clearance: 'L4',
    subject: 'M-REP: VESSEL VANDANA / TRAJECTORY ADJ',
    status: 'read',
    body: `REPORTING OFFICER: R. NAIR
MISSION CYCLE: 73
VESSEL: MANIKANIKA (PILOT: VANDANA)

STATUS SUMMARY:
Vessel trajectory is nominal. Fusion drive output is stable at 99.2%.
Navigation AI is correcting for micro-debris density in Sector 7.

TRAJECTORY HAZARD:
Current flight path intersects the gravitational shear of the anomaly internally designated [COLOSSUS].
While not a direct collision course, the tidal forces at the event horizon periphery are significant.
Telemetry indicates structural groaning in the hull's spinal strut, but integrity remains within safety margins.

PILOT STATUS:
Subject Vandana remains in cryo-stasis.
Bio-monitors show elevated REM activity during proximity to the anomaly. The gravitational distortion may be affecting dream states.

PERSONAL NOTE:
Hope the anomaly does not disrupt cryo-state. We can't explain this to her yet. If she wakes up this far out, alone, with that *thing* staring at her... she won't go back to sleep.`,
    thread: []
  }
];

export const PATIENTS: PatientRecord[] = [
  {
    id: 'P-001',
    name: 'VANDANA, R.',
    status: 'Cryo',
    heartRate: 42,
    oxygen: 99,
    notes: ['Pre-flight vitals stable.', 'Cryo-sleep cycle initialized T-10.', 'Authorized dreamer.', 'Neural activity: DELTA WAVE dominant.']
  },
  {
    id: 'P-002',
    name: 'MEERA',
    status: 'Unknown',
    heartRate: 58,
    oxygen: 94,
    notes: ['Under supervision of Dr. Prasad.', 'Sedation: CONTINUOUS.', 'Cortical activity indicates resistance to suppression.', 'ACCESS RESTRICTED: LEVEL 5']
  }
];