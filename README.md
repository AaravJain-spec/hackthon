# 🧠 NeuroLearn

**NeuroLearn** is an AI-powered adaptive learning platform designed to support students with diverse cognitive styles, including ADHD, Dyslexia, and Visual learning preferences. Built for the Hackathon 2026.

## 🚀 Key Features
- **Cognitive Profile AI**: Real-time neural scanning to detect learning patterns using NVIDIA NIM.
- **Adaptive Lesson Generator**: Generates 4 distinct learning styles (Visual, Story, Steps, Quiz) for any topic.
- **Study Buddy AI**: A patient, adaptive tutor that explains complex concepts simply.
- **Focus Mode**: AI-monitored Pomodoro timer with real-time attention tracking.
- **Dyslexia Tools**: Integrated OpenDyslexic fonts, Bionic reading, and accessibility controls.

## 🛠 Tech Stack
- **Frontend**: React, Vite, Tailwind CSS, Framer Motion.
- **Backend**: Node.js, Express.
- **AI Engine**: NVIDIA NIM (z-ai/glm5 model).

## 🏃 Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- NVIDIA NIM API Key

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd neurolearn
   ```

2. **Backend Setup**
   ```bash
   cd neurolearn-backend
   # Update .env with your NVIDIA_API_KEY
   npm install
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd neurolearn-frontend
   npm install
   npm run dev
   ```

## 📄 License
MIT

---
*Built with ❤️ for the Hackathon 2026 using NVIDIA NIM.*
