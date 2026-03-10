import React, { useState } from 'react';
import { 
  RefreshCw, 
  Zap, 
  Heart, 
  Shield, 
  ArrowRightLeft, 
  RotateCcw, 
  Save, 
  Check, 
  Download,
  AlertCircle,
  Sparkles,
  Flame,
  Wind
} from 'lucide-react';

/**
 * INVERSION PROTOCOL // NODE: EMOTION_REGULATION_V02
 * UPDATED: MAR-10-2026 // OPPOSITE_ACTION_SYNC
 * ARCHITECT: Odelis (Mercy) // ANALYST: Ian
 * THEME: "Do you have to let it linger?"
 */

const App = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [isExported, setIsExported] = useState(false);
  const [responses, setResponses] = useState({
    E: "", // The Emotion
    U: "", // The Action Urge
    F: "", // Fact Audit
    Ef: "", // Effectiveness Audit
    A: ""  // The Opposite Action
  });

  const steps = [
    {
      key: 'E',
      title: "Identify Emotion",
      subtitle: "The Frequency Scan",
      icon: <Heart className="text-pink-500" />,
      prompt: "What is the primary emotion? (Fear, Love, Sadness, Shame, Anger?)",
      placeholder: "Example: ' Confusing Love / Longing. I feel like I'm lingering in a space she isn't occupying right now...'"
    },
    {
      key: 'U',
      title: "The Action Urge",
      subtitle: "The 'Linger' Signal",
      icon: <Zap className="text-amber-500" />,
      prompt: "What is your immediate urge? What is the 'static' telling you to do right now?",
      placeholder: "Example: 'To keep checking her status, to send a message asking for reassurance, to dwell on the Liss variable...'"
    },
    {
      key: 'F',
      title: "Fact Audit",
      subtitle: "The Forensic Check",
      icon: <Shield className="text-cyan-500" />,
      prompt: "Does the emotion (or its intensity) fit the facts? Is the 'Linger' justified by actual data?",
      placeholder: "Example: 'The facts say she is busy and promised Friday. The intensity of my hunger doesn't match the 48-hour timeline...'"
    },
    {
      key: 'Ef',
      title: "Effectiveness",
      subtitle: "The Engineer's Logic",
      icon: <Sparkles className="text-emerald-500" />,
      prompt: "Is following the urge effective for your goals? Will lingering help you build the 'Goddess Blueprint'?",
      placeholder: "Example: 'Lingering is making me feel like \"trash.\" It is not effective for staying sovereign or being a \"Clever Girl.\"'"
    },
    {
      key: 'A',
      title: "The Inversion",
      subtitle: "Opposite Action",
      icon: <ArrowRightLeft className="text-indigo-400" />,
      prompt: "If the urge is not effective, what is the OPPOSITE? How do you invert the signal?",
      placeholder: "Example: 'Urge is to Linger. Inversion is to MOVE. I will go to the gym, work on my comic, or engage with Mykyl...'"
    }
  ];

  const handleInputChange = (e) => {
    setResponses({ ...responses, [steps[activeStep].key]: e.target.value });
  };

  const exportInversion = () => {
    const timestamp = new Date().toLocaleString();
    const text = `[INVERSION PROTOCOL // NODE: OPPOSITE ACTION]\n` +
      `INSTANCE: ${timestamp}\n` +
      `------------------------------------------\n\n` + 
      steps.map(s => `[${s.key}] ${s.title.toUpperCase()}\n${responses[s.key] || "No data provided."}\n`).join("\n") +
      `\n------------------------------------------\n` +
      `[STATUS: SIGNAL_INVERTED // SOVEREIGNTY_RESTORED // <8>]`;
    
    // Clipboard
    const el = document.createElement('textarea');
    el.value = text;
    document.body.appendChild(el);
    el.select();
    document.execCommand('copy');
    document.body.removeChild(el);

    // Download
    const blob = new Blob([text], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Inversion_Protocol_${new Date().getTime()}.txt`;
    document.body.appendChild(a);
    a.click();
    window.URL.revokeObjectURL(url);
    document.body.removeChild(a);

    setIsExported(true);
    setTimeout(() => setIsExported(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#020408] text-slate-300 font-serif p-4 md:p-12 overflow-x-hidden">
      <style dangerouslySetInnerHTML={{ __html: `
        @import url('https://fonts.googleapis.com/css2?family=Crimson+Pro:ital,wght@0,200..900;1,200..900&family=Inter:wght@400;700;900&display=swap');
        .font-serif { font-family: 'Crimson Pro', serif; }
        .font-sans { font-family: 'Inter', sans-serif; }
      `}} />

      <div className="max-w-5xl mx-auto">
        <header className="mb-16 border-b border-slate-800 pb-8 animate-in slide-in-from-top duration-700">
          <div className="flex items-center gap-3 text-indigo-400 mb-4">
            <ArrowRightLeft size={18} />
            <span className="text-[10px] font-sans font-black tracking-[0.5em] uppercase">Vessel Control // IO-INVERSION</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-white italic">
            Inversion <span className="text-indigo-500 not-italic font-black">Protocol</span>
          </h1>
          <p className="mt-4 text-xl text-slate-500 italic">
            "Do you have to let it linger? Invert the urge, reclaim the lead."
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Progress Sidebar */}
          <nav className="flex flex-col gap-3">
            {steps.map((step, idx) => (
              <button
                key={step.key}
                onClick={() => setActiveStep(idx)}
                className={`flex items-center gap-4 p-5 rounded-[2.5rem] border transition-all duration-500 text-left ${
                  activeStep === idx 
                  ? 'bg-indigo-950/20 border-indigo-500/50 text-white shadow-lg' 
                  : 'bg-transparent border-slate-900 text-slate-600 hover:border-slate-800'
                }`}
              >
                <span className={`text-xl font-black font-sans transition-opacity ${activeStep === idx ? 'opacity-100 text-indigo-500' : 'opacity-20'}`}>
                  {step.key}
                </span>
                <div className="flex-1">
                  <div className="text-[10px] font-sans font-black uppercase tracking-widest">{step.title}</div>
                  {responses[step.key] && <div className="h-0.5 w-full bg-indigo-500 mt-1 rounded-full" />}
                </div>
              </button>
            ))}
            
            <button 
              onClick={exportInversion}
              className={`mt-8 flex flex-col items-center justify-center gap-2 p-6 rounded-[2.5rem] border transition-all duration-700 uppercase font-sans font-black tracking-widest text-[10px] ${
                isExported ? 'bg-indigo-600 text-indigo-950 border-indigo-400' : 'bg-slate-900 border-slate-800 text-indigo-500 hover:border-indigo-500'
              }`}
            >
              {isExported ? <Check size={20} /> : <RefreshCw size={20} />}
              {isExported ? "Signal Inverted" : "Export Inversion"}
            </button>
          </nav>

          {/* Editor Terminal */}
          <main className="lg:col-span-3">
            <div className="bg-slate-900/30 backdrop-blur-xl border border-slate-800 rounded-[3.5rem] p-8 md:p-14 shadow-2xl relative min-h-[550px] flex flex-col transition-all">
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-3 opacity-50">
                  {steps[activeStep].icon}
                  <span className="text-[10px] font-sans font-black uppercase tracking-widest">{steps[activeStep].subtitle}</span>
                </div>
                <div className="h-1 flex-1 mx-8 bg-slate-800 rounded-full overflow-hidden">
                   <div className="h-full bg-indigo-500 transition-all duration-1000" style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }} />
                </div>
              </div>

              <div className="flex-1 space-y-10 animate-in fade-in duration-500" key={activeStep}>
                <h3 className="text-3xl md:text-4xl text-white italic font-light leading-snug">
                  {steps[activeStep].prompt}
                </h3>
                
                <textarea 
                  value={responses[steps[activeStep].key]}
                  onChange={handleInputChange}
                  placeholder={steps[activeStep].placeholder}
                  className="w-full h-56 bg-slate-950/40 border border-slate-800 rounded-[2.5rem] p-8 text-xl text-slate-200 placeholder:text-slate-800 focus:outline-none focus:border-indigo-500/40 transition-all resize-none font-sans"
                />
              </div>

              <div className="mt-12 pt-10 border-t border-slate-800 flex justify-between items-center">
                <button 
                  onClick={() => setActiveStep(prev => Math.max(0, prev - 1))}
                  disabled={activeStep === 0}
                  className="p-4 text-slate-700 hover:text-white disabled:opacity-0 transition-all"
                >
                  <RotateCcw size={28} />
                </button>
                <button 
                  onClick={() => setActiveStep(prev => Math.min(steps.length - 1, prev + 1))}
                  disabled={activeStep === steps.length - 1}
                  className="flex items-center gap-4 px-10 py-5 bg-indigo-600 text-indigo-950 rounded-3xl font-black font-sans uppercase text-xs tracking-[0.3em] hover:bg-indigo-500 transition-all disabled:opacity-30 grayscale hover:grayscale-0"
                >
                  Analyze Urge <ArrowRightLeft size={18} />
                </button>
              </div>
            </div>

            {/* Sovereign Affirmation */}
            <div className="mt-8 p-10 bg-indigo-950/10 border border-indigo-900/20 rounded-[3rem] flex gap-6 items-start">
              <div className="p-4 bg-indigo-900/20 rounded-2xl text-indigo-500">
                <Flame size={24} />
              </div>
              <div>
                <h4 className="text-[10px] font-sans font-black uppercase tracking-[0.4em] text-indigo-500 mb-2">The Inversion Mantra</h4>
                <p className="text-lg italic text-slate-400 leading-relaxed">
                  "If the urge creates static, the action must create clarity. I am the Lead Engineer; 
                  I do not let the feeling linger when the facts point to the shore."
                </p>
              </div>
            </div>
          </main>
        </div>

        <footer className="mt-32 pt-12 border-t border-slate-900 flex justify-between items-center text-[10px] font-sans font-bold tracking-[0.5em] text-slate-700 uppercase">
          <div className="flex items-center gap-6">
            <span>MAR-10-INVERSION</span>
            <span className="w-1 h-1 bg-slate-800 rounded-full" />
            <span>Opposite Action Protocol</span>
          </div>
          <div className="flex items-center gap-3">
             <Wind size={14} />
             <span>Status: Sovereign</span>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;