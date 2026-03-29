# 💰 PocketGuru AI – Autonomous Financial Co-Pilot

> **Transforming Reactive Expense Tracking into Proactive Financial Intelligence.**

PocketGuru AI is a production-level **Autonomous Financial OS** designed to act as your personal high-performance co-pilot. Unlike traditional apps that simply record what you've spent, PocketGuru uses a **multi-agent AI pipeline** to predict your financial future, detect behavioral anomalies, and execute autonomous risk mitigation.

---

## 🧠 The Multi-Agent Intelligence Engine

PocketGuru is powered by a sophisticated sequential agent orchestration layer (`src/lib/agents/`):

1.  **🕵️ Insights Agent**: Analyzes transaction vectors to detect behavioral patterns (e.g., weekend spending spikes, subscription fatigue).
2.  **⚖️ Risk Agent**: Calculates "Days-to-Zero" liquidity and predicts hazard points in your cash flow.
3.  **📉 Budget Agent**: Formulates dynamic autopilot constraints based on real-time risk severity.
4.  **🔮 Prediction Agent**: Simulates long-term wealth trajectories using 7%, 12%, and 20% compound annual growth rate (CAGR) models.
5.  **🎙️ Coach Agent**: Synthesizes all upstream intelligence into a human-readable, high-density **Morning Intelligence Briefing**.

---

## ⚡ Core Features

### 1. Morning Intelligence Briefing
A typewriter-effect AI interface on the main dashboard that provides a proactive summary of your financial status, behavioral discoveries, and system predictions.

### 2. Interactive Future simulation
A sandbox environment (`/simulation`) where users can visualize their wealth trajectory over 5–20 years using interactive sliders and high-fidelity Recharts AreaCharts.

### 3. AI Transaction Ledger
A high-density premium fintech ledger (`/transactions`) featuring:
- **Autonomous Categorization**: AI heuristic engine that maps entities like "School Fees" or "SIP" to appropriate financial buckets (Needs, Wants, Savings).
- **Two-Step Resolution**: Verification flow for AI-detected categories.
- **Persistence**: Live synchronization with `localStorage` (and scalable to Supabase).

### 4. Goal Autopilot
An autonomous goal-tracking system (`/goals`) where AI agents "sweep" surplus liquidity into your targets. Includes a real-time "Autonomous Decision Audit" feed showing every move the AI makes.

### 5. Gamified AI Academy
A "Duolingo-style" financial education engine (`/learn`) featuring:
- Interactive modules & lessons.
- Terminal Quizzes with AI-generated hints.
- XP, Streaks, and Badge progression system.

---

## 🛠️ Technology Stack

*   **Framework**: [Next.js 16.2.1](https://nextjs.org/) (App Router, Turbopack)
*   **Intelligence**: [Google Gemini 1.5 Flash](https://aistudio.google.com/) (Reasoning) & [Groq Llama 3](https://groq.com/) (Speed)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Vanilla CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/) (Spring physics, Staggered entrance)
*   **Persistence**: [Supabase](https://supabase.com/) & [Prisma](https://www.prisma.io/)
*   **Icons/Charts**: [Lucide React](https://lucide.dev/) & [Recharts](https://recharts.org/)

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- Gemini API Key
- Supabase Project (PostgreSQL)

### Installation

1.  **Clone and Install**:
    ```bash
    git clone https://github.com/your-username/pocket-guru.git
    cd pocket-guru
    npm install
    ```

2.  **Environment Setup**:
    Create a `.env` file in the root directory:
    ```env
    GEMINI_API_KEY=your_key_here
    GROQ_API_KEY=your_key_here
    DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[REF].supabase.co:5432/postgres"
    NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
    CLERK_SECRET_KEY=sk_test_...
    ```

3.  **Initialize Database**:
    ```bash
    npx prisma generate
    npx prisma db push
    ```

4.  **Run Development Server**:
    ```bash
    npm run dev
    ```

---

## 🛡️ Design Philosophy

PocketGuru adopts a **"Stripe-meets-Apple"** aesthetic:
- **Glassmorphism**: Layered transparency and background blurs.
- **Vibrant Gradients**: High-contrast `orange → green` accents representing financial growth.
- **High Density**: Professional typography and data-rich layouts for power users.
- **Micro-interactions**: Subtle hover effects and scale transforms for a premium feel.

---

*Built with ❤️ for the future of Autonomous Finance.*
