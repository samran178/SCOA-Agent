import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// --- Header ---
function Header() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const d = new Date();
      setTime(
        d.getHours().toString().padStart(2, '0') + ':' +
        d.getMinutes().toString().padStart(2, '0') + ':' +
        d.getSeconds().toString().padStart(2, '0')
      );
    };
    update();
    const t = setInterval(update, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="h-14 border-b border-border bg-card/80 backdrop-blur-sm flex items-center px-4 justify-between shrink-0 z-10">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 border-2 border-primary rotate-45 flex items-center justify-center">
            <div className="w-2 h-2 bg-primary"></div>
          </div>
          <h1 className="font-orbitron font-bold text-primary text-xl tracking-wider" style={{ textShadow: "var(--glow-cyan)" }}>S.C.O.A</h1>
        </div>
        <span className="font-mono text-muted-foreground text-xs hidden md:inline-block">SUPPLY CHAIN OPTIMIZER AGENT</span>
      </div>
      
      <div className="flex items-center gap-3 hidden md:flex">
        <div className="flex items-center gap-2 bg-secondary/50 px-3 py-1 rounded-full border border-secondary text-xs">
          <span className="text-green-400">●</span> AGENT ONLINE
        </div>
        <div className="flex items-center gap-2 bg-secondary/50 px-3 py-1 rounded-full border border-secondary text-xs">
          <span className="text-cyan-400">●</span> 847 NODES ACTIVE
        </div>
        <div className="flex items-center gap-2 bg-secondary/50 px-3 py-1 rounded-full border border-secondary text-xs">
          <span className="text-teal-400">●</span> GLOBAL SYNC: OK
        </div>
      </div>

      <div className="font-mono text-primary bg-background border border-border px-3 py-1 rounded-md text-sm">
        {time}
      </div>
    </div>
  );
}

// --- Isometric Canvas ---
function IsometricCanvas({ reroute }: { reroute: boolean }) {
  return (
    <div className="relative flex-1 rounded-lg border border-border overflow-hidden bg-background/50 scoa-grid-bg flex items-center justify-center p-4" style={{ boxShadow: reroute ? "var(--glow-crimson)" : "var(--glow-cyan)" }}>
      <div 
        className="relative w-[600px] h-[600px] transition-all duration-1000"
        style={{
          transform: "perspective(900px) rotateX(55deg) rotateZ(-45deg)",
          transformStyle: "preserve-3d"
        }}
      >
        {/* Nodes */}
        <div className="absolute top-10 left-10 w-32 h-32 border-2 border-primary bg-primary/20" style={{ animation: "node-pulse 4s infinite", boxShadow: "var(--glow-cyan)" }}>
          <div className="absolute bottom-full left-0 w-full h-10 bg-primary/40" style={{ transformOrigin: "bottom", transform: "rotateX(90deg)" }} />
          <div className="absolute top-0 right-full w-10 h-full bg-primary/30" style={{ transformOrigin: "right", transform: "rotateY(-90deg)" }} />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 border-2 border-primary bg-primary/10 rounded-full" style={{ animation: "node-pulse 3s infinite", transform: "translateZ(40px)" }}></div>

        <div className="absolute bottom-10 right-10 w-48 h-24 border-2 border-primary bg-primary/10" style={{ boxShadow: "var(--glow-cyan)" }}></div>

        {/* Lanes */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ transform: "translateZ(1px)" }}>
          <defs>
            <linearGradient id="lane-grad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="hsl(var(--primary))" />
              <stop offset="100%" stopColor="hsl(var(--accent))" />
            </linearGradient>
            <filter id="glow-red">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
            <filter id="glow-cyan">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          <path 
            d="M 100 100 L 300 300 L 450 480" 
            fill="none" 
            stroke={reroute ? "hsl(var(--destructive))" : "url(#lane-grad)"} 
            strokeWidth="4"
            strokeDasharray="10 10"
            style={{ 
              animation: "cargo-flow 1s linear infinite",
              filter: reroute ? "url(#glow-red)" : "url(#glow-cyan)",
              transition: "all 0.5s ease"
            }}
          />
          {reroute && (
             <path 
             d="M 100 100 L 400 150 L 450 480" 
             fill="none" 
             stroke="hsl(var(--destructive))" 
             strokeWidth="4"
             strokeDasharray="15 15"
             style={{ 
               animation: "cargo-flow 0.5s linear infinite reverse",
               filter: "url(#glow-red)"
             }}
           />
          )}
        </svg>

      </div>
    </div>
  );
}

