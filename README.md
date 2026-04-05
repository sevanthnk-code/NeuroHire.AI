# 🧠 NeuroHire AI - Next-Gen Interview Platform

NeuroHire is a premium, AI-powered interview preparation platform that uses real-time biometrics and Large Language Models to help candidates master the art of the interview.

![NeuroHire Banner](https://images.unsplash.com/photo-1573164746234-972fd0eb7f32?auto=format&fit=crop&q=80&w=2069)

## 🚀 Key Features

- **AI Interviewer**: Realistic, role-specific interview simulations powered by OpenAI's GPT-4o.
- **Biometric Feedback**: Real-time eye-tracking and emotion detection using MediaPipe Face Mesh.
- **CV Analyzer**: Intelligent resume parsing and optimization suggestions.
- **Dynamic Analytics**: Comprehensive performance dashboards with Recharts.
- **Verified Certification**: Automated certificate generation with unique QR verification.
- **Glassmorphic UI**: High-end, modern design with smooth Framer Motion animations.

## 🛠️ Tech Stack

**Frontend:**
- React 19 + Vite
- Framer Motion (Animations)
- Recharts (Data Visualization)
- Lucide React (Icons)
- MediaPipe (AI Vision)

**Backend:**
- Node.js & Express
- MongoDB / Mongoose
- OpenAI API (GPT-4o-mini)
- jsPDF & html2canvas (Certificate Generation)

## 📦 Project Structure

```text
AI WORKS/
├── neurohire/          # React Frontend (Vite)
└── neurohire-backend/  # Express Backend (Node.js)
```

## 🎯 Getting Started

### Prerequisites
- Node.js (v18+)
- OpenAI API Key
- MongoDB (Optional for full persistence)

### Installation

1. **Clone the repo:**
   ```bash
   git clone <your-repo-url>
   cd neurohire-app
   ```

2. **Setup Backend:**
   ```bash
   cd neurohire-backend
   npm install
   # Create a .env file with OPENAI_API_KEY and MONGO_URI
   node server.js
   ```

3. **Setup Frontend:**
   ```bash
   cd ../neurohire
   npm install
   npm run dev
   ```

---
Built with ❤️ for the future of recruitment.
