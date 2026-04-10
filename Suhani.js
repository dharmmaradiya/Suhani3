
import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, Compass, MessageSquare, HelpCircle, 
  ShieldCheck, User, Send, Clock, 
  Award, ChevronRight, Layout, Globe,
  GraduationCap, Book, Lightbulb, CheckCircle2,
  UserCircle, School, GraduationCap as CollegeIcon,
  X, Info, FileText, Headphones, AlertTriangle, TrendingUp, Calendar
} from 'lucide-react';

const App = () => {
  // App States
  const [showSplash, setShowSplash] = useState(true);
  const [isMember, setIsMember] = useState(false);
  const [showThanks, setShowThanks] = useState(false);
  const [userProfile, setUserProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('home');
  const [currentQuote, setCurrentQuote] = useState(0);
  const [activeModal, setActiveModal] = useState(null);
  
  // Forum State
  const [messages, setMessages] = useState([
    { id: 1, sender: "Rohan", text: "What are the best options after Class 10?", type: "received" },
    { id: 2, sender: "Admin", text: "Based on your interest in Science, you should explore Diploma or Group A.", type: "sent" }
  ]);
  const [inputMsg, setInputMsg] = useState("");
  const chatEndRef = useRef(null);

  // Motivational Quotes
  const quotes = [
    "Success is the sum of small efforts repeated day in and day out.",
    "Your education is a dress rehearsal for a life that is yours to lead.",
    "The expert in anything was once a beginner.",
    "Setting goals is the first step in turning the invisible into the visible."
  ];

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    const quoteTimer = setInterval(() => {
      setCurrentQuote((prev) => (prev + 1) % quotes.length);
    }, 4000);
    return () => {
      clearTimeout(timer);
      clearInterval(quoteTimer);
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleProfileSubmit = (data) => {
    setUserProfile(data);
    setShowThanks(true);
    setTimeout(() => {
      setShowThanks(false);
      setIsMember(true);
    }, 3500);
  };

  const sendMessage = () => {
    if (!inputMsg.trim()) return;
    const newMsg = { id: Date.now(), sender: userProfile?.name || "Me", text: inputMsg, type: "sent" };
    setMessages([...messages, newMsg]);
    setInputMsg("");
    // Mock response
    setTimeout(() => {
      setMessages(prev => [...prev, { id: Date.now()+1, sender: "Expert", text: "That's a great question! Let me check.", type: "received" }]);
    }, 1500);
  };

  // 1. Splash Screen
  if (showSplash) {
    return (
      <div className="h-screen bg-indigo-700 flex flex-col items-center justify-center text-white p-4 overflow-hidden">
        <div className="animate-bounce mb-6">
          <GraduationCap size={100} />
        </div>
        <h1 className="text-4xl font-black tracking-tighter mb-2 animate-pulse">StudySphere</h1>
        <p className="opacity-80 font-medium tracking-wide">Your Future, Guided.</p>
      </div>
    );
  }

  // 2. Thank You Screen
  if (showThanks) {
    return (
      <div className="h-screen bg-white flex flex-col items-center justify-center p-6 text-center animate-in fade-in zoom-in duration-500">
        <div className="relative mb-6">
          <div className="absolute inset-0 bg-emerald-400 rounded-full animate-ping opacity-25"></div>
          <div className="relative w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center animate-bounce">
            <CheckCircle2 size={60} />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Congratulations!</h2>
        <p className="text-xl text-indigo-600 font-medium mb-4">You are now a member of StudySphere.</p>
        <p className="text-slate-500">Welcome to the community, {userProfile?.name}!</p>
      </div>
    );
  }

  // 3. Profile Survey
  if (!isMember) {
    return <SurveyScreen onComplete={handleProfileSubmit} />;
  }

  // Modal Component
  const InfoModal = ({ data, onClose }) => (
    <div className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-lg rounded-t-[2.5rem] sm:rounded-[2.5rem] p-8 shadow-2xl animate-in slide-in-from-bottom duration-500">
        <div className="flex justify-between items-start mb-6">
          <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600">
            {data.icon || <Info />}
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={24} className="text-slate-400" />
          </button>
        </div>
        <h3 className="text-2xl font-black text-slate-800 mb-4">{data.title}</h3>
        <div className="text-slate-600 leading-relaxed space-y-4 max-h-[60vh] overflow-y-auto pr-2">
          {data.content}
        </div>
        <button onClick={onClose} className="w-full mt-8 bg-indigo-700 text-white p-4 rounded-2xl font-bold shadow-lg active:scale-95 transition-all">Got it!</button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-24 font-sans transition-all overflow-x-hidden">
      {activeModal && <InfoModal data={activeModal} onClose={() => setActiveModal(null)} />}

      {/* Header with improved height handling */}
      <header className="bg-indigo-700 p-6 pt-10 pb-12 rounded-b-[3rem] shadow-xl text-white relative">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-white/20 rounded-xl">
              <GraduationCap size={20} />
            </div>
            <span className="font-bold text-lg uppercase tracking-widest">StudySphere</span>
          </div>
          <div className="w-10 h-10 bg-white border-2 border-white/50 rounded-full flex items-center justify-center text-indigo-700 font-bold shadow-md">
            {userProfile?.name?.charAt(0).toUpperCase()}
          </div>
        </div>
        <div className="h-12 flex items-center justify-center text-center px-4 overflow-hidden">
          <p key={currentQuote} className="text-sm font-medium italic opacity-90 animate-in slide-in-from-bottom fade-in duration-700 line-clamp-2">
            "{quotes[currentQuote]}"
          </p>
        </div>
      </header>

      <main className="px-4 -mt-4 relative z-10">
        {activeTab === 'home' && (
          <div className="grid grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom duration-500">
            <BigBubble icon={<Book className="text-orange-500" size={32} />} label="Study Guidance" color="bg-orange-50" onClick={() => setActiveTab('study')} />
            <BigBubble icon={<Compass className="text-blue-500" size={32} />} label="Career Guidance" color="bg-blue-50" onClick={() => setActiveTab('career')} />
            <BigBubble icon={<MessageSquare className="text-purple-500" size={32} />} label="Forum" color="bg-purple-50" onClick={() => setActiveTab('discuss')} />
            <BigBubble icon={<Award className="text-emerald-500" size={32} />} label="Scores" color="bg-emerald-50" onClick={() => setActiveTab('score')} />
          </div>
        )}

        {/* Study Guidance */}
        {activeTab === 'study' && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <SectionHeader title="Study Guidance" onBack={() => setActiveTab('home')} />
            <div className="bg-white p-6 rounded-[2rem] shadow-md">
              <h3 className="font-bold flex items-center gap-2 mb-4 text-indigo-700"><Clock size={20}/> Timetable</h3>
              <div className="space-y-4">
                <TimeRow time="06:30 AM" task="Revision" completed={true} />
                <TimeRow time="10:00 AM" task={userProfile?.level === 'college' ? 'Lectures' : 'School'} completed={false} />
                <TimeRow time="05:00 PM" task="Practice" completed={false} />
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4">
              <ResourceCard 
                title="Advanced Material" 
                desc="Curated for top scores." 
                badge="Premium"
                onClick={() => setActiveModal({
                  title: "Premium Notes",
                  icon: <Book />,
                  content: <p>Access exclusive PDF notes for your grade {userProfile?.class}. Includes shortcuts and last-minute tips.</p>
                })}
              />
              <ResourceCard 
                title="Mock Exams" 
                desc="Check readiness." 
                badge="Free"
                onClick={() => setActiveModal({
                  title: "Exam Portal",
                  icon: <Award />,
                  content: <p>Daily 20-minute quizzes are available now. Start practicing to improve your rank!</p>
                })}
              />
            </div>
          </div>
        )}

        {/* Career Guidance */}
        {activeTab === 'career' && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <SectionHeader title="Career Guidance" onBack={() => setActiveTab('home')} />
            <div className="bg-indigo-700 text-white p-6 rounded-[2.5rem] shadow-xl">
              <h3 className="text-xl font-bold mb-2">Career Finder</h3>
              <p className="text-xs opacity-70 mb-4">Describe what you enjoy doing.</p>
              <textarea className="w-full bg-white/10 border-2 border-white/20 rounded-2xl p-4 outline-none placeholder:text-white/30 h-24 mb-4" placeholder="I love technology and building things..."></textarea>
              <button onClick={() => setActiveModal({ title: "Analysis", content: "Our experts recommend Engineering or Product Design based on your interests." })} className="bg-white text-indigo-700 w-full p-4 rounded-xl font-bold">Get Result</button>
            </div>
          </div>
        )}

        {/* Discussion Forum - Fixed & Functional */}
        {activeTab === 'discuss' && (
          <div className="flex flex-col h-[70vh] animate-in slide-in-from-right duration-300">
            <SectionHeader title="Student Forum" onBack={() => setActiveTab('home')} />
            <div className="flex-1 bg-white rounded-[2rem] p-4 overflow-y-auto mb-4 space-y-4 shadow-inner">
              {messages.map((m) => (
                <ChatBubble key={m.id} sender={m.sender} message={m.text} type={m.type} />
              ))}
              <div ref={chatEndRef} />
            </div>
            <div className="flex gap-2 items-center bg-white p-2 rounded-full shadow-lg border border-slate-100">
              <input 
                value={inputMsg} 
                onChange={(e) => setInputMsg(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask something..." 
                className="flex-1 p-3 px-5 outline-none bg-transparent" 
              />
              <button onClick={sendMessage} className="bg-indigo-700 text-white p-3 rounded-full hover:bg-indigo-800 transition-all">
                <Send size={20} />
              </button>
            </div>
          </div>
        )}

        {/* Scores & Statistics - Enhanced with Graphs */}
        {activeTab === 'score' && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
             <SectionHeader title="My Progress" onBack={() => setActiveTab('home')} />
             
             {/* Weekly Trend */}
             <div className="bg-white p-6 rounded-[2.5rem] shadow-md">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2"><TrendingUp size={18} className="text-emerald-500" /> Weekly Score</h3>
                  <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">Avg: 82%</span>
                </div>
                <div className="flex items-end justify-between h-32 gap-2 px-2">
                  {[45, 70, 60, 85, 95, 80, 75].map((h, i) => (
                    <div key={i} className="flex flex-col items-center flex-1 gap-2">
                      <div className="w-full bg-indigo-100 rounded-t-lg relative group cursor-pointer" style={{ height: `${h}%` }}>
                        <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">{h}%</div>
                        <div className={`w-full h-full rounded-t-lg transition-all ${i === 4 ? 'bg-indigo-600' : 'bg-indigo-400 opacity-60'}`}></div>
                      </div>
                      <span className="text-[10px] font-bold text-slate-400">{['M','T','W','T','F','S','S'][i]}</span>
                    </div>
                  ))}
                </div>
             </div>

             {/* Monthly Progress */}
             <div className="bg-white p-6 rounded-[2.5rem] shadow-md">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-slate-800 flex items-center gap-2"><Calendar size={18} className="text-orange-500" /> Monthly Growth</h3>
                </div>
                <div className="space-y-4">
                  <ProgressRow label="Week 1" val={65} color="bg-orange-400" />
                  <ProgressRow label="Week 2" val={78} color="bg-blue-400" />
                  <ProgressRow label="Week 3" val={82} color="bg-purple-400" />
                  <ProgressRow label="Week 4" val={91} color="bg-emerald-500" />
                </div>
             </div>
          </div>
        )}

        {activeTab === 'help' && (
          <div className="space-y-6 animate-in slide-in-from-bottom duration-300 bg-white fixed inset-0 z-[100] p-6 pt-12">
            <SectionHeader title="Help Center" onBack={() => setActiveTab('home')} />
            <div className="space-y-4 mt-4">
              <HelpAction title="Expert Chat" desc="Real-time support." onClick={() => setActiveModal({ title: "Connecting...", content: "Connecting to counselor. Wait time: 1 min." })} />
              <HelpAction title="Technical" desc="Report bugs." onClick={() => setActiveModal({ title: "Report", content: "Email us at tech@studysphere.com" })} />
            </div>
          </div>
        )}

        {activeTab === 'privacy' && (
          <div className="space-y-6 animate-in slide-in-from-bottom duration-300 bg-white fixed inset-0 z-[100] p-6 pt-12">
            <SectionHeader title="Privacy" onBack={() => setActiveTab('home')} />
            <div className="p-6 bg-indigo-50 rounded-3xl"><p className="text-sm">Your data is safe with us. We use AES-256 encryption.</p></div>
          </div>
        )}
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-slate-100 p-4 flex justify-around items-center z-50 rounded-t-[2.5rem] shadow-2xl">
        <FooterItem icon={<Layout />} label="Home" active={activeTab === 'home'} onClick={() => setActiveTab('home')} />
        <FooterItem icon={<HelpCircle />} label="Help" active={activeTab === 'help'} onClick={() => setActiveTab('help')} />
        <FooterItem icon={<ShieldCheck />} label="Privacy" active={activeTab === 'privacy'} onClick={() => setActiveTab('privacy')} />
      </div>
    </div>
  );
};

// --- Survey Screen ---
const SurveyScreen = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name: '', level: '', class: '' });
  const nextStep = () => setStep(s => s + 1);

  return (
    <div className="min-h-screen bg-indigo-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] p-8 shadow-2xl">
        <div className="w-full bg-slate-100 h-2 rounded-full mb-8">
          <div className="bg-indigo-700 h-2 rounded-full transition-all" style={{ width: `${(step/3)*100}%` }}></div>
        </div>
        {step === 1 && (
          <div className="animate-in slide-in-from-right">
            <h2 className="text-2xl font-black text-indigo-700 mb-6">What's your name?</h2>
            <input className="w-full p-4 border-2 border-indigo-50 rounded-2xl outline-none focus:border-indigo-700 bg-slate-50 font-bold" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
            <button disabled={!formData.name} onClick={nextStep} className="w-full mt-6 bg-indigo-700 text-white p-4 rounded-2xl font-bold">Next</button>
          </div>
        )}
        {step === 2 && (
          <div className="animate-in slide-in-from-right">
            <h2 className="text-2xl font-black text-indigo-700 mb-6">Select Level</h2>
            <div className="space-y-4">
              <SelectionRow icon={<School />} label="School" selected={formData.level === 'school'} onClick={() => { setFormData({...formData, level: 'school'}); nextStep(); }} />
              <SelectionRow icon={<CollegeIcon />} label="College" selected={formData.level === 'college'} onClick={() => { setFormData({...formData, level: 'college'}); nextStep(); }} />
            </div>
          </div>
        )}
        {step === 3 && (
          <div className="animate-in slide-in-from-right">
            <h2 className="text-2xl font-black text-indigo-700 mb-6">Final Grade</h2>
            <select className="w-full p-4 border-2 border-indigo-50 rounded-2xl outline-none focus:border-indigo-700 bg-slate-50 font-bold appearance-none" onChange={(e) => setFormData({...formData, class: e.target.value})}>
              <option value="">Select Grade</option>
              <option value="10">Class 10</option>
              <option value="12">Class 12</option>
              <option value="college">Graduation</option>
            </select>
            <button disabled={!formData.class} onClick={() => onComplete(formData)} className="w-full mt-6 bg-indigo-700 text-white p-4 rounded-2xl font-bold">Finish</button>
          </div>
        )}
      </div>
    </div>
  );
};