// --- Telemetry Sidebar ---
const logs = [
  "[AGENT_STATUS: ACTIVE] Analyzing weather patterns — Bay of Bengal sector...",
  "[TRAFFIC_DATA: NOMINAL] All primary lanes operating at capacity.",
  "[FORECAST_MODEL: v4.1] Recalibrating ETA matrix for CA-Corridor containers.",
  "[INVENTORY_SYNC] Distribution Complex inventory: 94.2% optimal",
  "[TRAFFIC_DATA: CONGESTION DETECTED] Rerouting container CA2 via alternative rail link.",
  "[DECISION: ROUTE_OPTIMIZED] Predicted ETA reduced by 14 hours. Cost savings: $7,250.",
  "[WEATHER_ALERT: CYCLONE_WATCH] Typhoon Hato approaching transit zone. Standby.",
  "[AGENT_STATUS: ACTIVE] Fleet capacity rebalancing — initiating protocol DELTA.",
  "[SENSOR_NET: ONLINE] 847 tracking nodes reporting nominal signal."
];

const criticalLogs = [
  "[CRITICAL: ROUTE_FAILURE] Primary lane CA-7 disrupted — seismic event detected.",
  "[REROUTE_PROTOCOL: ENGAGED] Activating bypass via Pacific-North corridor.",
  "[AGENT_DECISION] Container fleet diverted — ETA adjustment: +6hr. Cost: $12,400 saved."
];

function TelemetrySidebar({ reroute }: { reroute: boolean }) {
  const [logEntries, setLogEntries] = useState<string[]>([]);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (!reroute) {
        setLogEntries(prev => [...prev.slice(-30), logs[index % logs.length]]);
        index++;
      }
    }, 2500);
    return () => clearInterval(interval);
  }, [reroute]);

  useEffect(() => {
    if (reroute) {
      setLogEntries(prev => [...prev, ...criticalLogs]);
    }
  }, [reroute]);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logEntries]);

  const getColor = (text: string) => {
    if (text.includes("CRITICAL")) return "text-destructive font-bold";
    if (text.includes("DECISION")) return "text-primary font-bold";
    if (text.includes("TRAFFIC_DATA")) return "text-yellow-400";
    if (text.includes("AGENT_STATUS")) return "text-green-400";
    return "text-muted-foreground";
  };

  return (
    <div className="w-full md:w-96 flex flex-col gap-4 shrink-0">
      <div className="flex-1 bg-card border border-card-border rounded-lg flex flex-col overflow-hidden scan-line-overlay relative p-4">
        <h3 className="font-mono text-xs text-primary mb-2 opacity-70 border-b border-border pb-2">LIVE AGENT TELEMETRY</h3>
        <div className="flex-1 overflow-y-auto font-mono text-xs space-y-1" data-testid="terminal-log">
          {logEntries.map((log, i) => (
            <div key={i} className={getColor(log)}>{log}</div>
          ))}
          <div ref={logEndRef} />
        </div>
      </div>

      <div className="h-24 bg-card border border-card-border rounded-lg p-4 flex items-center justify-between" data-testid="metric-fleet-status">
        <div>
          <h4 className="font-mono text-xs text-muted-foreground mb-1">FLEET ON-TIME PERFORMANCE</h4>
          <div className={`font-orbitron text-2xl font-bold ${reroute ? 'text-amber-500' : 'text-primary'}`}>
            {reroute ? '91%' : '98%'}
          </div>
        </div>
        <svg width="60" height="60" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="hsl(var(--muted))" strokeWidth="8" />
          <circle cx="50" cy="50" r="40" fill="none" stroke={reroute ? "hsl(40 90% 55%)" : "hsl(var(--primary))"} strokeWidth="8" strokeDasharray="251" strokeDashoffset={reroute ? 251 * 0.09 : 251 * 0.02} style={{ transition: "stroke-dashoffset 1s ease, stroke 0.5s ease" }} />
        </svg>
      </div>

      <div className="h-24 bg-card border border-card-border rounded-lg p-4 flex flex-col justify-center" data-testid="metric-inventory">
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-mono text-xs text-muted-foreground">INVENTORY CONSISTENCY</h4>
          <span className="text-[10px] font-mono text-primary flex items-center gap-1"><span className="text-green-400">●</span> OPTIMAL</span>
        </div>
        <div className="flex items-end justify-between">
          <div className="font-mono text-xl text-primary">94.2% <span className="text-xs text-green-400 ml-1">+0.3% ↑</span></div>
          <svg width="100" height="20" viewBox="0 0 100 20">
            <polyline points="0,15 20,10 40,12 60,5 80,8 100,2" fill="none" stroke="hsl(var(--primary))" strokeWidth="2" />
          </svg>
        </div>
      </div>

      <div className="h-24 bg-card border border-card-border rounded-lg p-4 flex flex-col justify-center" data-testid="metric-forecast">
        <h4 className="font-mono text-xs text-muted-foreground mb-2">FORECASTING MODEL ACCURACY</h4>
        <div className="flex items-center gap-4">
          <div className="font-orbitron text-xl font-bold text-foreground">91%</div>
          <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
            <div className="h-full bg-primary" style={{ width: "91%", boxShadow: "var(--glow-cyan)" }}></div>
          </div>
        </div>
        <div className="text-[10px] font-mono text-muted-foreground mt-2">Model v4.1 — ACTIVE</div>
      </div>
    </div>
  );
}

