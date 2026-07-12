import { useState, useEffect, useRef } from 'react';

const downloadUrl = 'https://drive.google.com/file/d/1CxDemO-NpmRkMxbfGS27hP0ZVpinlEaG/view?usp=sharing';

function useTypewriter(text: string, speed = 38, startDelay = 600) {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDisplayed('');
    setDone(false);
    let timeoutId: number;
    let intervalId: number;

    timeoutId = setTimeout(() => {
      let i = 0;
      intervalId = window.setInterval(() => {
        i++;
        setDisplayed(text.substring(0, i));
        if (i === text.length) {
          clearInterval(intervalId);
          setDone(true);
        }
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(timeoutId);
      clearInterval(intervalId);
    };
  }, [text, speed, startDelay]);

  return { displayed, done };
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pillsVisible, setPillsVisible] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const { displayed, done } = useTypewriter("An offline-first meeting capture, transcription, and action item validation workspace for fast-paced developer teams.", 38, 600);

  // Mouse scrub logic
  useEffect(() => {
    let prevX = 0;
    let seeking = false;
    let queuedSeekTime: number | null = null;

    const handleMouseMove = (e: MouseEvent) => {
      if (!videoRef.current || isNaN(videoRef.current.duration)) {
        prevX = e.clientX;
        return;
      }
      
      const delta = e.clientX - prevX;
      prevX = e.clientX;
      
      if (delta === 0) return;

      const video = videoRef.current;
      const sensitivity = 0.8;
      const offset = (delta / window.innerWidth) * sensitivity * video.duration;
      let targetTime = video.currentTime + offset;
      
      targetTime = Math.max(0, Math.min(targetTime, video.duration));

      if (seeking) {
        queuedSeekTime = targetTime;
      } else {
        seeking = true;
        video.currentTime = targetTime;
      }
    };

    const handleSeeked = () => {
      if (queuedSeekTime !== null && videoRef.current) {
        const nextTime = queuedSeekTime;
        queuedSeekTime = null;
        seeking = true;
        videoRef.current.currentTime = nextTime;
      } else {
        seeking = false;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    if (videoRef.current) {
      videoRef.current.addEventListener('seeked', handleSeeked);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (videoRef.current) {
        videoRef.current.removeEventListener('seeked', handleSeeked);
      }
    };
  }, []);

  // Pills appearance
  useEffect(() => {
    const t = setTimeout(() => setPillsVisible(true), 400);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="relative w-full min-h-screen text-black select-none font-body bg-canvas">
      {/* Fixed Background Video */}
      <video 
        ref={videoRef}
        id="bg-video" 
        className="fixed inset-0 w-full h-full object-cover z-0 pointer-events-none" 
        style={{ objectPosition: '70% center' }} 
        muted 
        playsInline 
        preload="auto"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4" type="video/mp4" />
      </video>
      
      {/* Gradient Overlay to blend with UI */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#15161A]/90 via-[#15161A]/60 to-transparent z-10 pointer-events-none"></div>

      {/* Navbar */}
      <header className="fixed top-0 left-0 w-full landing-container-padding py-5 flex justify-between items-center z-30 bg-black/20 backdrop-blur-md border-b border-white/10">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src="/nexus-logo.jpeg" alt="Nexus Logo" className="h-8 object-contain" />
          <span className="text-[26px] sm:text-[32px] font-heading tracking-tight text-white font-bold select-none">Nexus AI®</span>
          <span className="text-[30px] sm:text-[36px] text-white select-none font-bold tracking-tighter" style={{ letterSpacing: '-0.02em' }}>✳︎</span>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center text-[28px] text-white font-normal">
          <a href="#docs" className="hover:opacity-60 transition-opacity">Docs</a><span className="mx-1 select-none">, </span>
          <a href="#features" className="hover:opacity-60 transition-opacity">Features</a><span className="mx-1 select-none">, </span>
          <a href="#security" className="hover:opacity-60 transition-opacity">Security</a><span className="mx-1 select-none">, </span>
          <a href="#integrations" className="hover:opacity-60 transition-opacity">Integrations</a>
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-6">
          <button onClick={() => setIsDarkMode(!isDarkMode)} className="text-white hover:text-[#cc785c] transition-colors" title="Toggle Theme">
            {isDarkMode ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
            )}
          </button>
          <a href={downloadUrl} className="text-[18px] text-white font-medium bg-[#cc785c] hover:bg-[#a9583e] px-6 py-2 rounded-full transition-colors">Download Now</a>
        </div>

        {/* Mobile Hamburger */}
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] w-8 h-8 z-40 bg-transparent border-none cursor-pointer"
        >
          <span className={`w-6 h-[2px] bg-white transition-all duration-300 transform origin-center ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`}></span>
          <span className={`w-6 h-[2px] bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`w-6 h-[2px] bg-white transition-all duration-300 transform origin-center ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`}></span>
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-black/95 backdrop-blur-sm flex flex-col justify-center items-start px-12 gap-8 z-20 transition-all duration-300 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      >
        <a href="#docs" onClick={() => setMenuOpen(false)} className="text-[32px] font-medium text-white">Docs</a>
        <a href="#features" onClick={() => setMenuOpen(false)} className="text-[32px] font-medium text-white">Features</a>
        <a href="#security" onClick={() => setMenuOpen(false)} className="text-[32px] font-medium text-white">Security</a>
        <a href="#integrations" onClick={() => setMenuOpen(false)} className="text-[32px] font-medium text-white">Integrations</a>
        <div className="h-px bg-white/10 w-full max-w-[600px] my-6"></div>
        <a href={downloadUrl} onClick={() => setMenuOpen(false)} className="text-[32px] font-medium text-white underline">Download</a>
      </div>

      {/* Scrollable Container */}
      <div className="absolute inset-0 overflow-y-auto z-10 flex flex-col justify-between scroll-smooth" id="landing-scroll-container">
        {/* Hero Screen */}
        <section className="w-full min-h-screen flex flex-col justify-end md:justify-center pb-32 md:pb-0 landing-container-padding overflow-hidden relative">
          <div className="max-w-xl relative z-10 flex flex-col mt-36 sm:mt-48 mb-20">
            
            <div className="pointer-events-none select-none mb-5 sm:mb-6 text-white blur-[1px]" style={{ fontSize: 'clamp(18px, 4vw, 26px)', lineHeight: 1.3, fontWeight: 400 }}>
              Welcome to Nexus,<br/>The Local-First AI Meeting Workspace
            </div>

            {/* Typewriter Text */}
            <p className="text-white mb-5 sm:mb-6 font-normal min-h-[54px] relative" style={{ fontSize: 'clamp(18px, 4vw, 26px)', lineHeight: 1.35, fontWeight: 400 }}>
              {displayed}
              {!done && (
                <span className="inline-block w-[2px] h-[1.1em] bg-white align-middle ml-[2px]" style={{ animation: 'blink 1s step-end infinite' }}></span>
              )}
            </p>
            <style>{`
              @keyframes blink {
                0%, 100% { opacity: 1; }
                50% { opacity: 0; }
              }
            `}</style>

            {/* Action Pill Buttons */}
            <div className={`flex flex-wrap gap-x-4 gap-y-4 transition-all duration-400 ease-out ${pillsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[8px]'}`}>
              <button className="landing-pill">Mastra + Ollama Workflow</button>
              <button className="landing-pill">Adversarial Validation</button>
              <button className="landing-pill">Qdrant Vector DB</button>
              <button className="landing-pill">RBAC Security</button>
              
              <div className="flex flex-wrap items-center gap-4 mt-2 w-full">
                <span className="text-white/80 text-[15px]">Reach us:</span>
                <button onClick={() => navigator.clipboard.writeText('jagadeshwar2014@gmail.com')} className="inline-flex items-center justify-center bg-transparent text-white border border-white/50 rounded-full text-[13px] sm:text-[14px] px-4 py-[0.3em] whitespace-nowrap gap-2 hover:bg-white hover:text-black transition-colors duration-200">
                  <span>jagadeshwar2014@gmail.com</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                </button>
                <button onClick={() => navigator.clipboard.writeText('shyamyemukaofficial@gmail.com')} className="inline-flex items-center justify-center bg-transparent text-white border border-white/50 rounded-full text-[13px] sm:text-[14px] px-4 py-[0.3em] whitespace-nowrap gap-2 hover:bg-white hover:text-black transition-colors duration-200">
                  <span>shyamyemukaofficial@gmail.com</span>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                </button>
              </div>
            </div>

            {/* Download CTA */}
            <div className={`mt-8 transition-all duration-500 ease-out delay-150 ${pillsVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[8px]'}`}>
              <a href={downloadUrl} className="inline-flex items-center justify-center bg-white text-black rounded-full font-medium px-8 py-3.5 hover:bg-gray-200 transition-colors text-lg w-fit">
                Download Nexus Console
              </a>
            </div>
          </div>
        </section>

        {/* Docs / Quick Start section */}
        <section id="docs" className="w-full min-h-screen flex flex-col justify-center py-24 landing-container-padding bg-transparent relative z-10 border-t border-white/10">
          <div className="max-w-5xl mx-auto w-full">
            <div className="mb-20 subsystems-title-gap">
              <span className="text-[18px] sm:text-[20px] font-bold tracking-widest text-primary uppercase">Documentation</span>
              <h2 className="text-5xl sm:text-6xl font-heading tracking-tight mt-2 font-bold text-white mb-6">System Architecture & Quick Start</h2>
              <p className="text-gray-300 text-lg leading-relaxed mt-4 max-w-2xl">Nexus uses local and cloud AI orchestration to capture meetings, generate transcripts, and organize commitments.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="bg-black/40 backdrop-blur-2xl rounded-xl p-8 border border-white/10 hover:border-primary/50 transition-all duration-300">
                <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">Installation</h3>
                <ol className="list-decimal list-inside text-gray-300 space-y-4 font-body">
                  <li>Clone repository and <code className="bg-white/10 px-2 py-1 rounded text-primary">npm install</code></li>
                  <li>Setup PostgreSQL schema: <code className="bg-white/10 px-2 py-1 rounded text-primary">npx prisma db push</code></li>
                  <li>Start Ollama daemon: <code className="bg-white/10 px-2 py-1 rounded text-primary">ollama serve</code></li>
                  <li>Pull models: <code className="bg-white/10 px-2 py-1 rounded text-primary">ollama pull gpt-oss:20b-cloud</code></li>
                  <li>Start app: <code className="bg-white/10 px-2 py-1 rounded text-primary">npm run electron:dev</code></li>
                </ol>
              </div>
              <div className="bg-black/40 backdrop-blur-2xl rounded-xl p-8 border border-white/10 hover:border-primary/50 transition-all duration-300">
                <h3 className="text-3xl font-bold text-white mb-6 tracking-tight">Architecture Flow</h3>
                <ul className="text-gray-300 space-y-4 font-body">
                  <li className="flex items-center gap-3"><span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold">1</span> Deepgram / Whisper Transcription</li>
                  <li className="flex items-center gap-3"><span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold">2</span> Mastra Workflow Pipeline</li>
                  <li className="flex items-center gap-3"><span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold">3</span> Local Ollama LLM Extraction</li>
                  <li className="flex items-center gap-3"><span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold">4</span> Adversarial Auditor Check</li>
                  <li className="flex items-center gap-3"><span className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-sm font-bold">5</span> PostgreSQL & Qdrant Storage</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Slide 2: Tech Stack Integration section */}
        <section id="integrations" className="w-full min-h-screen flex flex-col justify-center py-24 landing-container-padding bg-transparent relative z-10 border-t border-white/10">
          <div className="max-w-5xl mx-auto w-full">
            <div className="mb-20 subsystems-title-gap">
              <span className="text-[18px] sm:text-[20px] font-bold tracking-widest text-primary uppercase">Integration Layer</span>
              <h2 className="text-5xl sm:text-6xl font-heading tracking-tight mt-2 font-bold text-white mb-6">Core Intelligent Subsystems</h2>
              <p className="text-gray-300 text-lg leading-relaxed mt-4 max-w-2xl">Nexus couples state-of-the-art vector memory, security safeguards, and agentic workflows to deliver production-grade meeting intelligence.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 subsystems-grid-gap pl-4 sm:pl-8">
              {/* Mastra */}
              <div className="border border-white/10 rounded-xl p-8 bg-black/40 backdrop-blur-2xl shadow-sm flex flex-col justify-between hover:border-primary/50 transition-all duration-300 min-h-[300px]">
                <div>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                    <span className="text-primary font-bold text-xl">M</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-3 tracking-tight font-body">Mastra Orchestration</h3>
                  <p className="text-[15px] text-gray-300 leading-relaxed font-body">Mastra orchestrates our multi-agent workflows, managing transcript summaries, action item extraction, and commitment verification.</p>
                </div>
                <div className="mt-8 text-xs font-mono font-semibold tracking-wider text-primary bg-primary/5 px-3 py-1.5 rounded-md w-fit">
                  Active Workflow Node
                </div>
              </div>

              {/* Qdrant */}
              <div className="border border-white/10 rounded-xl p-8 bg-black/40 backdrop-blur-2xl shadow-sm flex flex-col justify-between hover:border-indigo-500/50 transition-all duration-300 min-h-[300px]">
                <div>
                  <div className="w-12 h-12 rounded-full bg-indigo-500/10 flex items-center justify-center mb-6">
                    <span className="text-indigo-500 font-bold text-xl">Q</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-3 tracking-tight font-body">Qdrant Vector DB</h3>
                  <p className="text-[15px] text-gray-300 leading-relaxed font-body">Qdrant powers high-performance semantic search, indexing meeting memories for sub-millisecond context retrieval.</p>
                </div>
                <div className="mt-8 text-xs font-mono font-semibold tracking-wider text-indigo-500 bg-indigo-500/5 px-3 py-1.5 rounded-md w-fit">
                  Integrated Memory Store
                </div>
              </div>

              {/* Enkrypt AI */}
              <div className="border border-white/10 rounded-xl p-8 bg-black/40 backdrop-blur-2xl shadow-sm flex flex-col justify-between hover:border-emerald-500/50 transition-all duration-300 min-h-[300px]">
                <div>
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mb-6">
                    <span className="text-emerald-500 font-bold text-xl">E</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-3 tracking-tight font-body">Enkrypt AI Safety</h3>
                  <p className="text-[15px] text-gray-300 leading-relaxed font-body">Enkrypt AI secures all LLM interactions, validating outputs to prevent hallucinations and compliance violations.</p>
                </div>
                <div className="mt-8 text-xs font-mono font-semibold tracking-wider text-emerald-500 bg-emerald-500/5 px-3 py-1.5 rounded-md w-fit">
                  Security Compliance Guard
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Slide 3: Problems vs Differences section */}
        <section id="features" className="w-full min-h-screen flex flex-col justify-center py-24 landing-container-padding bg-transparent relative z-10 border-t border-white/10">
          <div className="max-w-5xl mx-auto w-full">
            <div className="mb-20 text-center">
              <span className="text-[18px] sm:text-[20px] font-bold tracking-widest text-primary uppercase">The Paradigm Shift</span>
              <h2 className="text-6xl sm:text-7xl font-heading tracking-tight mt-2 font-bold text-white">What Makes Nexus Different?</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 pl-4 sm:pl-8">
              {/* Left Column: Existing Problems */}
              <div className="flex flex-col gap-8">
                <h3 className="text-4xl font-bold text-red-500 flex items-center gap-3 border-b border-red-500/10 pb-4">
                  <span>✕</span> Existing Problems
                </h3>
                <ul className="flex flex-col gap-6">
                  <li className="flex gap-4">
                    <span className="text-red-500 font-bold text-2xl">•</span>
                    <div>
                      <h4 className="font-bold text-white text-xl">Clunky, Fragmented Tooling</h4>
                      <p className="text-[16px] text-gray-300 mt-2 leading-relaxed font-body font-normal">Teams scramble between transcription tools, note apps, and task managers, fracturing vital context.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-red-500 font-bold text-2xl">•</span>
                    <div>
                      <h4 className="font-bold text-white text-xl">Security & Compliance Hazards</h4>
                      <p className="text-[16px] text-gray-300 mt-2 leading-relaxed font-body font-normal">Uploading private client discussions to external clouds risks PII leakage and violates data policies.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-red-500 font-bold text-2xl">•</span>
                    <div>
                      <h4 className="font-bold text-white text-xl">Hallucinations & Idle Tasks</h4>
                      <p className="text-[16px] text-gray-300 mt-2 leading-relaxed font-body font-normal">Generic summaries invent facts while key commitments fade into forgotten text files.</p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Right Column: What's New */}
              <div className="flex flex-col gap-8">
                <h3 className="text-4xl font-bold text-emerald-500 flex items-center gap-3 border-b border-emerald-500/10 pb-4">
                  <span>✓</span> What's New in Nexus
                </h3>
                <ul className="flex flex-col gap-6">
                  <li className="flex gap-4">
                    <span className="text-emerald-500 font-bold text-2xl">•</span>
                    <div>
                      <h4 className="font-bold text-white text-xl">Unified Offline-First Node</h4>
                      <p className="text-[16px] text-gray-300 mt-2 leading-relaxed font-body font-normal">Mastra coordinates local pipelines, synchronizing all actions, documents, and transcripts under one roof.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-emerald-500 font-bold text-2xl">•</span>
                    <div>
                      <h4 className="font-bold text-white text-xl">Trust-Metered Security Screening</h4>
                      <p className="text-[16px] text-gray-300 mt-2 leading-relaxed font-body font-normal">Enkrypt AI screens all inputs and outputs for PII leaks, compliance, and hallucination alerts instantly.</p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-emerald-500 font-bold text-2xl">•</span>
                    <div>
                      <h4 className="font-bold text-white text-xl">Automated Commitment Court</h4>
                      <p className="text-[16px] text-gray-300 mt-2 leading-relaxed font-body font-normal">An accountable verification workflow extracts, monitors, and validates commitments automatically.</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>


          </div>
        </section>

        {/* Security section */}
        <section id="security" className="mt-32 pt-24 border-t border-white/10 w-full landing-container-padding">
          <div className="max-w-5xl mx-auto w-full">
            <div className="mb-20 text-center">
              <span className="text-[18px] sm:text-[20px] font-bold tracking-widest text-emerald-500 uppercase">Trust & Privacy</span>
              <h2 className="text-5xl sm:text-6xl font-heading tracking-tight mt-2 font-bold text-white mb-6">Enterprise-Grade Security</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              <div className="border border-white/10 rounded-xl p-8 bg-black/40 backdrop-blur-2xl shadow-sm hover:border-emerald-500/50 transition-all duration-300">
                <h3 className="text-2xl font-bold text-white mb-3">Role-Based Access Control</h3>
                <p className="text-[16px] text-gray-300 leading-relaxed font-body">Secure Workspace and Settings sections based on strict user roles: EXECUTIVE, LEAD_OWNER, MEMBER, and VIEWER.</p>
              </div>
              <div className="border border-white/10 rounded-xl p-8 bg-black/40 backdrop-blur-2xl shadow-sm hover:border-emerald-500/50 transition-all duration-300">
                <h3 className="text-2xl font-bold text-white mb-3">Local Storage & Retention</h3>
                <p className="text-[16px] text-gray-300 leading-relaxed font-body">Explicit data sovereignty. Raw audio and transcripts saved securely to the local machine with automated background cleanup based on user-defined policies.</p>
              </div>
              <div className="border border-white/10 rounded-xl p-8 bg-black/40 backdrop-blur-2xl shadow-sm hover:border-emerald-500/50 transition-all duration-300">
                <h3 className="text-2xl font-bold text-white mb-3">Adversarial Validation Gate</h3>
                <p className="text-[16px] text-gray-300 leading-relaxed font-body">Local dual-model cross-check validates draft commitments against literal transcripts to flag hallucinations and unconfirmed assertions instantly.</p>
              </div>
              <div className="border border-white/10 rounded-xl p-8 bg-black/40 backdrop-blur-2xl shadow-sm hover:border-emerald-500/50 transition-all duration-300">
                <h3 className="text-2xl font-bold text-white mb-3">Activity Transparency</h3>
                <p className="text-[16px] text-gray-300 leading-relaxed font-body">Real-time pipeline progression logs visually integrated into the UI for complete auditability of the extraction process.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience CTA */}
        <section className="mt-32 mb-24 text-center px-5 border-t border-white/10 pt-24">
          <h3 className="text-3xl sm:text-4xl font-heading font-semibold text-white mb-6">Experience the Nexus AI intelligence console today.</h3>
          <div className="mt-8 flex justify-center gap-6">
            <a href={downloadUrl} className="landing-auth-btn-primary">
              Download Now
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="w-full py-10 text-center text-sm sm:text-base text-gray-400 relative z-10 bg-transparent border-t border-white/10">
          <p>© 2026 Nexus AI® Console. All rights reserved. Powered by Mastra, Qdrant, and Enkrypt AI.</p>
        </footer>
      </div>
    </div>
  );
}
