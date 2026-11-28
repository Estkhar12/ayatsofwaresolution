'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { 
  MessageSquare, 
  X, 
  Send, 
  Sparkles, 
  RotateCcw, 
  ExternalLink,
  Bot,
  User,
  ArrowRight,
  CheckCircle2,
  Clock,
  Phone,
  Mail
} from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  timestamp: string;
  links?: { label: string; href: string }[];
}

const initialMessages: ChatMessage[] = [
  {
    id: 'msg-1',
    sender: 'bot',
    text: "?? Hi there! Welcome to Ayat Software Solution. I am your 24/7 AI Support Assistant.\n\nHow can I help you accelerate your digital roadmap today?",
    timestamp: 'Just now',
    links: [
      { label: 'Explore Services', href: '/services' },
      { label: 'Book Consultation', href: '/contact' },
    ],
  },
];

const quickPrompts = [
  '?? What services do you provide?',
  '?? How much does an MVP cost?',
  '?? Book a free consultation',
  '?? What is your tech stack?',
  '?? Are you currently hiring?',
  '?? View recent portfolio projects',
];

export default function AiChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showTeaser, setShowTeaser] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to latest message
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setShowTeaser(false);
      // Auto focus input on desktop
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [isOpen, messages, isTyping]);

  // Generate intelligent response based on user input
  const getBotResponse = (query: string): { text: string; links?: { label: string; href: string }[] } => {
    const q = query.toLowerCase();

    // 1. Services
    if (q.includes('service') || q.includes('offer') || q.includes('what do you do') || q.includes('web dev') || q.includes('app dev')) {
      return {
        text: "At **Ayat Software Solution**, we provide full-lifecycle digital engineering services:\n\n? **Web Development**: High-performance Next.js & React platforms.\n? **Mobile App Development**: iOS & Android using React Native & Flutter.\n? **AI / ML Solutions**: Custom LLM fine-tuning, RAG agents & intelligent workflows.\n? **Cloud & DevOps**: Multi-cloud orchestration (AWS, Azure, GCP) & CI/CD.\n? **UI/UX Design**: Modern design systems, user journeys & interactive Figma prototypes.",
        links: [
          { label: 'View All Services', href: '/services' },
          { label: 'Request a Quote', href: '/contact' },
        ],
      };
    }

    // 2. Pricing / Cost / MVP
    if (q.includes('cost') || q.includes('price') || q.includes('pricing') || q.includes('budget') || q.includes('rate') || q.includes('mvp') || q.includes('how much')) {
      return {
        text: "Our software development pricing is flexible and milestone-driven based on project scope:\n\n? **Rapid MVP Build**: Ideal for startups seeking launch-ready platforms in 4-6 weeks.\n? **Dedicated Agile Pods**: Monthly sprint retainer for ongoing product iterations.\n? **Enterprise Custom Architecture**: Fixed-bid or time-and-materials for large-scale migrations.\n\nWe provide a **free, detailed architectural roadmap & cost estimate** tailored to your specifications.",
        links: [
          { label: 'Get Free Cost Estimate', href: '/contact' },
          { label: 'Explore Products', href: '/products' },
        ],
      };
    }

    // 3. Consultation / Meeting / Contact info
    if (q.includes('consultation') || q.includes('meeting') || q.includes('call') || q.includes('contact') || q.includes('talk') || q.includes('reach') || q.includes('phone') || q.includes('email') || q.includes('address')) {
      return {
        text: "We'd love to connect with you! Here is how you can directly reach the Ayat Software Solution team:\n\n?? **Email**: contact@ayatsoftware.com\n?? **Phone**: +91 62027 60547\n?? **Headquarters**: Plot 695 & 696, Udyog Vihar Phase V Rd, Sector 19, Gurugram, Haryana 122016\n? **Hours**: Mon ? Sat, 9:00 AM ? 7:00 PM IST\n\nYou can also submit an inquiry online to receive a response within 12 hours.",
        links: [
          { label: 'Open Contact Form', href: '/contact' },
        ],
      };
    }

    // 4. Tech stack / Frameworks
    if (q.includes('tech stack') || q.includes('technology') || q.includes('framework') || q.includes('react') || q.includes('next') || q.includes('python') || q.includes('node')) {
      return {
        text: "We leverage a state-of-the-art modern technology stack:\n\n? **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS, WebSockets.\n? **Backend & APIs**: Node.js, Python (FastAPI/Django), GraphQL, Redis, PostgreSQL.\n? **Mobile**: React Native, Flutter, Swift, Kotlin.\n? **AI & ML**: PyTorch, LangChain, LlamaIndex, OpenAI & Gemini APIs, Pinecone Vector DB.\n? **Cloud & DevOps**: AWS, Azure, Google Cloud, Docker, Kubernetes, Terraform.",
        links: [
          { label: 'See Tech in Action', href: '/case-studies' },
        ],
      };
    }

    // 5. Careers / Hiring / Jobs
    if (q.includes('hiring') || q.includes('job') || q.includes('career') || q.includes('intern') || q.includes('join') || q.includes('vacancy') || q.includes('open roles')) {
      return {
        text: "Yes, we are actively hiring! Ayat Software Solution is a remote-first engineering company offering learning stipends, health cover, and competitive equity.\n\nCurrent Open Roles:\n? Senior Full-Stack Next.js / TypeScript Engineer\n? Lead AI / ML & LLM Systems Engineer\n? Senior UI/UX Product Designer\n? DevOps & Kubernetes Cloud Architect\n? Senior Mobile Engineer (React Native / Flutter)",
        links: [
          { label: 'View Careers Page', href: '/careers' },
          { label: 'Submit Application', href: '/careers#apply-form' },
        ],
      };
    }

    // 6. Portfolio / Projects / Case Studies
    if (q.includes('portfolio') || q.includes('project') || q.includes('work') || q.includes('case study') || q.includes('examples') || q.includes('client')) {
      return {
        text: "Here are some of our featured client engineering success stories:\n\n? **FinDash Pro**: High-frequency financial analytics dashboard handling $980M+ daily volume.\n? **HealthPlus Mobile**: HIPAA-compliant telemedicine suite with 250K+ consultations.\n? **NeuralAI Assistant**: Autonomous conversational support resolving 84% of inquiries.\n? **CloudScale Migration**: Zero-downtime multi-cloud infrastructure migration across 450+ microservices.",
        links: [
          { label: 'Explore Case Studies', href: '/case-studies' },
        ],
      };
    }

    // 7. Team / Leadership / Estkhar
    if (q.includes('team') || q.includes('founder') || q.includes('ceo') || q.includes('estkhar') || q.includes('leader') || q.includes('who are you')) {
      return {
        text: "Ayat Software Solution is led by seasoned technology pioneers:\n\n? **Estkhar Ansari** ? Founder & CEO / Chief Architect (8+ years leading enterprise digital platforms)\n? **Ayesha Rahman** ? Chief Technology Officer (CTO) & AI Lead\n? **Zaid Khan** ? Head of Product & UI/UX Design\n? Backed by an agile team of full-stack engineers, cloud architects, and security specialists.",
        links: [
          { label: 'Meet Our Full Team', href: '/about#team' },
        ],
      };
    }

    // 8. Products / SaaS
    if (q.includes('product') || q.includes('software') || q.includes('saas') || q.includes('findash') || q.includes('healthsync')) {
      return {
        text: "We offer ready-to-deploy Enterprise Software Accelerators to drastically shorten time-to-market:\n\n1. **FinDash Pro** (FinTech Analytics & Portfolio Engine)\n2. **HealthSync Core** (HIPAA-compliant Telemedicine Platform)\n3. **NeuralAI Assistant** (Autonomous RAG AI Support Agent)\n4. **CloudScale Orchestrator** (Multi-Cloud DevOps Migration Toolkit)",
        links: [
          { label: 'Explore Products', href: '/products' },
          { label: 'Request Demo', href: '/contact' },
        ],
      };
    }

    // Default Fallback
    return {
      text: "Thank you for reaching out! I understand you are inquiring about: \"" + query + "\".\n\nAyat Software Solution specializes in custom software development, mobile apps, enterprise AI, and cloud architecture. How would you prefer to proceed?",
      links: [
        { label: 'Talk to an Engineer', href: '/contact' },
        { label: 'View Our Services', href: '/services' },
      ],
    };
  };

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isTyping) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: 'Just now',
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Realistic bot response delay
    setTimeout(() => {
      const { text: responseText, links } = getBotResponse(text);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: responseText,
        timestamp: 'Just now',
        links,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 650);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleResetChat = () => {
    setMessages(initialMessages);
    setIsTyping(false);
  };

  return (
    <>
      {/* Floating Greeting Teaser (Only visible when chat is closed) */}
      {!isOpen && showTeaser && (
        <div className="fixed bottom-24 right-5 sm:right-6 z-50 animate-bounce duration-1000 hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl border border-indigo-100 shadow-xl max-w-xs text-xs select-none">
          <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-slate-900">Need help with your project?</div>
            <div className="text-slate-500 text-[11px]">Chat live with Ayat AI Assistant</div>
          </div>
          <button 
            onClick={() => setShowTeaser(false)} 
            className="text-slate-400 hover:text-slate-600 p-1"
            aria-label="Close greeting"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Action Button (Always at bottom-right) */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`relative group flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 ${
            isOpen 
              ? 'bg-slate-900 text-white hover:bg-slate-800' 
              : 'bg-gradient-to-tr from-[#5538EE] via-[#6366f1] to-[#06b6d4] text-white shadow-indigo-500/35 hover:shadow-indigo-500/50'
          }`}
          aria-label={isOpen ? "Close AI Support Chat" : "Open AI Support Chat"}
        >
          {/* Subtle Ambient Pulse Ring when closed */}
          {!isOpen && (
            <span className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#5538EE] to-[#06b6d4] blur-sm opacity-60 animate-pulse pointer-events-none" />
          )}

          {/* Active Status Badge Indicator */}
          {!isOpen && (
            <span className="absolute top-0 right-0 w-4 h-4 bg-emerald-500 border-2 border-white rounded-full flex items-center justify-center shadow-xs">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping" />
            </span>
          )}

          <div className="relative z-10 transition-transform duration-200">
            {isOpen ? (
              <X className="w-6 h-6 sm:w-7 sm:h-7" />
            ) : (
              <MessageSquare className="w-6 h-6 sm:w-7 sm:h-7" />
            )}
          </div>
        </button>
      </div>

      {/* AI Chatbot Dialog Window */}
      {isOpen && (
        <div 
          className="fixed bottom-22 sm:bottom-26 right-3 sm:right-6 z-50 w-[calc(100vw-24px)] sm:w-[410px] h-[560px] max-h-[82vh] bg-white rounded-3xl border border-slate-200/90 shadow-2xl shadow-indigo-950/20 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-300 backdrop-blur-xl"
          role="dialog"
          aria-modal="true"
          aria-label="Ayat AI Support Chat"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-[#0B1426] via-[#111C33] to-[#1E1B4B] text-white px-5 py-4 flex items-center justify-between border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#5538EE] to-[#06b6d4] flex items-center justify-center shadow-md">
                <Bot className="w-5 h-5 text-white" />
                <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-[#0B1426] rounded-full" />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-sm tracking-tight">Ayat AI Support</h3>
                  <span className="text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 px-2 py-0.2 rounded-full border border-emerald-500/30">
                    Online
                  </span>
                </div>
                <p className="text-[11px] text-slate-300 flex items-center gap-1">
                  <span>Smart Assistant</span>
                  <span>?</span>
                  <span>Average reply: &lt; 1s</span>
                </p>
              </div>
            </div>

            {/* Header Action Buttons */}
            <div className="flex items-center gap-1">
              <button
                onClick={handleResetChat}
                className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800/80 transition-colors"
                title="Reset Conversation"
                aria-label="Reset Conversation"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800/80 transition-colors"
                title="Minimize Chat"
                aria-label="Minimize Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-slate-50/70 via-white to-slate-50/50">
            {messages.map((msg) => {
              const isBot = msg.sender === 'bot';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${isBot ? 'justify-start' : 'justify-end'}`}
                >
                  {isBot && (
                    <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-500 text-white flex items-center justify-center flex-shrink-0 text-xs shadow-xs mt-1">
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div className={`max-w-[82%] sm:max-w-[78%] flex flex-col ${isBot ? 'items-start' : 'items-end'}`}>
                    <div
                      className={`rounded-2xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed shadow-xs whitespace-pre-line ${
                        isBot
                          ? 'bg-white text-slate-800 border border-slate-200/80 rounded-tl-sm'
                          : 'bg-[#5538EE] text-white rounded-tr-sm'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Action Links if provided by bot */}
                    {isBot && msg.links && msg.links.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {msg.links.map((link, idx) => (
                          <Link
                            key={idx}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-600 bg-indigo-50/90 hover:bg-indigo-100 px-3 py-1.5 rounded-full border border-indigo-100 transition-colors"
                          >
                            <span>{link.label}</span>
                            <ArrowRight className="w-3 h-3" />
                          </Link>
                        ))}
                      </div>
                    )}

                    <span className="text-[10px] text-slate-400 mt-1 px-1">
                      {msg.timestamp}
                    </span>
                  </div>

                  {!isBot && (
                    <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center flex-shrink-0 text-xs shadow-xs mt-1">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Animated Typing Indicator */}
            {isTyping && (
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-indigo-600 text-white flex items-center justify-center flex-shrink-0 text-xs shadow-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-sm px-4 py-3 shadow-xs flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts Suggestions */}
          {messages.length <= 2 && (
            <div className="px-3 py-2 bg-slate-50 border-t border-slate-100 overflow-x-auto no-scrollbar flex items-center gap-1.5">
              {quickPrompts.slice(0, 3).map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleSendMessage(prompt)}
                  className="whitespace-nowrap text-[11px] font-medium text-slate-700 bg-white hover:bg-indigo-50 hover:text-indigo-600 px-3 py-1 rounded-full border border-slate-200/80 transition-colors shadow-2xs"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {/* Input Box Footer */}
          <div className="p-3 sm:p-4 bg-white border-t border-slate-100">
            <div className="flex items-center gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask Ayat AI about services, pricing, jobs..."
                className="flex-1 bg-slate-50 border border-slate-200 rounded-full px-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
              />
              <button
                onClick={() => handleSendMessage()}
                disabled={!inputValue.trim() || isTyping}
                className="w-10 h-10 rounded-full bg-[#5538EE] hover:bg-[#472cdb] disabled:opacity-40 disabled:hover:bg-[#5538EE] text-white flex items-center justify-center flex-shrink-0 transition-colors shadow-md shadow-indigo-500/20"
                aria-label="Send Message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="text-[10px] text-center text-slate-400 mt-2 flex items-center justify-center gap-1">
              <span>Powered by Ayat NeuralAI Assistant Core</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
