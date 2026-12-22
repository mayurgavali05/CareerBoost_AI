import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  Loader2, 
  Target, 
  Award, 
  Shield, 
  Play, 
  Square, 
  User, 
  DollarSign, 
  Printer, 
  Briefcase, 
  AlertCircle, 
  ThumbsUp, 
  Check,
  RefreshCw,
  Plus,
  Compass,
  Zap,
  Lock,
  Unlock,
  Volume2
} from 'lucide-react';

const QUESTIONS_DATABASE = {
  intro: [
    {
      id: 'intro-1',
      question: "Tell me about yourself.",
      strategy: "The recruiter is NOT asking for your life story. They want to hear your professional hook, top 2 achievements, and why you fit this specific company.",
      placeholder: "Start with an impact hook, e.g. 'For the past 5 years, I've focused on architecting zero-latency React applications...'",
      fallbackAnswer: "For the past 5 years, I've specialized in full-stack development, optimizing React applications and scaling Node.js backends. In my last role, I refactored a database indexing pipeline, which reduced search times by 40%. I'm excited about this opportunity because your team is building next-gen developer tools where I can make an immediate impact."
    },
    {
      id: 'intro-2',
      question: "Why do you want to work here?",
      strategy: "Prove you researched them. Connect their mission/product to your technical stack and personal drivers. Don't say 'because it's a great company.'",
      placeholder: "Anchor on their recent launch or specific tech stack pain points...",
      fallbackAnswer: "I've been following your recent launch of the collaborative canvas editor. Managing concurrent state changes at scale is a hard problem. At my previous company, I implemented WebSockets and optimized state diffing, reducing lag by 25%. I want to bring that experience to your team to help scale this feature."
    }
  ],
  behavioral: [
    {
      id: 'beh-1',
      question: "Describe a time when you delivered a project under a tight deadline.",
      strategy: "They want to evaluate scoping under pressure. Highlight prioritization, trade-offs, and clear communication with product managers.",
      placeholder: "S: Situation (The deadline crisis)\nT: Task (What had to be shipped)\nA: Action (How you prioritized/scoped)\nR: Result (The successful launch metrics)",
      fallbackAnswer: "S: Our team was tasked with shipping the billing dashboard rewrite before the end of Q3 to meet financial audits.\nT: We had exactly 3 weeks to complete a 6-week roadmap.\nA: I proposed cutting two nice-to-have metrics screens, focused strictly on core transactions, and coordinated daily async syncs to unblock code reviews.\nR: We shipped 2 days early with zero regression bugs, securing audit compliance."
    },
    {
      id: 'beh-2',
      question: "Tell me about a complex technical problem you solved.",
      strategy: "Do not just state the tools. Walk through the diagnostic process, alternative approaches, architectural trade-offs, and final metrics.",
      placeholder: "S: Situation (The technical bottleneck)\nT: Task (What needed optimization)\nA: Action (The specific debugging, rewrite, or scale logic)\nR: Result (Performance gains & throughput)",
      fallbackAnswer: "S: Our main e-commerce database was leaking connections during peak traffic, causing 504 errors on checkout.\nT: I had to identify the source of the leak and restore checkout flow stability.\nA: I analyzed database connection pools, found that nested transactions weren't releasing connections back to the pool, and refactored the checkout controller to release connections explicitly.\nR: checkout failure rates dropped to 0%, saving roughly $20k in abandoned cart transactions."
    },
    {
      id: 'beh-3',
      question: "Describe a situation where you had to persuade stakeholders.",
      strategy: "Focus on data-driven influence, active listening, and framing technical proposals around business outcomes (ROI, velocity, reliability).",
      placeholder: "S: Situation (Strategic disagreement)\nT: Task (What you needed approved)\nA: Action (How you structured the proposal and data)\nR: Result (Approval and subsequent impact)",
      fallbackAnswer: "S: Product managers wanted to delay refactoring a legacy API in order to launch new features.\nT: I had to convince them to allot 1 sprint for scaling work to avoid API crashes during marketing pushes.\nA: I drafted an API reliability report demonstrating that checkout load would fail at 1.5x traffic. I translated technical risk to a potential $40k loss.\nR: The PM approved the sprint. We optimized the API endpoints, leading to 99.9% uptime during the subsequent product promotion."
    },
    {
      id: 'beh-4',
      question: "Tell me about a time you had to learn a new technology quickly.",
      strategy: "Highlight resourcefulness, structured study, and immediate practical application rather than just reading documentation.",
      placeholder: "S: Situation (New framework requirements)\nT: Task (What product/tool was built)\nA: Action (Your learning system and implementation)\nR: Result (Successful shipping & skill acquisition)",
      fallbackAnswer: "S: We were migating our messaging engine to Go, a language I had never written.\nT: I had to learn Go syntax and refactor our data pipeline within 2 weeks.\nA: I completed a fast-track syntax course, built two tiny CLI scripts to practice concurrency channels, and pair-programmed with a senior Go engineer to review my PRs.\nR: I shipped the Go pipeline on schedule, improving event processing velocity by 60%."
    }
  ],
  stress: [
    {
      id: 'str-1',
      question: "Tell me about your biggest professional failure.",
      strategy: "They want to see accountability and learning. Do not pick a fake failure ('I work too hard'). Pick a real mistake, take ownership, and show the process change you implemented.",
      placeholder: "Pick a real technical mistake, focus heavily on the post-mortem and what you automated to prevent it from ever happening again...",
      fallbackAnswer: "A year ago, I pushed a database migration script that locked our transactions table, causing a 12-minute outage. I owned the issue, coordinated rollback protocols, and restored service. Afterward, I conducted a post-mortem and automated migration pre-checks in our CI/CD pipeline. We haven't had a single migration outage since."
    },
    {
      id: 'str-2',
      question: "How do you handle disagreement with your technical lead?",
      strategy: "They are testing ego and collaboration. Walk through how you de-escalate, present data, defer if necessary, and execute the final decision with full commitment.",
      placeholder: "Explain how you present options using data and trade-offs, then align with the final team decision...",
      fallbackAnswer: "My tech lead wanted to use a graph database for a user feed feature. I believed a standard relational schema with indexing was safer. Instead of arguing, I created a quick benchmark script demonstrating SQL outperformed on our access pattern by 30%. We reviewed the data together, and aligned on the indexed SQL schema."
    },
    {
      id: 'str-3',
      question: "Describe a time when you made a bad architectural design decision.",
      strategy: "Acknowledge the oversight, explain what variables you missed, how you diagnosed the resulting failure, and how you engineered a course correction.",
      placeholder: "S: Situation (The initial setup decision)\nT: Task (What started failing)\nA: Action (How you debugged and refactored the design)\nR: Result (System recovery & long-term maintenance)",
      fallbackAnswer: "S: I chose client-side polling for our real-time notification engine because it was fast to build.\nT: As traffic spiked to 10k users, server database connections began failing due to API overload.\nA: I acknowledged polling was unsustainable, researched real-time alternatives, and refactored the transport layer to use WebSockets.\nR: Server database connection load dropped by 85% and real-time latency fell to under 100ms."
    },
    {
      id: 'str-4',
      question: "Tell me about a time you handled production downtime.",
      strategy: "They want to assess system calmness, operational protocols, prioritization of client safety, and subsequent prevention processes.",
      placeholder: "S: Situation (Service collapse alert)\nT: Task (Identify bottleneck & restore service)\nA: Action (Diagnostics, rollback, hotfix deployment)\nR: Result (Downtime limit & recovery guidelines)",
      fallbackAnswer: "S: Our API gateway began returning 500 server errors during a product email campaign.\nT: We needed to isolate the issue and resolve the service outage immediately.\nA: I checked logs, isolated the surge to our user authentication endpoint, and implemented rate-limiting rules at the gateway level while spinning up additional cloud pods.\nR: Service returned to 100% capacity in 9 minutes. I then updated resource provisioning thresholds to auto-scale dynamically."
    }
  ],
  salary: [
    {
      id: 'sal-1',
      question: "What are your salary expectations for this role?",
      strategy: "If you give a number first, you lose leverage. Deflect, ask for their range, or anchor high based on market values.",
      placeholder: "Anchor high or deflect back to them...",
      fallbackAnswer: "Based on research for senior engineering positions with specialized React/Node skills in this market, I've seen a range of $110,000 - $125,000. However, I am flexible depending on the total compensation package, including equity and performance bonuses."
    }
  ],
  reverse: [
    {
      id: 'rev-1',
      question: "What does success look like in the first 90 days for this role?",
      strategy: "Shows you are outcome-oriented and focused on making an immediate contribution rather than just learning.",
      placeholder: "This is a question for you to ask the boss, review the strategy above to see why this works.",
      fallbackAnswer: ""
    },
    {
      id: 'rev-2',
      question: "What is the biggest bottleneck the engineering team is currently facing?",
      strategy: "Shows you want to solve pain points immediately and understand their operational roadblocks.",
      placeholder: "This is a question for you to ask the boss, review the strategy above to see why this works.",
      fallbackAnswer: ""
    }
  ]
};

