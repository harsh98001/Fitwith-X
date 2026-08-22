import React, { useEffect, useRef, useState } from "react";
import {
  Apple,
  Bot,
  Brain,
  CheckCircle2,
  ChevronDown,
  Dumbbell,
  Flame,
  MessageSquare,
  Send,
  Sparkles,
  User,
  X,
  Zap,
} from "lucide-react";
import { getEffectiveTargets } from "../../utils/calculations";

const QUICK_PROMPTS = [
  "⚡ How do I break a fat loss plateau?",
  "🪙 Suggest a high-protein dinner under ₹100",
  "🏋️ Fix my bench press shoulder pain",
  "🧠 Mental burnout protocol to boost focus",
  "💊 How should I dose Creatine Monohydrate?",
];

export default function FitwithAI({ profile, todayEntry }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const targets = getEffectiveTargets(profile);

  const [messages, setMessages] = useState([
    {
      id: "m-welcome",
      sender: "ai",
      text: `Hey ${profile.name || "Athlete"}! 👋 I'm your **Fitwith AI Copilot**. I'm calibrated for your **${profile.goal || "Fitness"}** protocol (Target: ${targets.calories} kcal, ${targets.protein}g protein). How can I optimize your training, budget meals, or recovery today?`,
      time: "Just now",
    },
  ]);

  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  function generateAIResponse(userQuery) {
    const q = userQuery.toLowerCase();
    const userName = profile.name ? profile.name.split(" ")[0] : "Athlete";

    if (q.includes("budget") || q.includes("₹") || q.includes("100") || q.includes("cheap") || q.includes("dinner") || q.includes("eat")) {
      return `Here is a high-yield **Budget High-Protein Plan** under ₹100 ($1.50) for ${userName}:

1. **Soya Chunks & Double Egg Curry**:
   - 60g Soya chunks (32g protein) + 2 Whole eggs (12g protein) + 2 rotis.
   - **Total Protein:** 44g | **Cost:** ~₹50 ($0.65).
2. **Sattu Power Drink**:
   - 50g Chana sattu in chilled water with lemon + black salt.
   - **Total Protein:** 24g | **Cost:** ~₹25.

💡 *Check our **Meal Corner** tab to log these in 1 tap!*`;
    }

    if (q.includes("plateau") || q.includes("fat loss") || q.includes("shred") || q.includes("lose weight")) {
      return `To break your plateau on the **${profile.goal}** protocol:

1. **Recalibrate NEAT**: Increase daily steps from current level to **${targets.steps + 2000} steps/day**. Non-exercise activity burns 3x more calories than gym cardio.
2. **Protein Thermogenesis**: Ensure you hit **${targets.protein}g protein daily**. Digesting protein burns 25-30% of its calories automatically.
3. **24-Hour Refeed**: Eat at maintenance calories (${targets.calories + 300} kcal) on Saturday to reset leptin and thyroid T3 output.`;
    }

    if (q.includes("bench") || q.includes("shoulder") || q.includes("squat") || q.includes("form") || q.includes("pain")) {
      return `Here is the **Biomechanics Checklist** for healthy, pain-free lifts:

- **Bench Press**: Retract and depress your scapulae into your back pockets. Tuck elbows to ~45° (not 90° flare). Touch bar to lower sternum.
- **Squats**: Screw your feet into the floor to activate the gluteus medius and prevent knee collapse (valgus).
- **Deadlift**: Pull the slack out of the barbell before initiating leg drive.

🛡️ *Tip: On Cult Pro & Titan tiers, our human master mentors review your video lifts!*`;
    }

    if (q.includes("mental") || q.includes("burnout") || q.includes("stress") || q.includes("career") || q.includes("focus")) {
      return `Here is your **Mental Resilience & Executive Performance Protocol**:

1. **Zone 2 Cardio Neurogenesis**: 20 mins of brisk walking triggers BDNF (Brain-Derived Neurotrophic Factor), boosting mental clarity and problem solving.
2. **Cold Finish**: 60 seconds cold shower post workout stimulates a 250% sustained dopamine increase lasting 3 hours.
3. **Magnesium Glycinate**: 300mg before bed reduces nervous system tension and optimizes deep REM sleep.`;
    }

    if (q.includes("creatine") || q.includes("supplement") || q.includes("whey")) {
      return `**Precision Supplementation Guide**:

- **Creatine Monohydrate**: Take **5g daily** consistently (no loading required). Enhances ATP regeneration and lean muscle cell volumization.
- **Whey Isolate**: 1 scoop post-workout with 25g fast-acting protein to stimulate muscle protein synthesis (MPS).
- **Caffeine**: 150-200mg taken 45 minutes pre-workout to maximize motor unit recruitment.`;
    }

    return `Great question, ${userName}! Based on your current **${profile.workoutSplit || "PPL Split"}** and daily **${targets.calories} kcal** target:

- **Key Focus**: Consistency in hitting **${targets.protein}g protein** and **${targets.water}L hydration** today.
- **Action Step**: Complete today's scheduled training, log your biometrics in the Tracker tab, and get 7.5+ hours of restorative sleep tonight.

Feel free to ask about any specific workout movement, meal prep idea, or subscription perk!`;
  }

  function handleSend(e) {
    e?.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    const userMsg = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: userText,
      time: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const aiReply = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: generateAIResponse(userText),
        time: "Just now",
      };
      setMessages((prev) => [...prev, aiReply]);
      setIsTyping(false);
    }, 800);
  }

  function handlePromptClick(promptText) {
    setInput(promptText);
  }

  return (
    <>
      {/* Floating AI Trigger Button */}
      <button
        className={`fitwith-ai-fab ${isOpen ? "active" : ""}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open Fitwith AI Coach"
      >
        <div className="ai-fab-glow" />
        <Bot size={22} className="ai-fab-icon" />
        <span className="ai-fab-label">AI Coach</span>
        <span className="ai-fab-badge">24/7</span>
      </button>

      {/* AI Chat Drawer / Modal */}
      {isOpen && (
        <div className="fitwith-ai-drawer glass-card">
          <div className="ai-drawer-header">
            <div className="ai-header-info">
              <div className="ai-avatar-icon">
                <Bot size={20} color="var(--volt)" />
                <span className="ai-status-dot" />
              </div>
              <div>
                <strong className="ai-header-name">Fitwith AI Copilot</strong>
                <span className="ai-header-sub">
                  Calibrated for {profile.name?.split(" ")[0] || "Athlete"} • {profile.goal}
                </span>
              </div>
            </div>

            <button
              className="ai-close-btn"
              onClick={() => setIsOpen(false)}
              aria-label="Close AI Coach"
            >
              <X size={18} />
            </button>
          </div>

          {/* Chat Messages */}
          <div className="ai-messages-area">
            {messages.map((m) => (
              <div key={m.id} className={`ai-message-bubble ${m.sender}`}>
                <div className="msg-avatar">
                  {m.sender === "ai" ? <Bot size={14} /> : <User size={14} />}
                </div>
                <div className="msg-content">
                  <div className="msg-text">
                    {m.text.split("\n").map((line, idx) => (
                      <p key={idx}>{line}</p>
                    ))}
                  </div>
                  <span className="msg-time">{m.time}</span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="ai-message-bubble ai typing">
                <div className="msg-avatar">
                  <Bot size={14} />
                </div>
                <div className="typing-dots">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          <div className="ai-quick-prompts-bar">
            {QUICK_PROMPTS.map((p, idx) => (
              <button
                key={idx}
                className="ai-prompt-chip"
                onClick={() => handlePromptClick(p)}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Chat Input */}
          <form className="ai-input-form" onSubmit={handleSend}>
            <input
              type="text"
              className="ai-input-field"
              placeholder="Ask about budget meals, form, macros, burnout..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="ai-send-btn" disabled={!input.trim()}>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
