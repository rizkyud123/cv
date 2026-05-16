import React, { useState, useEffect, useRef } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  ExternalLink, 
  Code, 
  Database, 
  Layout, 
  Award, 
  Briefcase, 
  GraduationCap, 
  ShieldCheck, 
  CheckCircle2,
  ChevronRight,
  User,
  MapPin,
  Cpu,
  BarChart3,
  Send,
  Download,
  MessageSquare,
  X,
  Languages,
  Zap,
  Star
} from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { getFirestore, collection, addDoc } from 'firebase/firestore';

const App = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { role: 'assistant', text: 'Halo! Saya asisten AI Rizki. Ada yang ingin Anda tanyakan tentang kualifikasinya?' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);

  // Profile Data
  const profileData = {
    name: "Rizki Wahyudi, S.Kom",
    title: "IT Professional & Data Analyst",
    location: "Lombok Barat, Nusa Tenggara Barat",
    email: "rizkywahyudi635@gmail.com",
    phone: "087851385324",
    linkedin: "linkedin.com/in/rizky-wahyudi-5019991ba",
    summary: "Sarjana Komputer dengan pengalaman lebih dari 3 tahun sebagai praktisi IT di sektor kesehatan publik. Ahli dalam manajemen sistem informasi kesehatan (P-Care, SatuSehat) dan pengembangan aplikasi berbasis data menggunakan Python (Streamlit) serta back-end JavaScript. Teruji memiliki ketelitian tinggi (Attention to Detail) dan penguasaan infrastruktur cloud (AWS/Fabric).",
    stats: [
      { label: "IPK", value: "3.23 / 4.00", icon: <BarChart3 size={16}/> },
      { label: "Pengalaman", value: "3+ Tahun", icon: <Briefcase size={16}/> },
      { label: "Ketelitian", value: "Good (Kalibrr)", icon: <Zap size={16}/> },
      { label: "Bahasa", value: "Ind/Eng", icon: <Languages size={16}/> }
    ]
  };

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory]);

  const handleSendMessage = async () => {
    if (!chatInput.trim()) return;

    const userMessage = chatInput;
    setChatHistory(prev => [...prev, { role: 'user', text: userMessage }]);
    setChatInput('');
    setIsTyping(true);

    // Prompt for Gemini
    const systemPrompt = `Anda adalah asisten AI profesional untuk Rizki Wahyudi, S.Kom. 
    Gunakan data berikut untuk menjawab:
    - Pendidikan: S.Kom Teknologi Informasi, Univ Bumigora (IPK 3.23).
    - Pengalaman: IT Staff di Puskesmas Sedau (P-Care, SatuSehat), Data Analyst Intern di PT Air Minum Giri Menang.
    - Skill: Python, JS, SQL, AWS, MS Fabric, Machine Learning.
    - Projek: Dashboard Analisa HR, Aplikasi Barjas.
    Jawablah dengan sopan, singkat, dan berikan kesan profesional untuk HRD.`;

    try {
      const apiKey = ""; // Environment provided
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `User query: ${userMessage}` }] }],
          systemInstruction: { parts: [{ text: systemPrompt }] }
        })
      });

      const result = await response.json();
      const aiText = result.candidates?.[0]?.content?.parts?.[0]?.text || "Maaf, saya sedang mengalami kendala teknis. Silakan hubungi Rizki langsung via email.";
      setChatHistory(prev => [...prev, { role: 'assistant', text: aiText }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { role: 'assistant', text: "Terjadi kesalahan saat menghubungi asisten AI." }]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleDownload = () => {
    // Mock download action
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#050816] text-slate-200 font-sans selection:bg-cyan-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#050816]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="size-10 bg-gradient-to-tr from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center font-bold text-white shadow-lg shadow-cyan-500/20 group-hover:rotate-12 transition-transform">
              RW
            </div>
            <span className="text-lg font-bold tracking-tight hidden sm:block">Rizki Wahyudi</span>
          </div>
          <div className="hidden lg:flex items-center gap-10 text-sm font-medium text-slate-400">
            <a href="#about" className="hover:text-cyan-400 transition-colors">Profil</a>
            <a href="#experience" className="hover:text-cyan-400 transition-colors">Pengalaman</a>
            <a href="#projects" className="hover:text-cyan-400 transition-colors">Portofolio</a>
            <a href="#contact" className="hover:text-cyan-400 transition-colors">Kontak</a>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={handleDownload}
              className="hidden md:flex items-center gap-2 px-4 py-2 border border-white/10 rounded-xl text-sm font-medium hover:bg-white/5 transition-all active:scale-95"
            >
              <Download size={16} /> CV PDF
            </button>
            <button className="bg-cyan-600 hover:bg-cyan-500 text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all shadow-xl shadow-cyan-900/20 active:scale-95">
              Hire Me
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="relative pt-40 pb-24 px-6 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-40 -left-20 size-[500px] bg-cyan-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-80 -right-20 size-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16 items-start relative z-10">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
              <span className="size-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-xs font-bold text-slate-300 uppercase tracking-[0.2em]">Available for New Roles</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-extrabold text-white leading-tight tracking-tight">
              Bridging Tech & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Public Health</span> Efficiency.
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed max-w-2xl font-light">
              Saya adalah <span className="text-white font-medium italic underline decoration-cyan-500/50">Sarjana Komputer</span> yang mendedikasikan keahlian IT untuk mengoptimalkan sektor kesehatan publik melalui analisis data dan infrastruktur digital yang aman.
            </p>
            
            <div className="flex flex-wrap gap-6 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="size-12 rounded-full border-4 border-[#050816] bg-slate-800 flex items-center justify-center">
                    <User size={20} className="text-slate-400"/>
                  </div>
                ))}
                <div className="size-12 rounded-full border-4 border-[#050816] bg-cyan-600 flex items-center justify-center text-[10px] font-bold text-white">
                  +10K
                </div>
              </div>
              <div>
                <p className="text-white font-bold text-lg">Trust & Security</p>
                <p className="text-slate-500 text-sm">Menangani data pasien di tingkat kabupaten.</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {profileData.stats.map((stat, idx) => (
              <div key={idx} className="group bg-white/5 border border-white/10 p-8 rounded-[2rem] hover:bg-white/[0.08] hover:border-cyan-500/30 transition-all duration-300">
                <div className="size-10 bg-white/5 rounded-xl flex items-center justify-center mb-4 text-cyan-400 group-hover:bg-cyan-500 group-hover:text-white transition-all">
                  {stat.icon}
                </div>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                <p className="text-2xl font-bold text-white">{stat.value}</p>
              </div>
            ))}
            <div className="col-span-2 bg-gradient-to-br from-indigo-600 to-cyan-600 p-10 rounded-[2.5rem] relative overflow-hidden group">
              <div className="relative z-10 space-y-4">
                <div className="bg-white/20 w-fit p-3 rounded-2xl backdrop-blur-md">
                  <Star className="text-white fill-white" size={24}/>
                </div>
                <h3 className="text-2xl font-bold text-white leading-snug">Berorientasi pada<br/>Hasil & Ketelitian</h3>
                <p className="text-white/80 text-sm max-w-xs leading-relaxed">Teruji oleh Kalibrr dan Dicoding dengan rekam jejak implementasi rekam medis elektronik yang sukses.</p>
              </div>
              <div className="absolute top-0 right-0 p-8">
                <ChevronRight className="text-white/20 size-24 group-hover:translate-x-4 transition-transform"/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience & Timeline */}
      <section id="experience" className="py-24 px-6 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-bold text-white tracking-tight">Karier Profesional</h2>
            <p className="text-slate-500">Dedikasi dalam transformasi digital sektor kesehatan.</p>
          </div>
          <div className="space-y-16">
            {[
              {
                title: "IT Staff",
                org: "UPT Puskesmas Sedau - Kab. Lombok Barat",
                date: "Jan 2023 - Des 2025",
                skills: ["BPJS P-Care", "SatuSehat", "Data Privacy"],
                items: [
                  "Integrasi platform SatuSehat untuk standarisasi rekam medis nasional.",
                  "Manajemen privasi data pasien untuk mencegah kebocoran informasi sensitif.",
                  "Pemeliharaan infrastruktur jaringan layanan kesehatan primer."
                ]
              },
              {
                title: "Data Analyst Internship",
                org: "PT Air Minum Giri Menang",
                date: "Jun 2022 - Okt 2022",
                skills: ["Data Cleaning", "Trend Analysis", "Reporting"],
                items: [
                  "Menganalisis data operasional untuk efisiensi distribusi air.",
                  "Membangun laporan bulanan performa yang akurat untuk manajemen."
                ]
              }
            ].map((exp, idx) => (
              <div key={idx} className="relative pl-12 border-l border-white/10 group pb-4">
                <div className="absolute -left-[13px] top-0 size-6 bg-[#050816] border-2 border-cyan-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <div className="size-2 bg-cyan-500 rounded-full group-hover:animate-ping" />
                </div>
                <div className="space-y-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors">{exp.title}</h3>
                    <span className="text-sm font-mono text-slate-500 bg-white/5 px-3 py-1 rounded-full">{exp.date}</span>
                  </div>
                  <p className="text-cyan-500 font-semibold">{exp.org}</p>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map(s => <span key={s} className="text-[10px] font-bold uppercase tracking-widest text-slate-500 border border-white/10 px-2 py-0.5 rounded-md">{s}</span>)}
                  </div>
                  <ul className="grid gap-3">
                    {exp.items.map((item, i) => (
                      <li key={i} className="text-slate-400 flex gap-4 text-sm leading-relaxed">
                        <CheckCircle2 size={16} className="text-cyan-600 shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Tools */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-white">Tech Stack & Mastery</h2>
              <p className="text-slate-400">Kombinasi keahlian pemrograman, analisis data, dan tools produktivitas.</p>
            </div>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                cat: "Programming & Data", 
                icon: <Code />, 
                list: ["Python", "JavaScript", "SQL", "Machine Learning", "Streamlit", "Node.js"] 
              },
              { 
                cat: "Cloud & Analytics", 
                icon: <Database />, 
                list: ["MS Fabric", "AWS", "Power BI", "Excel Advanced", "Tableau", "Big Data"] 
              },
              { 
                cat: "Languages & Others", 
                icon: <Languages />, 
                list: ["English (Professional)", "Indonesian (Native)", "Attention to Detail", "Public Speaking"] 
              }
            ].map((col, idx) => (
              <div key={idx} className="bg-white/5 border border-white/10 p-10 rounded-[2.5rem] hover:bg-white/[0.07] transition-all">
                <div className="size-12 bg-cyan-600/20 text-cyan-400 rounded-2xl flex items-center justify-center mb-8">
                  {col.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-6 tracking-tight">{col.cat}</h3>
                <div className="flex flex-wrap gap-3">
                  {col.list.map(skill => (
                    <span key={skill} className="bg-[#050816] text-slate-300 px-4 py-2 rounded-xl text-xs font-medium border border-white/5 hover:border-cyan-500/50 transition-all">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Floating AI Chatbot */}
      <div className="fixed bottom-8 right-8 z-[100]">
        {!isChatOpen ? (
          <button 
            onClick={() => setIsChatOpen(true)}
            className="group relative flex items-center gap-3 bg-cyan-600 hover:bg-cyan-500 text-white pl-6 pr-4 py-4 rounded-full shadow-2xl shadow-cyan-900/50 transition-all transform hover:scale-105 active:scale-95"
          >
            <span className="font-bold text-sm tracking-tight">Ask my AI Assistant</span>
            <div className="size-10 bg-white/20 rounded-full flex items-center justify-center">
              <MessageSquare size={20} />
            </div>
            <div className="absolute -top-1 -right-1 size-4 bg-red-500 rounded-full border-2 border-[#050816] animate-bounce" />
          </button>
        ) : (
          <div className="w-[380px] bg-[#0c1229] border border-white/10 rounded-[2rem] shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom-10">
            {/* Chat Header */}
            <div className="bg-gradient-to-r from-cyan-600 to-blue-700 p-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 bg-white/20 rounded-xl flex items-center justify-center text-white">
                  <Cpu size={24} />
                </div>
                <div>
                  <p className="text-white font-bold text-sm leading-none">Rizki AI Agent</p>
                  <p className="text-cyan-100 text-[10px] mt-1 opacity-80">Powered by Gemini 2.5 Flash</p>
                </div>
              </div>
              <button onClick={() => setIsChatOpen(false)} className="text-white/60 hover:text-white"><X size={20}/></button>
            </div>
            
            {/* Chat Content */}
            <div className="h-[350px] overflow-y-auto p-6 space-y-4 scrollbar-hide">
              {chatHistory.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-sm ${
                    msg.role === 'user' 
                      ? 'bg-cyan-600 text-white rounded-br-none' 
                      : 'bg-white/5 text-slate-300 rounded-bl-none border border-white/5'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 p-4 rounded-2xl rounded-bl-none border border-white/5">
                    <div className="flex gap-1">
                      <div className="size-1.5 bg-cyan-500 rounded-full animate-bounce" />
                      <div className="size-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <div className="size-1.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Chat Input */}
            <div className="p-6 pt-2">
              <div className="relative">
                <input 
                  type="text" 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Keahlian Python Rizki?" 
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:border-cyan-500/50 transition-all pr-12"
                />
                <button 
                  onClick={handleSendMessage}
                  disabled={!chatInput.trim()}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-cyan-500 hover:text-cyan-400 disabled:opacity-30"
                >
                  <Send size={20}/>
                </button>
              </div>
              <p className="text-[10px] text-center text-slate-600 mt-3 italic tracking-wide">
                AI may provide info based on Rizki's verified credentials.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer / Contact */}
      <footer id="contact" className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-bold text-white tracking-tight leading-tight">Mari Bicara Tentang<br/><span className="text-cyan-400">Projek Selanjutnya.</span></h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                Tersedia untuk kolaborasi data analyst, pengembangan web, atau konsultasi IT sektor kesehatan. Jangan ragu untuk menghubungi.
              </p>
              <div className="space-y-4">
                <a href={`mailto:${profileData.email}`} className="flex items-center gap-4 text-xl font-medium text-white hover:text-cyan-400 transition-colors group">
                  <div className="size-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-cyan-600 transition-all">
                    <Mail size={24} />
                  </div>
                  {profileData.email}
                </a>
                <a href={`tel:${profileData.phone}`} className="flex items-center gap-4 text-xl font-medium text-white hover:text-cyan-400 transition-colors group">
                  <div className="size-12 bg-white/5 rounded-2xl flex items-center justify-center group-hover:bg-cyan-600 transition-all">
                    <Phone size={24} />
                  </div>
                  {profileData.phone}
                </a>
              </div>
            </div>
            
            <div className="bg-white/5 border border-white/10 p-10 rounded-[3rem] space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Nama Lengkap</label>
                  <input type="text" placeholder="John Doe" className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500/50" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase">Email</label>
                  <input type="email" placeholder="john@company.com" className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500/50" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase">Pesan</label>
                <textarea rows="4" placeholder="Halo Rizki, kami ingin mendiskusikan..." className="w-full bg-slate-900/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-cyan-500/50" />
              </div>
              <button className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-4 rounded-2xl shadow-xl shadow-cyan-900/20 transition-all active:scale-[0.98]">
                Kirim Pesan Sekarang
              </button>
            </div>
          </div>
          
          <div className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 text-sm">© 2026 Rizki Wahyudi Portfolio. Built with React & AI.</p>
            <div className="flex gap-8">
              <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors">LinkedIn</a>
              <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors">GitHub</a>
              <a href="#" className="text-slate-500 hover:text-cyan-400 transition-colors">Twitter</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;