const InterviewPractice = () => {
  // Navigation stepper & Tab states
  // Steps: 'intro' (0), 'behavioral' (1), 'stress' (2), 'salary' (3), 'reverse' (4)
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    { id: 'intro', label: 'Intro Studio', sub: 'Elevator Pitch Strategy', colorClass: 'border-l-indigo-500 text-indigo-400 bg-indigo-500/5' },
    { id: 'behavioral', label: 'Behavioral Vault', sub: 'STAR Simulator', colorClass: 'border-l-purple-500 text-purple-400 bg-purple-500/5' },
    { id: 'stress', label: 'The Stress Test', sub: 'Conflict & Failure scenarios', colorClass: 'border-l-rose-500 text-rose-400 bg-rose-500/5' },
    { id: 'salary', label: 'Salary Battleground', sub: 'CTC Negotiation Bot', colorClass: 'border-l-emerald-500 text-[#10B981] bg-emerald-500/5' },
    { id: 'reverse', label: 'Reverse Interview', sub: 'Question the Boss', colorClass: 'border-l-amber-500 text-amber-400 bg-amber-500/5' }
  ];

  // Active question index per step
  const [questionIndices, setQuestionIndices] = useState({
    intro: 0,
    behavioral: 0,
    stress: 0,
    salary: 0,
    reverse: 0
  });

  // User input answers per question id
  const [userAnswers, setUserAnswers] = useState(() => {
    const saved = localStorage.getItem('careerboost-interview-answers');
    return saved ? JSON.parse(saved) : {};
  });

  // Card Flip states per question id
  const [flippedCards, setFlippedCards] = useState({});

  // Recording Simulator state (Stress test tab)
  const [isRecording, setIsRecording] = useState(false);
  const [recordTimer, setRecordTimer] = useState(0);
  const recordIntervalRef = useRef(null);

  // Salary Negotiation Bot Chat state
  const [chatOffers, setChatOffers] = useState([
    {
      sender: 'recruiter',
      text: "We are thrilled to offer you the role! Given your background, our team has allocated a starting base salary of $80,000, which sits at the top of our current budget.",
      time: '1m ago',
      offer: { base: 80000, signing: 0, stock: 0, vacation: 15 }
    }
  ]);
  const [currentNegotiationOffer, setCurrentNegotiationOffer] = useState({
    base: 80000,
    signing: 0,
    stock: 0,
    vacation: 15
  });
  const [customNegotiationInput, setCustomNegotiationInput] = useState('');
  const [negotiationStep, setNegotiationStep] = useState(0); // 0 = start, 1 = countered once, 2 = countered twice, 3 = accepted
  
  // JD Decoder state
  const [pastedJd, setPastedJd] = useState('');
  const [isDecodingJd, setIsDecodingJd] = useState(false);
  const [decodedQuestions, setDecodedQuestions] = useState(() => {
    const saved = localStorage.getItem('careerboost-decoded-jd-questions');
    return saved ? JSON.parse(saved) : null;
  });

  // Certificate modal
  const [showCertificate, setShowCertificate] = useState(false);

  // AI Coach Evaluation states
  const [aiEvaluations, setAiEvaluations] = useState(() => {
    const saved = localStorage.getItem('careerboost-interview-ai-evals');
    return saved ? JSON.parse(saved) : {};
  });
  const [isEvaluating, setIsEvaluating] = useState(false);

  useEffect(() => {
    localStorage.setItem('careerboost-interview-ai-evals', JSON.stringify(aiEvaluations));
  }, [aiEvaluations]);

  const handleAiEvaluate = async () => {
    if (!activeAnswer.trim()) return;
    setIsEvaluating(true);
    try {
      const response = await fetch('/api/interview-coach', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: activeQuestionObj.question,
          answer: activeAnswer,
          type: currentCategory
        })
      });
      if (!response.ok) throw new Error("API failed");
      const result = await response.json();
      setAiEvaluations(prev => ({
        ...prev,
        [activeQuestionObj.id]: result
      }));
    } catch (e) {
      console.error(e);
    } finally {
      setIsEvaluating(false);
    }
  };

  // Sync answers to local storage
  useEffect(() => {
    localStorage.setItem('careerboost-interview-answers', JSON.stringify(userAnswers));
  }, [userAnswers]);

  // Sync JD decoded questions to local storage
  useEffect(() => {
    if (decodedQuestions) {
      localStorage.setItem('careerboost-decoded-jd-questions', JSON.stringify(decodedQuestions));
    }
  }, [decodedQuestions]);

  // Handle answers input
  const handleAnswerChange = (questionId, value) => {
    setUserAnswers(prev => ({
      ...prev,
      [questionId]: value
    }));
  };

  // Flip Strategy combat card
  const toggleCardFlip = (questionId) => {
    setFlippedCards(prev => ({
      ...prev,
      [questionId]: !prev[questionId]
    }));
  };

  // Live STAR tag highlighting
  const renderHighlightedSTAR = (text) => {
    if (!text) return <span className="text-slate-500 italic">Start typing to validate STAR structure...</span>;

    const lines = text.split('\n');
    return (
      <div className="space-y-1">
        {lines.map((line, idx) => {
          const trimmed = line.trim();
          if (trimmed.startsWith('S:') || trimmed.toLowerCase().startsWith('situation:')) {
            const content = trimmed.substring(trimmed.indexOf(':') + 1).trim();
            return (
              <div key={idx} className="bg-sky-500/10 border-l-4 border-sky-500 text-sky-200 p-2.5 rounded-r-xl text-xs font-semibold leading-relaxed my-1">
                <span className="text-[10px] uppercase font-black tracking-wider text-sky-400 block mb-0.5">Situation</span>
                {content || <span className="text-sky-400/50 italic">Describe the background or crisis...</span>}
              </div>
            );
          }
          if (trimmed.startsWith('T:') || trimmed.toLowerCase().startsWith('task:')) {
            const content = trimmed.substring(trimmed.indexOf(':') + 1).trim();
            return (
              <div key={idx} className="bg-purple-500/10 border-l-4 border-purple-500 text-purple-200 p-2.5 rounded-r-xl text-xs font-semibold leading-relaxed my-1">
                <span className="text-[10px] uppercase font-black tracking-wider text-purple-400 block mb-0.5">Task</span>
                {content || <span className="text-purple-400/50 italic">Describe your objective or assignment...</span>}
              </div>
            );
          }
          if (trimmed.startsWith('A:') || trimmed.toLowerCase().startsWith('action:')) {
            const content = trimmed.substring(trimmed.indexOf(':') + 1).trim();
            return (
              <div key={idx} className="bg-amber-500/10 border-l-4 border-amber-500 text-amber-200 p-2.5 rounded-r-xl text-xs font-semibold leading-relaxed my-1">
                <span className="text-[10px] uppercase font-black tracking-wider text-amber-400 block mb-0.5">Action</span>
                {content || <span className="text-amber-400/50 italic">Detail the exact programming, deployment, or design metrics you chose...</span>}
              </div>
            );
          }
          if (trimmed.startsWith('R:') || trimmed.toLowerCase().startsWith('result:')) {
            const content = trimmed.substring(trimmed.indexOf(':') + 1).trim();
            return (
              <div key={idx} className="bg-emerald-500/10 border-l-4 border-emerald-500 text-emerald-200 p-2.5 rounded-r-xl text-xs font-semibold leading-relaxed my-1">
                <span className="text-[10px] uppercase font-black tracking-wider text-emerald-400 block mb-0.5">Result</span>
                {content || <span className="text-emerald-400/50 italic">Quantify the outcomes, latency decreases, or speed improvements...</span>}
              </div>
            );
          }
          
          // Regular text inline highlight simulation (highlights key verbs)
          // We split the line by word and look for semantic keys
          const words = trimmed.split(' ');
          return (
            <div key={idx} className="text-slate-300 text-xs py-0.5 leading-relaxed font-medium">
              {words.map((word, wIdx) => {
                const cleanWord = word.toLowerCase().replace(/[^a-z]/g, '');
                
                // Highlighting rules:
                // Situation keywords
                const situationKeys = ['spiked', 'crashed', 'failed', 'bottleneck', 'downtime', 'outage', 'bug'];
                // Task keywords
                const taskKeys = ['tasked', 'responsible', 'objective', 'mission', 'goal'];
                // Action keywords
                const actionKeys = ['refactored', 'designed', 'built', 'implemented', 'optimized', 'migrated', 'configured'];
                // Result keywords
                const resultKeys = ['saved', 'boosted', 'improved', 'dropped', 'capacity', '%', 'reduced'];

                if (situationKeys.includes(cleanWord)) {
                  return <span key={wIdx} className="text-sky-400 font-bold border-b border-sky-500/30 px-0.5">{word} </span>;
                }
                if (taskKeys.includes(cleanWord)) {
                  return <span key={wIdx} className="text-purple-400 font-bold border-b border-purple-500/30 px-0.5">{word} </span>;
                }
                if (actionKeys.includes(cleanWord)) {
                  return <span key={wIdx} className="text-amber-400 font-bold border-b border-amber-500/30 px-0.5">{word} </span>;
                }
                if (resultKeys.includes(cleanWord)) {
                  return <span key={wIdx} className="text-emerald-400 font-bold border-b border-emerald-500/30 px-0.5">{word} </span>;
                }
                return word + ' ';
              })}
            </div>
          );
        })}
      </div>
    );
  };

  // Recording visual controls (Stress test tab)
  const toggleRecording = () => {
    if (isRecording) {
      clearInterval(recordIntervalRef.current);
      setIsRecording(false);
      
      // Auto pre-fill the stress question fallback to simulate voice-to-text conversion
      const currentCategory = steps[activeStep].id;
      const currentQuestionIdx = questionIndices[currentCategory];
      const activeQuestionObj = QUESTIONS_DATABASE[currentCategory][currentQuestionIdx];
      
      if (!userAnswers[activeQuestionObj.id]) {
        handleAnswerChange(activeQuestionObj.id, activeQuestionObj.fallbackAnswer);
      }
    } else {
      setRecordTimer(0);
      setIsRecording(true);
      recordIntervalRef.current = setInterval(() => {
        setRecordTimer(prev => prev + 1);
      }, 1000);
    }
  };

  useEffect(() => {
    return () => {
      if (recordIntervalRef.current) clearInterval(recordIntervalRef.current);
    };
  }, []);

  const formatTimer = (secs) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remaining.toString().padStart(2, '0')}`;
  };

  // Salary negotiation Bot response generator
  const runNegotiationCounter = (type) => {
    let nextMsg = {};
    let newOffer = { ...currentNegotiationOffer };
    
    if (type === 'anchor') {
      newOffer.base = 94000;
      newOffer.stock = 2500;
      nextMsg = {
        sender: 'recruiter',
        text: "I understand that market benchmarks for high-performance engineers are competitive. While we cannot stretch to $110,000 for standard base immediately, I reviewed our budgets. We can offer a compromise of $94,000 base salary plus 2,500 stock options vested over 3 years. Does this bridge the discrepancy?",
        time: 'Just now',
        offer: newOffer
      };
      setNegotiationStep(1);
    } else if (type === 'benefits') {
      newOffer.signing = 12000;
      newOffer.vacation = 20;
      nextMsg = {
        sender: 'recruiter',
        text: "We appreciate your pragmatism. If base salary is fixed at $80,000 due to equity caps, we can definitely enhance your starting assets. We can allocate a $12,000 cash signing bonus in your first payroll cycle and adjust your annual vacation time to 20 days. Let me know if that satisfies your terms.",
        time: 'Just now',
        offer: newOffer
      };
      setNegotiationStep(1);
    } else if (type === 'anchor_2') {
      newOffer.base = 102000;
      newOffer.signing = 15000;
      nextMsg = {
        sender: 'recruiter',
        text: "You are driving a hard bargain! I received executive sign-off for our absolute ceiling. We can offer $102,000 base salary, keep the stock options, and add a $15,000 signing bonus. This is our final limit to secure your talent on the team. Let's make this official!",
        time: 'Just now',
        offer: newOffer
      };
      setNegotiationStep(2);
    } else if (type === 'accept') {
      nextMsg = {
        sender: 'recruiter',
        text: "Incredible! We are absolutely thrilled to welcome you to the team. I'll get our operations desk to draft the final contract immediately! Welcome aboard, Mayur! 🎉",
        time: 'Just now',
        offer: currentNegotiationOffer
      };
      setNegotiationStep(3);

      // Save negotiation success to answers database so progress counts
      const activeQuestionObj = QUESTIONS_DATABASE.salary[0];
      const summaryString = `Negotiated package locked: $${currentNegotiationOffer.base.toLocaleString()} Base, $${currentNegotiationOffer.signing.toLocaleString()} Signing Bonus, ${currentNegotiationOffer.stock.toLocaleString()} Stock Options, ${currentNegotiationOffer.vacation} days Vacation.`;
      handleAnswerChange(activeQuestionObj.id, summaryString);
    }

    setChatOffers(prev => [...prev, nextMsg]);
    setCurrentNegotiationOffer(newOffer);
  };

  const handleCustomNegotiateInput = () => {
    if (!customNegotiationInput.trim()) return;
    
    const userMsg = {
      sender: 'user',
      text: customNegotiationInput,
      time: 'Just now'
    };
    
    setChatOffers(prev => [...prev, userMsg]);
    setCustomNegotiationInput('');
    
    // Simulate recruiter pondering
    setTimeout(() => {
      let botCounter = 100000;
      let newOffer = { ...currentNegotiationOffer };
      newOffer.base = Math.min(newOffer.base + 8000, 102000);
      newOffer.signing = Math.max(newOffer.signing, 5000);
      
      const botMsg = {
        sender: 'recruiter',
        text: `Thanks for stating your case. In recognition of your specific credentials, we can bump our base terms to $${newOffer.base.toLocaleString()} and guarantee a $${newOffer.signing.toLocaleString()} signing bonus. Let me know if we can align on these parameters!`,
        time: 'Just now',
        offer: newOffer
      };
      
      setCurrentNegotiationOffer(newOffer);
      setChatOffers(prev => [...prev, botMsg]);
      setNegotiationStep(2);
    }, 1200);
  };

  // Decode Jd handler
  const handleDecodeJd = () => {
    if (!pastedJd.trim()) return;
    setIsDecodingJd(true);
    
    setTimeout(() => {
      const jdLower = pastedJd.toLowerCase();
      const customQuestions = [];
      
      if (jdLower.includes('fast') || jdLower.includes('pressure') || jdLower.includes('startup')) {
        customQuestions.push({
          question: "How do you manage stress and prioritize tasks when everything is flagged as high priority?",
          strategy: "Recruiter Fear: Burnout and scoping chaos. Answer Strategy: Show how you build boundaries, communicate priorities, and use sprints rather than burning out.",
          painPoint: "High Burnout Risk / Lack of defined process"
        });
      }
      if (jdLower.includes('legacy') || jdLower.includes('migration') || jdLower.includes('refactor') || jdLower.includes('technical debt')) {
        customQuestions.push({
          question: "Describe a time you had to migrate a legacy system or systematically clean up code debt.",
          strategy: "Recruiter Fear: The code is messy and breaks often. Answer Strategy: Highlight systematic safety, write integration test templates first, and plan rollout phases.",
          painPoint: "Messy, fragile codebase with heavy maintenance debt"
        });
      }
      if (jdLower.includes('ownership') || jdLower.includes('independent') || jdLower.includes('ambiguity')) {
        customQuestions.push({
          question: "Tell me about a project you launched with zero documentation or initial oversight.",
          strategy: "Recruiter Fear: There are no guidelines, developers get stuck easily. Answer Strategy: Highlight proactive scoping, customer interviews, and self-teaching.",
          painPoint: "Lack of project requirements and direction"
        });
      }
      if (jdLower.includes('collaborative') || jdLower.includes('stakeholder') || jdLower.includes('cross-functional')) {
        customQuestions.push({
          question: "How do you explain technical architectural bottlenecks to non-technical business partners?",
          strategy: "Recruiter Fear: Devs talking only in jargon causing business friction. Answer Strategy: Frame problems in cash flow, retention, or client satisfaction metrics.",
          painPoint: "Communication breakdown between business and dev teams"
        });
      }
      if (jdLower.includes('scale') || jdLower.includes('performance') || jdLower.includes('high traffic') || jdLower.includes('optimise')) {
        customQuestions.push({
          question: "How do you optimize DB queries and backend routers to sustain sudden 10x traffic spikes?",
          strategy: "Recruiter Fear: The app crashes during marketing rollouts. Answer Strategy: Detail specific database indexes, redis caching strategies, and gateway rate-limiting.",
          painPoint: "Failing infrastructure under high server load"
        });
      }

      // Add fallbacks to guarantee 5 questions
      const fallbacks = [
        {
          question: "Explain your preferred workflow for testing APIs and validating UI layout integrity before deployment.",
          strategy: "Recruiter Fear: Shaggy releases that regress existing functionality. Strategy: Talk about your CI/CD test templates, unit checks, and QA staging flows.",
          painPoint: "Poor testing culture resulting in bug deployments"
        },
        {
          question: "How do you handle feature requests from product managers that conflict with your code design values?",
          strategy: "Recruiter Fear: Dogmatic developers refusing to adapt for customers. Strategy: Balance speed-to-market with maintainable architectural foundations.",
          painPoint: "Speed-to-market vs Technical scoping friction"
        }
      ];

      while (customQuestions.length < 5 && fallbacks.length > 0) {
        customQuestions.push(fallbacks.shift());
      }

      setDecodedQuestions(customQuestions.slice(0, 5));
      setIsDecodingJd(false);
    }, 1800);
  };

  const clearDecodedJd = () => {
    setDecodedQuestions(null);
    setPastedJd('');
    localStorage.removeItem('careerboost-decoded-jd-questions');
  };

  // Real-time confidence checking function
  const runConfidenceAnalysis = (text) => {
    if (!text) return { score: 0, fillerWords: [], rating: 'Unrated' };
    
    const words = text.toLowerCase().split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    
    const fillers = ['um', 'uh', 'just', 'like', 'actually', 'basically', 'honestly', 'sort of', 'kind of'];
    const foundFillers = [];
    
    words.forEach(word => {
      const cleanWord = word.replace(/[^a-z]/g, '');
      if (fillers.includes(cleanWord)) {
        foundFillers.push(word);
      }
    });

    let score = 50;
    
    // Size check
    if (wordCount >= 80 && wordCount <= 280) {
      score += 30; // ideal range
    } else if (wordCount > 0 && wordCount < 80) {
      score += 10; // too short
    } else if (wordCount > 280) {
      score += 15; // too verbose
    }

    // Filler word penalty
    const uniqueFillersCount = [...new Set(foundFillers)].length;
    score -= uniqueFillersCount * 8;
    score = Math.max(10, Math.min(100, score));

    let rating = 'Needs Polish';
    if (score >= 80) rating = 'Elite Confidence 🔥';
    else if (score >= 50) rating = 'Conversational Core';

    return {
      score,
      fillerCount: foundFillers.length,
      fillerList: [...new Set(foundFillers)].slice(0, 3),
      rating
    };
  };

  // Calculate completion percentage across 5 categories
  const calculateTotalProgress = () => {
    // 5 categories. Check if they have at least one response in database for each category's questions
    let answeredCategories = 0;
    const categories = ['intro', 'behavioral', 'stress', 'salary', 'reverse'];
    
    categories.forEach(cat => {
      const questionsList = QUESTIONS_DATABASE[cat];
      const hasAnswer = questionsList.some(q => userAnswers[q.id] && userAnswers[q.id].trim().length > 10);
      if (hasAnswer) answeredCategories++;
    });

    return (answeredCategories / 5) * 100;
  };

  const totalProgress = calculateTotalProgress();
  const isBattleReady = totalProgress >= 100;

  // Active step variables
  const currentCategory = steps[activeStep].id;
  const currentQuestionIdx = questionIndices[currentCategory];
  const activeQuestionObj = QUESTIONS_DATABASE[currentCategory][currentQuestionIdx];
  const activeAnswer = userAnswers[activeQuestionObj.id] || '';
  const confidence = runConfidenceAnalysis(activeAnswer);

  return (
    <div className="bg-[#0b0f19] min-h-screen text-slate-200 font-sans antialiased pb-20">
      
      {/* War Room Header */}
      <div className="border-b border-slate-800/80 bg-slate-900/40 backdrop-blur-md py-10 relative overflow-hidden">
        <div className="absolute top-0 right-1/4 w-80 h-80 bg-rose-500/5 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-0 left-1/4 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
          <div className="text-center lg:text-left">
            <div className="flex items-center justify-center lg:justify-start space-x-2 text-rose-500 text-xs font-bold uppercase tracking-[0.25em] mb-2">
              <Shield className="w-4 h-4 text-rose-500 animate-pulse" />
              <span>Simulation Protocol Command Room</span>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight">
              Interview <span className="text-rose-500">Intelligence</span> Command
            </h1>
            <p className="text-slate-400 mt-1 max-w-xl text-sm font-medium leading-relaxed">
              Deconstruct behavioral scenarios, decode hidden job descriptions, and negotiate executive-level compensation packages.
            </p>
          </div>

          {/* Stepper Status / Completion Summary */}
          <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-900/60 p-4 border border-slate-800/80 rounded-2xl">
            <div className="text-center sm:text-left">
              <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">Battle Readiness</div>
              <div className="text-lg font-black text-white">{totalProgress}% Complete</div>
            </div>
            
            <div className="w-24 bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-850">
              <div 
                className={`h-full transition-all duration-500 ${isBattleReady ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.4)]' : 'bg-rose-500'}`}
                style={{ width: `${totalProgress}%` }}
              ></div>
            </div>

            {isBattleReady ? (
              <button
                onClick={() => setShowCertificate(true)}
                className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all scale-[1.02] shadow-lg shadow-emerald-500/20 cursor-pointer flex items-center space-x-1.5"
              >
                <Award className="w-4 h-4" />
                <span>Certificate Unlocked</span>
              </button>
            ) : (
              <span className="text-[10px] text-rose-400/80 font-black uppercase tracking-wider px-3 py-1 bg-rose-500/10 rounded-lg border border-rose-500/20">
                Locked
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* LEFT COLUMN: Vertical Stepper Navigation */}
          <div className="lg:col-span-3 space-y-6">
            
            <div className="bg-slate-900/30 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-5 shadow-2xl">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 mb-4 border-b border-slate-800 pb-2">
                Combat Roadmap
              </h3>
              
              <nav className="space-y-2">
                {steps.map((step, idx) => {
                  const isActive = activeStep === idx;
                  // Check if this step has any questions answered in userAnswers
                  const questionsList = QUESTIONS_DATABASE[step.id];
                  const isCompleted = questionsList.some(q => userAnswers[q.id] && userAnswers[q.id].trim().length > 10);
                  
                  return (
                    <button
                      key={step.id}
                      onClick={() => setActiveStep(idx)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                        isActive 
                          ? `${step.colorClass} border-slate-700/80 text-white` 
                          : 'bg-transparent border-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/20'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold leading-none flex items-center space-x-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-rose-500' : 'bg-slate-700'}`}></span>
                          <span>{step.label}</span>
                        </div>
                        <p className="text-[10px] opacity-75 font-semibold mt-1 truncate">{step.sub}</p>
                      </div>
                      
                      {isCompleted ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      ) : (
                        <span className="text-[9px] font-black tracking-wider text-slate-600 bg-slate-950 px-2 py-0.5 rounded-md uppercase">
                          0{idx + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Decoded Job Description Box */}
            <div className="bg-slate-900/30 backdrop-blur-xl border border-slate-800/80 rounded-3xl p-5 shadow-2xl space-y-4">
              <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                <h3 className="text-xs font-black uppercase tracking-widest text-slate-500 flex items-center space-x-1.5">
                  <Zap className="w-4 h-4 text-amber-500" />
                  <span>JD Decoder</span>
                </h3>
                {decodedQuestions && (
                  <button 
                    onClick={clearDecodedJd}
                    className="text-[9px] text-rose-400 font-bold hover:underline cursor-pointer"
                  >
                    Clear deck
                  </button>
                )}
              </div>

              {!decodedQuestions ? (
                <div className="space-y-3">
                  <p className="text-[10px] text-slate-400 leading-normal">
                    Paste a Target Job Description to decipher and auto-generate 5 secret questions the recruiter plans to ask.
                  </p>
                  <textarea
                    className="w-full bg-slate-950/60 border border-slate-800 focus:border-rose-500 rounded-xl p-2.5 text-[11px] leading-relaxed text-slate-300 h-24 outline-none transition-colors resize-none placeholder-slate-600"
                    placeholder="Paste job description keywords, roles, requirements..."
                    value={pastedJd}
                    onChange={(e) => setPastedJd(e.target.value)}
                  />
                  <button
                    onClick={handleDecodeJd}
                    disabled={isDecodingJd || !pastedJd.trim()}
                    className="w-full bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/35 text-rose-400 py-2 rounded-xl text-[10px] font-black uppercase tracking-wider cursor-pointer transition-colors disabled:opacity-40 disabled:pointer-events-none"
                  >
                    {isDecodingJd ? (
                      <span className="flex items-center justify-center space-x-1.5">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Decoding Pain Points...</span>
                      </span>
                    ) : (
                      <span>Decode Hidden Questions</span>
                    )}
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-black rounded-lg text-center uppercase tracking-wider">
                    5 Secret Questions Generated!
                  </div>
                  <div className="max-h-[160px] overflow-y-auto space-y-2 pr-1">
                    {decodedQuestions.map((q, idx) => (
                      <div 
                        key={idx}
                        onClick={() => {
                          // Swap active view to behavioral or handle text inject
                          alert(`Strategy Checklist:\n\n${q.strategy}`);
                        }}
                        className="p-2.5 bg-slate-950/60 hover:bg-slate-900 border border-slate-850 hover:border-slate-800 rounded-xl text-[10px] leading-normal text-slate-300 cursor-pointer transition-all"
                      >
                        <div className="text-amber-500 font-bold mb-0.5 uppercase tracking-wider">Question 0{idx+1}</div>
                        <div className="font-semibold text-slate-200 line-clamp-2">{q.question}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

          </div>

          {/* RIGHT COLUMN: Active Workspace Container */}
          <div className="lg:col-span-9 flex flex-col space-y-6">
            
            {/* Category Header Card */}
            <div className="bg-slate-900/30 border border-slate-800/80 rounded-3xl p-6 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="text-center md:text-left min-w-0">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-rose-400/90 block mb-1">
                  Active Challenge Protocol
                </span>
                <h2 className="text-xl font-bold text-white tracking-tight">
                  {steps[activeStep].label} — Step {activeStep + 1} of 5
                </h2>
                <p className="text-slate-400 text-xs mt-1 truncate">
                  Target Competency Area: {steps[activeStep].sub}
                </p>
              </div>

              {/* Sub-question pagination bar */}
              <div className="flex items-center space-x-1.5 flex-shrink-0 bg-slate-950/60 p-1.5 border border-slate-850 rounded-xl">
                {QUESTIONS_DATABASE[currentCategory].map((q, idx) => {
                  const isActive = idx === currentQuestionIdx;
                  return (
                    <button
                      key={q.id}
                      onClick={() => setQuestionIndices({
                        ...questionIndices,
                        [currentCategory]: idx
                      })}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black cursor-pointer transition-all ${
                        isActive 
                          ? 'bg-rose-500 text-slate-950 shadow-[0_0_8px_rgba(239,68,68,0.25)]' 
                          : 'bg-transparent text-slate-400 hover:text-slate-200 hover:bg-slate-900/40'
                      }`}
                    >
                      Q{idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* COMBAT CARD (Question & Strategy flip card) */}
            <div className="relative min-h-[160px] bg-slate-900/30 border border-slate-800/80 rounded-3xl p-6 flex flex-col justify-between shadow-2xl">
              
              {/* Strategy Flip Button */}
              <button
                onClick={() => toggleCardFlip(activeQuestionObj.id)}
                className="absolute top-5 right-5 text-[10px] font-black uppercase tracking-wider text-amber-500 hover:text-amber-400 px-3 py-1.5 bg-amber-500/10 border border-amber-500/25 hover:border-amber-500/40 rounded-xl cursor-pointer transition-all flex items-center space-x-1"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>Deconstruct Strategy</span>
              </button>

              <div className="max-w-[75%] space-y-2">
                <span className="text-[10px] font-black uppercase tracking-widest text-[#0a66c2] bg-[#0a66c2]/10 border border-[#0a66c2]/20 px-2.5 py-0.5 rounded-md">
                  Recruiter Query
                </span>
                
                <h3 className="text-xl font-bold text-white tracking-tight leading-snug">
                  "{activeQuestionObj.question}"
                </h3>
              </div>

              {/* Strategy deconstruction panel (flipped state) */}
              {flippedCards[activeQuestionObj.id] && (
                <div className="mt-5 p-4 bg-amber-500/5 border-l-4 border-amber-500 text-amber-200 rounded-r-2xl text-xs leading-relaxed animate-in slide-in-from-top-3 duration-300">
                  <div className="font-black text-[10px] text-amber-400 uppercase tracking-widest mb-1 flex items-center space-x-1">
                    <Award className="w-3.5 h-3.5" />
                    <span>The Secret Intent</span>
                  </div>
                  <p className="font-medium">{activeQuestionObj.strategy}</p>
                </div>
              )}
            </div>

            {/* ACTIVE INTERACTIVE WORKSPACE (Depending on activeStep) */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
              
              {/* LEFT SUB-WORKSPACE: Editor / Simulator Area */}
              <div className={`${currentCategory === 'salary' ? 'xl:col-span-8' : 'xl:col-span-8'} flex flex-col space-y-4`}>
                
                {/* Visual STAR Header badge for behavioral questions */}
                {currentCategory === 'behavioral' && (
                  <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-4 flex flex-wrap items-center gap-3">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mr-2">STAR Formatting:</span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-sky-500/10 border border-sky-500/25 text-sky-400">S: Situation</span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-purple-500/10 border border-purple-500/25 text-purple-400">T: Task</span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-amber-500/10 border border-amber-500/25 text-amber-400">A: Action</span>
                    <span className="px-2 py-0.5 rounded-md text-[10px] font-black uppercase tracking-wider bg-emerald-500/10 border border-emerald-500/25 text-emerald-400">R: Result</span>
                  </div>
                )}

                {/* 1. Intro / Behavioral / Stress / Reverse Workspace */}
                {currentCategory !== 'salary' && (
                  <div className="bg-slate-900/30 border border-slate-800/80 rounded-3xl p-6 shadow-2xl flex flex-col justify-between min-h-[340px] relative">
                    
                    {/* Voice Recording simulator layout (Stress test tab only) */}
                    {currentCategory === 'stress' && (
                      <div className="mb-4 bg-slate-950/60 p-4 border border-slate-850 rounded-2xl flex items-center justify-between gap-4">
                        <div className="flex items-center space-x-3.5">
                          <button
                            onClick={toggleRecording}
                            className={`p-3 rounded-full cursor-pointer transition-all flex items-center justify-center ${
                              isRecording 
                                ? 'bg-rose-500 text-white animate-pulse shadow-[0_0_15px_rgba(239,68,68,0.3)]' 
                                : 'bg-slate-850 text-rose-500 hover:bg-slate-800'
                            }`}
                            title={isRecording ? 'Stop Recording' : 'Start Recording simulation'}
                          >
                            {isRecording ? <Square className="w-4 h-4 fill-white" /> : <Play className="w-4 h-4 fill-rose-500" />}
                          </button>

                          <div>
                            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Pressure Simulator</div>
                            <div className="text-xs font-bold text-slate-300">
                              {isRecording ? `Recording Audio... ${formatTimer(recordTimer)}` : 'Practice answering out loud'}
                            </div>
                          </div>
                        </div>

                        {/* Animated waveform visualizer */}
                        {isRecording ? (
                          <div className="flex items-center space-x-1.5 h-6">
                            {[1, 2, 3, 4, 5, 4, 3, 2, 4, 5, 2].map((height, i) => (
                              <span 
                                key={i} 
                                className="w-1 bg-rose-500 rounded-full animate-pulse" 
                                style={{ 
                                  height: `${height * 4}px`,
                                  animationDelay: `${i * 100}ms`
                                }}
                              ></span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-[10px] font-black uppercase text-slate-600 bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg">
                            Voice-to-Text Mock
                          </span>
                        )}
                      </div>
                    )}

                    <div className="flex-grow flex flex-col">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-400 mb-2">
                        <label>Your Response Blueprint</label>
                        <span className="text-[10px] font-semibold text-slate-500">
                          {activeAnswer.split(/\s+/).filter(Boolean).length} words
                        </span>
                      </div>
                      
                      <textarea
                        className="w-full flex-grow bg-slate-950/60 border border-slate-850 focus:border-rose-500/80 rounded-2xl outline-none p-4 text-sm leading-relaxed text-slate-200 placeholder-slate-650 resize-none min-h-[180px] font-sans"
                        placeholder={activeQuestionObj.placeholder}
                        value={activeAnswer}
                        onChange={(e) => handleAnswerChange(activeQuestionObj.id, e.target.value)}
                      />
                    </div>

                    {/* Pre-fill scenario & AI evaluation buttons */}
                    <div className="mt-4 flex flex-col sm:flex-row items-center justify-between border-t border-slate-800/80 pt-4 gap-3">
                      <span className="text-[10px] text-slate-500 font-semibold leading-relaxed max-w-full sm:max-w-[50%]">
                        First time answering? Inject our gold-standard recruiter outline, or send your answer to the AI Coach for deep STAR feedback.
                      </span>
                      <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
                        <button
                          onClick={() => handleAnswerChange(activeQuestionObj.id, activeQuestionObj.fallbackAnswer)}
                          className="px-3.5 py-2 bg-slate-850 hover:bg-slate-800 border border-slate-800 text-[10px] font-black text-slate-300 rounded-xl cursor-pointer transition-colors active:scale-95 flex-shrink-0 flex items-center space-x-1"
                        >
                          <RefreshCw className="w-3 h-3 text-[#0a66c2]" />
                          <span>Inject Script</span>
                        </button>
                        <button
                          onClick={handleAiEvaluate}
                          disabled={isEvaluating || !activeAnswer.trim()}
                          className="px-3.5 py-2 bg-rose-500 hover:bg-rose-600 text-slate-950 text-[10px] font-black rounded-xl cursor-pointer transition-colors active:scale-95 disabled:opacity-50 disabled:pointer-events-none flex-shrink-0 flex items-center space-x-1"
                        >
                          {isEvaluating ? (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          ) : (
                            <Sparkles className="w-3 h-3" />
                          )}
                          <span>Analyze with AI</span>
                        </button>
                      </div>
                    </div>

                  </div>
                )}

                {/* 2. CTC Salary negotiation Bot Simulator Workspace */}
                {currentCategory === 'salary' && (
                  <div className="bg-slate-900/30 border border-slate-800/80 rounded-3xl p-5 shadow-2xl flex flex-col justify-between min-h-[380px]">
                    
                    {/* Chat log feed */}
                    <div className="flex-grow space-y-4 max-h-[220px] overflow-y-auto pr-1 mb-4">
                      {chatOffers.map((msg, i) => {
                        const isRecruiter = msg.sender === 'recruiter';
                        return (
                          <div key={i} className={`flex items-start gap-2.5 ${isRecruiter ? 'justify-start' : 'justify-end'}`}>
                            
                            {isRecruiter && (
                              <div className="w-8 h-8 rounded-full bg-slate-800/80 border border-[#10B981]/25 flex items-center justify-center text-slate-200 text-xs font-bold font-mono">
                                RC
                              </div>
                            )}

                            <div className={`p-3.5 rounded-2xl max-w-[80%] text-xs leading-relaxed font-medium ${
                              isRecruiter 
                                ? 'bg-slate-950/80 text-slate-300 border border-slate-850 rounded-tl-none' 
                                : 'bg-[#10B981]/15 text-[#10B981] border border-[#10B981]/30 rounded-tr-none'
                            }`}>
                              <p className="font-sans whitespace-pre-wrap">{msg.text}</p>
                              <span className="text-[8px] text-slate-500 block text-right mt-1.5">{msg.time}</span>
                            </div>
                            
                            {!isRecruiter && (
                              <div className="w-8 h-8 rounded-full bg-[#10B981]/20 border border-[#10B981]/30 flex items-center justify-center text-[#10B981] text-xs font-bold font-mono">
                                ME
                              </div>
                            )}

                          </div>
                        );
                      })}
                    </div>

                    {/* Chat prompt trigger actions */}
                    <div className="border-t border-slate-800/80 pt-4 space-y-3.5">
                      <div className="flex justify-between items-center text-[10px] text-slate-500 font-black uppercase tracking-wider">
                        <span>Tactical Counter Scripts</span>
                        <span>Stage {negotiationStep + 1} of 3</span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {negotiationStep === 0 && (
                          <>
                            <button
                              onClick={() => runNegotiationCounter('anchor')}
                              className="px-3.5 py-2.5 bg-slate-950/60 hover:bg-slate-900 border border-slate-850 text-[10px] font-black text-slate-300 rounded-xl cursor-pointer transition-colors active:scale-95 flex items-center space-x-1"
                            >
                              <Zap className="w-3.5 h-3.5 text-[#10B981]" />
                              <span>Anchor high range ($105k-$115k)</span>
                            </button>
                            <button
                              onClick={() => runNegotiationCounter('benefits')}
                              className="px-3.5 py-2.5 bg-slate-950/60 hover:bg-slate-900 border border-slate-850 text-[10px] font-black text-slate-300 rounded-xl cursor-pointer transition-colors active:scale-95 flex items-center space-x-1"
                            >
                              <DollarSign className="w-3.5 h-3.5 text-amber-500" />
                              <span>Negotiate PTO / Sign-on</span>
                            </button>
                          </>
                        )}

                        {negotiationStep === 1 && (
                          <>
                            <button
                              onClick={() => runNegotiationCounter('anchor_2')}
                              className="px-3.5 py-2.5 bg-[#10B981]/10 hover:bg-[#10B981]/20 border border-[#10B981]/30 text-[#10B981] text-[10px] font-black rounded-xl cursor-pointer transition-colors active:scale-95 flex items-center space-x-1"
                            >
                              <Plus className="w-3.5 h-3.5 text-[#10B981]" />
                              <span>Push for Hard Ceiling ($102k + bonus)</span>
                            </button>
                            <button
                              onClick={() => runNegotiationCounter('accept')}
                              className="px-3.5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-[10px] font-black rounded-xl cursor-pointer transition-colors active:scale-95 flex items-center space-x-1"
                            >
                              <Check className="w-3.5 h-3.5" />
                              <span>Accept Current Package</span>
                            </button>
                          </>
                        )}

                        {negotiationStep === 2 && (
                          <button
                            onClick={() => runNegotiationCounter('accept')}
                            className="px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-[11px] font-black uppercase tracking-wider rounded-xl cursor-pointer transition-colors w-full flex items-center justify-center space-x-1.5"
                          >
                            <Check className="w-4 h-4" />
                            <span>Settle Final Offer Terms</span>
                          </button>
                        )}

                        {negotiationStep === 3 && (
                          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold rounded-xl w-full text-center">
                            Deal signed! Review the optimized financial details on the right panel.
                          </div>
                        )}
                      </div>

                      {/* Custom typing option */}
                      {negotiationStep < 3 && (
                        <div className="flex gap-2">
                          <input
                            type="text"
                            className="flex-grow bg-slate-950/60 border border-slate-850 focus:border-[#10B981] rounded-xl px-4 py-2.5 text-xs text-slate-200 outline-none transition-colors"
                            placeholder="Type customized counter argument (e.g. 'Based on my Go pipeline impact...')"
                            value={customNegotiationInput}
                            onChange={(e) => setCustomNegotiationInput(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') handleCustomNegotiateInput();
                            }}
                          />
                          <button
                            onClick={handleCustomNegotiateInput}
                            className="px-4 bg-[#10B981] hover:bg-[#059669] text-slate-950 rounded-xl text-xs font-bold cursor-pointer transition-colors flex-shrink-0"
                          >
                            Send
                          </button>
                        </div>
                      )}

                    </div>

                  </div>
                )}

              </div>

              {/* RIGHT SUB-WORKSPACE: Highlight & Confidence Analytics Area */}
              <div className="xl:col-span-4 space-y-4">
                
                {/* Custom STAR Tag highlighter visualizer box */}
                {currentCategory === 'behavioral' && (
                  <div className="bg-slate-900/30 border border-slate-800/80 rounded-3xl p-5 shadow-2xl space-y-3 min-h-[160px]">
                    <div className="text-xs font-black uppercase tracking-widest text-slate-500 border-b border-slate-800 pb-2">
                      STAR Structure Tag Check
                    </div>
                    <div className="max-h-[220px] overflow-y-auto pr-1">
                      {renderHighlightedSTAR(activeAnswer)}
                    </div>
                  </div>
                )}

                {/* Real-time confidence analyzer block */}
                {currentCategory !== 'salary' && (
                  <div className="space-y-4">
                    {/* Gemini AI Coach Review Card */}
                    {aiEvaluations[activeQuestionObj.id] && (
                      <div className="bg-gradient-to-br from-amber-500/10 to-indigo-500/5 border border-amber-500/20 rounded-3xl p-5 shadow-2xl space-y-3 animate-in zoom-in-95 duration-500 text-left">
                        <div className="text-xs font-black uppercase tracking-widest text-amber-400 border-b border-amber-500/10 pb-2 flex items-center justify-between">
                          <span className="flex items-center space-x-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
                            <span>Gemini AI Coach Review</span>
                          </span>
                          <span className="text-[10px] bg-amber-500 text-slate-950 px-2 py-0.5 rounded-lg font-black">
                            {aiEvaluations[activeQuestionObj.id].score}/100
                          </span>
                        </div>
                        
                        <p className="text-[11px] leading-relaxed text-slate-300 font-medium">
                          {aiEvaluations[activeQuestionObj.id].evaluation}
                        </p>

                        {aiEvaluations[activeQuestionObj.id].starAnalysis && (
                          <div className="text-[10px] space-y-1.5 pt-2 border-t border-amber-500/10 leading-normal">
                            <div className="text-slate-500 font-black uppercase tracking-wider text-left">STAR Breakdown:</div>
                            <div className="text-slate-400 text-left"><strong className="text-sky-400 font-bold">S:</strong> {aiEvaluations[activeQuestionObj.id].starAnalysis.s}</div>
                            <div className="text-slate-400 text-left"><strong className="text-purple-400 font-bold">T:</strong> {aiEvaluations[activeQuestionObj.id].starAnalysis.t}</div>
                            <div className="text-slate-400 text-left"><strong className="text-amber-400 font-bold">A:</strong> {aiEvaluations[activeQuestionObj.id].starAnalysis.a}</div>
                            <div className="text-slate-400 text-left"><strong className="text-emerald-400 font-bold">R:</strong> {aiEvaluations[activeQuestionObj.id].starAnalysis.r}</div>
                          </div>
                        )}

                        {aiEvaluations[activeQuestionObj.id].tips && aiEvaluations[activeQuestionObj.id].tips.length > 0 && (
                          <div className="text-[10px] space-y-1 pt-2 border-t border-amber-500/10 text-left">
                            <div className="text-slate-500 font-black uppercase tracking-wider">Coach Tips:</div>
                            <ul className="list-disc pl-3 text-slate-455 font-semibold space-y-0.5">
                              {aiEvaluations[activeQuestionObj.id].tips.map((t, idx) => (
                                <li key={idx}>{t}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="bg-slate-900/30 border border-slate-800/80 rounded-3xl p-5 shadow-2xl space-y-4">
                      <div className="text-xs font-black uppercase tracking-widest text-slate-500 border-b border-slate-800 pb-2 flex items-center justify-between">
                        <span>Response Intelligence</span>
                        <span className="text-[10px] text-slate-650">Speech Metrics</span>
                      </div>

                      <div className="space-y-3 text-left">
                        <div className="flex justify-between text-[11px] font-bold text-slate-400">
                          <span>Confidence Score</span>
                          <span className="text-rose-400 font-bold">{confidence.score}/100</span>
                        </div>
                        
                        <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-850">
                          <div 
                            className="h-full bg-rose-500 transition-all duration-500"
                            style={{ width: `${confidence.score}%` }}
                          ></div>
                        </div>
                        
                        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wide">
                          Status: <span className="text-slate-300 font-semibold">{confidence.rating}</span>
                        </div>
                      </div>

                      {/* Word choice alert warning */}
                      <div className="space-y-2 text-left">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">
                          Filler Word Warnings
                        </span>
                        {confidence.fillerCount > 0 ? (
                          <div className="p-3 bg-rose-500/5 border border-rose-500/25 rounded-2xl space-y-1">
                            <div className="flex items-center space-x-1.5 text-rose-400 text-[10px] font-bold uppercase tracking-wider">
                              <AlertCircle className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                              <span>Pacing warnings ({confidence.fillerCount} found)</span>
                            </div>
                            <p className="text-[10px] text-slate-400 leading-normal">
                              Try substituting: <strong className="text-slate-300">{confidence.fillerList.join(', ')}</strong> with structured pauses.
                            </p>
                          </div>
                        ) : (
                          <div className="p-3 bg-emerald-500/5 border border-emerald-500/25 rounded-2xl flex items-center space-x-1.5 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                            <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                            <span>No critical filler words detected!</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Salary Package tracking panel (Salary Battleground tab only) */}
                {currentCategory === 'salary' && (
                  <div className="bg-slate-900/30 border border-slate-800/80 rounded-3xl p-5 shadow-2xl space-y-4">
                    <div className="text-xs font-black uppercase tracking-widest text-slate-500 border-b border-slate-800 pb-2">
                      Compensation Valuation
                    </div>

                    <div className="space-y-3.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-400 font-semibold">Starting base offer</span>
                        <span className="font-mono text-slate-400 font-bold">$80,000</span>
                      </div>
                      
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-300 font-bold">Negotiated Base Salary</span>
                        <span className="font-mono text-[#10B981] font-extrabold text-base">
                          ${currentNegotiationOffer.base.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-400 font-semibold">Signing cash bonus</span>
                        <span className="font-mono text-amber-500 font-bold">
                          ${currentNegotiationOffer.signing.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-400 font-semibold">Stock Options (Units)</span>
                        <span className="font-mono text-indigo-400 font-bold">
                          {currentNegotiationOffer.stock.toLocaleString()}
                        </span>
                      </div>

                      <div className="flex justify-between items-center text-xs">
                        <span className="text-slate-400 font-semibold">Vacation Allocation</span>
                        <span className="font-mono text-sky-400 font-bold">
                          {currentNegotiationOffer.vacation} days
                        </span>
                      </div>

                      {/* Cumulative increase value */}
                      {currentNegotiationOffer.base > 80000 || currentNegotiationOffer.signing > 0 ? (
                        <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/25 text-[#10B981] text-xs font-bold rounded-2xl flex items-center justify-between">
                          <span>Total financial gain:</span>
                          <span className="font-mono">
                            +${(
                              (currentNegotiationOffer.base - 80000) + 
                              currentNegotiationOffer.signing
                            ).toLocaleString()}
                          </span>
                        </div>
                      ) : (
                        <div className="p-3 bg-slate-950/60 border border-slate-850 text-slate-500 text-[10px] font-bold rounded-xl text-center">
                          Counter-offer to expand compensation metrics.
                        </div>
                      )}
                    </div>
                  </div>
                )}

              </div>

            </div>

          </div>

        </div>
      </div>

      {/* 4. Ready For Battle Certificate Modal popup */}
      {showCertificate && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative bg-slate-900 border-2 border-amber-500/40 rounded-3xl max-w-2xl w-full p-8 shadow-[0_0_50px_rgba(245,158,11,0.15)] flex flex-col space-y-6 text-center animate-in zoom-in-95 duration-500">
            
            {/* Ambient gold rings background */}
            <div className="absolute inset-0 border border-amber-500/10 rounded-[22px] m-1 pointer-events-none"></div>

            <div className="flex flex-col items-center">
              <Award className="w-16 h-16 text-amber-400 animate-bounce mb-3" />
              
              <div className="text-[10px] text-amber-500 font-black uppercase tracking-[0.3em] mb-1">
                CareerBoost AI Certification
              </div>
              <h2 className="text-2xl font-black text-white tracking-tight">
                CERTIFICATE OF JOB COMBAT READINESS
              </h2>
              <p className="text-slate-400 text-xs mt-1.5 max-w-md leading-relaxed">
                This document registers that the candidate has completed operational scenario protocols, STAR formatting training, and compensation negotiation simulation.
              </p>
            </div>

            {/* Candidate details panel */}
            <div className="bg-slate-950/60 p-6 border border-slate-850 rounded-2xl space-y-4 max-w-lg mx-auto w-full text-left">
              <div className="flex justify-between items-center text-xs border-b border-slate-850 pb-2.5">
                <span className="text-slate-500 uppercase font-black tracking-wider text-[10px]">Candidate Profile</span>
                <span className="font-bold text-white">Mayur Gavali</span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-slate-500 uppercase font-black tracking-wider text-[9px] block">Elevator Hook</span>
                  <span className="text-xs font-bold text-indigo-400">Elite Level Check</span>
                </div>
                <div>
                  <span className="text-slate-500 uppercase font-black tracking-wider text-[9px] block">STAR Adherence</span>
                  <span className="text-xs font-bold text-purple-400">Verified Structuring</span>
                </div>
                <div>
                  <span className="text-slate-500 uppercase font-black tracking-wider text-[9px] block">Negotation gains</span>
                  <span className="text-xs font-bold text-[#10B981]">
                    +${(
                      (currentNegotiationOffer.base - 80000) + 
                      currentNegotiationOffer.signing
                    ).toLocaleString()} Base + Bonuses
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 uppercase font-black tracking-wider text-[9px] block">filler word control</span>
                  <span className="text-xs font-bold text-sky-400">Conversational Master</span>
                </div>
              </div>

              <div className="text-[9px] text-slate-550 border-t border-slate-850 pt-2.5 text-center uppercase tracking-wider font-semibold">
                Authorization Code: CB-COMBAT-{Math.floor(100000 + Math.random() * 900000)}
              </div>
            </div>

            {/* Cert actions */}
            <div className="flex justify-center space-x-3.5 pt-2">
              <button
                onClick={() => window.print()}
                className="bg-amber-500 hover:bg-amber-600 text-slate-950 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer transition-all flex items-center space-x-2"
              >
                <Printer className="w-4 h-4" />
                <span>Print Document</span>
              </button>
              <button
                onClick={() => setShowCertificate(false)}
                className="bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-300 px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider cursor-pointer transition-all"
              >
                Return to Command Center
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default InterviewPractice;
