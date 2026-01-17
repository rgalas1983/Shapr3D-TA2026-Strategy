import React from 'react';

const OperatingModelPage: React.FC<{onSelectEngine: (id: string) => void}> = ({ onSelectEngine }) => {
  const inputs = [
    { label: "Conversion Ratios", sub: "Stage signals" },
    { label: "Role Clarity", sub: "Scope stability" },
    { label: "Market Reality", sub: "Supply/Salary" },
    { label: "Channel Efficacy", sub: "Inbound vs Sourced" },
    { label: "Outcome Data", sub: "Win/Loss analysis" }
  ];

  const frameworks = [
    { id: 'engine-1', label: "Calibrated Interviews" },
    { id: 'engine-2', label: "Signal-Weighted Automation" },
    { id: 'engine-3', label: "Role Blueprints" },
    { id: 'engine-4', label: "Geo Talent Maps" },
    { id: 'engine-5', label: "EB Optimisation" },
    { id: 'engine-6', label: "NIPS (Quality)" },
    { id: 'engine-7', label: "Embedded Partnering" },
    { id: 'engine-8', label: "Internal Exec Search" },
    { id: 'engine-9', label: "AI Governance" }
  ];

  return (
    <div className="space-y-12 animate-fade-in">
      <div className="max-w-3xl">
        <h2 className="text-5xl font-black text-white mb-4 tracking-tighter uppercase">The Operating Model</h2>
        <p className="text-xl text-zinc-400 font-light leading-relaxed">Translating market constraints into predictable hiring outcomes through a controlled system of levers.</p>
      </div>

      <div className="relative bg-[#0a0a0a] border border-zinc-800 p-8 lg:p-16 rounded-[3rem] overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full -mr-48 -mt-48 pointer-events-none"></div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-3 space-y-6">
            <div className="mb-8 border-l-2 border-zinc-800 pl-4">
              <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[4px] mb-2">Inputs</h3>
              <p className="text-xs text-zinc-600 font-bold uppercase">Market Signals</p>
            </div>
            {inputs.map((input, i) => (
              <div key={i} className="bg-zinc-900/40 border border-zinc-800/60 p-5 rounded-2xl flex flex-col group hover:border-zinc-500 transition-colors">
                <span className="text-xs font-black text-zinc-200 uppercase tracking-tight">{input.label}</span>
                <span className="text-[9px] text-zinc-500 font-black uppercase tracking-widest mt-1.5">{input.sub}</span>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="text-center mb-8">
              <h3 className="text-[10px] font-black text-blue-500 uppercase tracking-[4px] mb-2">Frameworks</h3>
              <p className="text-xs text-zinc-600 font-bold uppercase">Strategic Levers</p>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {frameworks.map((fw, i) => (
                <button 
                  key={i} 
                  onClick={() => onSelectEngine(fw.id)}
                  className="w-full bg-blue-600 hover:bg-blue-500 text-white p-5 px-8 rounded-2xl shadow-lg font-black text-[11px] uppercase tracking-widest transition-all hover:scale-[1.01] active:scale-[0.99] flex items-center justify-between group"
                >
                  <span className="flex items-center gap-4">
                    <span className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center text-[10px] font-black">0{i+1}</span>
                    {fw.label}
                  </span>
                  <span className="text-white/40 group-hover:text-white transition-colors">→</span>
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-8 pt-4">
            <div className="lg:text-right mb-8 border-r-2 border-zinc-800 pr-4">
              <h3 className="text-[10px] font-black text-zinc-500 uppercase tracking-[4px] mb-2">Outputs</h3>
              <p className="text-xs text-zinc-600 font-bold uppercase">Impact Metrics</p>
            </div>
            <div className="space-y-4">
              <div className="bg-zinc-900/50 border border-zinc-800/50 p-6 rounded-3xl backdrop-blur-sm">
                <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-6 border-b border-white/5 pb-2">Primary</h4>
                <ul className="space-y-4 text-[11px] font-black text-zinc-400 uppercase tracking-wider">
                  <li>⚡ Speed to Hire</li>
                  <li>🎯 Acceptance Rate</li>
                  <li>📈 Talent Density</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OperatingModelPage;