// --- Shared Elements ---
const ProgressRow = ({ label, val, color }) => (
  <div>
    <div className="flex justify-between text-[10px] font-bold text-slate-500 mb-1">
      <span>{label}</span>
      <span>{val}%</span>
    </div>
    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
      <div className={`h-full ${color} rounded-full`} style={{ width: `${val}%` }}></div>
    </div>
  </div>
);
const SelectionRow = ({ icon, label, selected, onClick }) => (
  <button onClick={onClick} className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all font-bold ${selected ? 'border-indigo-700 bg-indigo-50 text-indigo-800' : 'border-slate-50 text-slate-500'}`}><div>{icon}</div> <span>{label}</span></button>
);
const BigBubble = ({ icon, label, color, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center justify-center p-6 rounded-[2.5rem] shadow-sm bg-white active:scale-95 transition-all`}><div className={`mb-2 p-3 ${color} rounded-full bg-opacity-20`}>{icon}</div><span className="font-bold text-xs text-slate-700">{label}</span></button>
);
const SectionHeader = ({ title, onBack }) => (
  <div className="flex items-center gap-4 mb-2 pt-4"><button onClick={onBack} className="p-2 bg-slate-200 rounded-full"><ChevronRight className="rotate-180" size={16}/></button><h2 className="text-lg font-black text-indigo-700">{title}</h2></div>
);
const HelpAction = ({ title, desc, onClick }) => (
  <div onClick={onClick} className="p-4 border border-slate-100 rounded-[1.5rem] flex justify-between items-center bg-white shadow-sm cursor-pointer group"><div><h4 className="font-bold text-slate-800 text-sm">{title}</h4><p className="text-[10px] text-slate-500">{desc}</p></div><ChevronRight size={14} className="text-slate-300" /></div>
);
const TimeRow = ({ time, task, completed }) => (
  <div className="flex items-center gap-3 p-2"><span className="text-[10px] font-bold text-slate-400 w-14">{time}</span><div className={`w-2 h-2 rounded-full ${completed ? 'bg-emerald-500' : 'bg-slate-200'}`}></div><span className={`text-xs ${completed ? 'line-through text-slate-400' : 'font-medium text-slate-700'}`}>{task}</span></div>
);
const ResourceCard = ({ title, desc, badge, onClick }) => (
  <div onClick={onClick} className="bg-white p-4 rounded-2xl shadow-sm flex justify-between items-center cursor-pointer hover:shadow-md transition-all"><div><span className={`text-[8px] uppercase font-black ${badge === 'Premium' ? 'text-orange-500' : 'text-indigo-500'}`}>{badge}</span><h4 className="font-bold text-sm">{title}</h4><p className="text-[10px] text-slate-500">{desc}</p></div><ChevronRight size={16} className="text-indigo-200" /></div>
);
const ChatBubble = ({ sender, message, type }) => (
  <div className={`flex flex-col ${type === 'sent' ? 'items-end' : 'items-start'}`}>
    <span className="text-[9px] text-slate-400 mb-1 px-2">{sender}</span>
    <div className={`p-3 rounded-2xl max-w-[85%] text-xs ${type === 'sent' ? 'bg-indigo-700 text-white rounded-tr-none' : 'bg-slate-100 text-slate-800 rounded-tl-none'}`}>{message}</div>
  </div>
);
const FooterItem = ({ icon, label, active, onClick }) => (
  <button onClick={onClick} className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-indigo-700 font-bold' : 'text-slate-400'}`}>{React.cloneElement(icon, { size: 22 })}<span className="text-[9px] uppercase tracking-tighter">{label}</span></button>
);

export default App;