// --- Dashboard / App ---
export default function App() {
  const [reroute, setReroute] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-hidden font-sans">
      <Header />
      
      <div className="flex-1 flex flex-col md:flex-row p-4 gap-4 overflow-hidden">
        <IsometricCanvas reroute={reroute} />
        <TelemetrySidebar reroute={reroute} />
      </div>

      <div className="h-20 border-t border-border bg-card/80 backdrop-blur-sm p-4 flex items-center justify-start gap-4 z-10 shrink-0">
        <button 
          data-testid="btn-simulate-reroute"
          onClick={() => {
            setReroute(!reroute);
            if (!reroute) {
              setTimeout(() => setReroute(false), 8000);
            }
          }}
          className={`px-8 py-3 rounded-md font-orbitron font-bold text-sm tracking-wider transition-all uppercase ${reroute ? 'bg-amber-500/20 border-2 border-amber-500 text-amber-500' : 'bg-primary/20 border-2 border-primary text-primary'}`}
          style={{ boxShadow: reroute ? '0 0 15px rgba(245, 158, 11, 0.4)' : 'var(--glow-cyan)' }}
        >
          {reroute ? "◈ RESTORE NOMINAL" : "◈ SIMULATE REROUTE"}
        </button>

        <button 
          data-testid="btn-forensic-analysis"
          onClick={() => setModalOpen(true)}
          className="px-6 py-3 rounded-md font-mono text-sm border border-primary text-primary hover:bg-primary/10 transition-colors"
        >
          ⬡ DEEP FORENSIC ANALYSIS
        </button>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-card border-2 border-primary p-6 rounded-lg w-full max-w-lg shadow-[var(--glow-cyan)]"
            >
              <h2 className="font-orbitron text-xl text-primary mb-6">FORENSIC ANALYSIS — NETWORK TOPOLOGY SCAN</h2>
              <div className="space-y-4 font-mono text-sm">
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Route efficiency:</span>
                  <span className="text-foreground">18.4% above baseline</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Compute overhead:</span>
                  <span className="text-foreground">$0.00/mo</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Response latency:</span>
                  <span className="text-foreground">&lt; 4ms</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Node uptime:</span>
                  <span className="text-foreground">99.98%</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Cargo throughput:</span>
                  <span className="text-foreground">14,280 TEU/week</span>
                </div>
                <div className="flex justify-between border-b border-border pb-2">
                  <span className="text-muted-foreground">Active re-route events:</span>
                  <span className="text-foreground">3 (last 24h)</span>
                </div>
              </div>
              <div className="mt-8 flex justify-end">
                <button 
                  data-testid="btn-close-forensic"
                  onClick={() => setModalOpen(false)}
                  className="px-6 py-2 bg-primary text-primary-foreground font-orbitron text-sm uppercase rounded hover:bg-primary/80 transition-colors"
                >
                  Close Analysis
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
