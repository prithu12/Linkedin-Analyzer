# 🔍 LinkedIn AI Analyzer

![LinkedIn AI Analyzer](https://img.shields.io/badge/AI-Powered-blue)
![Full Stack](https://img.shields.io/badge/Full%20Stack-MERN-green)
![Status](https://img.shields.io/badge/Status-Active-success)

## 🌟 Tagline
**An intelligent portfolio insights tool that analyzes LinkedIn profiles or project descriptions to suggest skills, roles, and improvements.**

---

## 🎯 Overview

LinkedIn AI Analyzer is a cutting-edge web application that combines **Full Stack Development** and **Artificial Intelligence** to provide:

- 📊 **Profile Analysis**: Analyze LinkedIn profiles or project descriptions
- 🎓 **Skill Insights**: AI-powered skill gap analysis and recommendations
- 💼 **Career Guidance**: Smart career path suggestions based on your profile
- 📈 **Visual Analytics**: Interactive charts and skill clouds
- 🤖 **AI Feedback**: Detailed improvement suggestions for your projects

---

## ✨ Core Features

### 🎨 Frontend Features
- Clean, modern UI with responsive design
- Interactive dashboard with real-time visualizations
- Profile/Project text input and analysis
- Skill cloud and career match displays
- User authentication with Google/LinkedIn OAuth

### ⚙️ Backend Features
- RESTful API with Express.js
- Secure authentication and session management
- AI integration with OpenAI GPT
- Profile parsing and data extraction
- Analytics tracking and storage

### 🧠 AI/ML Capabilities
- **Skill Gap Analysis**: Compare user skills vs trending job requirements
- **Career Recommendations**: Suggest matching job roles with alignment scores
- **Project Feedback**: Generate improvement suggestions
- **Sentiment Analysis**: Analyze tone and professionalism
- **Keyword Extraction**: Identify key technologies and skills

---

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React.js, Tailwind CSS, Recharts, Axios |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB Atlas |
| **AI/NLP** | Google Gemini API (with mock fallback) |
| **Authentication** | Passport.js, OAuth 2.0 (Google) |
| **Deployment** | Vercel (Both Frontend & Backend) |

---

## 🚀 Quick Start

### Local Development

### Prerequisites
```bash
Node.js >= 16.x
npm or yarn
MongoDB account (Atlas)
OpenAI API Key
```

### Installation

#### 1️⃣ Clone the repository
```bash
git clone https://github.com/yourusername/linkedin-ai-analyzer.git
cd linkedin-ai-analyzer
```

#### 2️⃣ Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

#### 3️⃣ Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env.local
npm start
```

### 🌐 Deploy to Vercel

See [QUICK_DEPLOY.md](./QUICK_DEPLOY.md) for step-by-step Vercel deployment instructions.

**Quick Summary:**
1. Push code to GitHub
2. Deploy backend to Vercel (set environment variables)
3. Update Google OAuth redirect URIs
4. Deploy frontend to Vercel (set API URL)
5. Update backend with frontend URL

---

## 📊 Example Usage

### Input Example:
```
"Developed a React travel app integrating Google Places API for itinerary 
recommendations. Implemented user authentication and responsive design."
```

### AI Output:
```json
{
  "detectedSkills": ["React", "API Integration", "Authentication", "Frontend Design"],
  "suggestions": [
    "Add performance optimization details (e.g., lazy loading, code splitting)",
    "Mention deployment platform (Vercel, Netlify, AWS)",
    "Include measurable outcomes (e.g., user count, response time)"
  ],
  "careerMatches": [
    { "role": "Frontend Developer", "alignment": 92 },
    { "role": "Full Stack Developer", "alignment": 83 },
    { "role": "React Developer", "alignment": 88 }
  ]
}
```

---

## 🏗️ Architecture

```
┌─────────────────┐
│  React Frontend │
└────────┬────────┘
         │
         ↓
┌─────────────────┐
│  API Gateway    │
│  (Express.js)   │
└────────┬────────┘
         │
    ┌────┴────┐
    ↓         ↓
┌─────────┐ ┌──────────┐
│ MongoDB │ │ OpenAI   │
│ Database│ │ GPT API  │
└─────────┘ └──────────┘
```

---

## 📂 Project Structure

```
linkedin-ai-analyzer/
├── backend/
│   ├── config/
│   │   ├── db.js
│   │   └── passport.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── analysisController.js
│   ├── models/
│   │   ├── User.js
│   │   └── Analysis.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── analysis.js
│   ├── services/
│   │   └── aiService.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── AnalysisForm.jsx
│   │   │   ├── SkillCloud.jsx
│   │   │   └── CareerMatch.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Profile.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── README.md
```

---

## 🔮 Future Enhancements

- [ ] AI chatbot for personalized career advice
- [ ] Integration with LinkedIn API for real-time data
- [ ] Resume PDF generator with improved sections
- [ ] AI-based recruiter dashboard for matching candidates
- [ ] Voice-based project summarizer (Speech-to-Text)
- [ ] Sentiment analysis of project write-ups
- [ ] AI resume ranker against job descriptions

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 👨‍💻 Author

**Prithu Raj**
- LinkedIn: [Your LinkedIn Profile](https://linkedin.com/in/prithu-raj)
- GitHub: [@yourusername](https://github.com/prithu12)
---

## 🙏 Acknowledgments

- Gemini for AI recommendations
- MongoDB Atlas for database hosting
- React and Node.js communities

---


Made with ❤️ 
