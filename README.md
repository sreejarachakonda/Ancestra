# Ancestra – AI Powered Heritage & Culture Experience Platform

An immersive, AI-powered platform for Gen-Z to learn about Indian heritage, culture, ancient stories, temples, kings, dynasties, and history through interactive experiences.

## 🌟 Features

### 1. AI Grandma Chatbot
- **Name**: Grandma
- **Tone**: Ancient Indian grandmother style
- **Capabilities**:
  - Answers questions about heritage, culture, temples, dance forms, kingdoms, rituals, festivals, myths, legends, epic tales
  - Detailed storytelling
  - Explains history like bedtime stories
  - Culturally correct responses
  - Multilingual output: Telugu, Hindi, English
  - Voice narration using TTS

### 2. Heritage Content
Explore 15+ major Indian heritage sites including:
- Taj Mahal
- Charminar
- Red Fort
- Qutub Minar
- Hampi
- Konark Sun Temple
- Meenakshi Temple
- Kedarnath
- Ramappa Temple
- Golden Temple
- Ajanta & Ellora
- India Gate
- Mysore Palace
- Khajuraho Temples

Each site includes:
- Correct historical images
- Detailed descriptions
- Key historical facts
- 360° VR views
- Quiz questions
- AI explanation

### 3. Interactive Quizzes
- MCQs for every heritage site
- Scoring system
- Leaderboard
- Gen-Z friendly badges
- Progress tracking

### 4. 360° / AR / VR Tours
- WebXR, Three.js powered
- Interactive scene rotation
- Immersive exploration
- AR overlay support

### 5. Design / UI
- Pastel color theme (beige, pink, muted brown, sandstone)
- Heritage-style fonts (Cormorant Garamond, Poppins)
- Smooth animations
- Antique but modern design
- Gen-Z friendly
- Fully responsive

## 🚀 Technology Stack

### Frontend
- React 18
- React Router DOM
- Three.js / React Three Fiber (for VR)
- Framer Motion (animations)
- Axios (API calls)
- Vite (build tool)

### Backend
- FastAPI
- OpenAI API (GPT-3.5-turbo)
- gTTS (Text-to-Speech)
- MongoDB (for quiz data, user progress)
- Python 3.9+

## 📋 Prerequisites

- Node.js 18+ and npm
- Python 3.9+
- MongoDB (optional, for leaderboard)
- OpenAI API key

## 🛠️ Installation

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate virtual environment:
- Windows:
```bash
venv\Scripts\activate
```
- Linux/Mac:
```bash
source venv/bin/activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Create `.env` file:
```bash
cp .env.example .env
```

6. Add your OpenAI API key to `.env`:
```
OPENAI_API_KEY=your_openai_api_key_here
MONGODB_URI=mongodb://localhost:27017/
DATABASE_NAME=ancestra
```

7. Run the backend server:
```bash
python main.py
```

The backend will run on `http://localhost:8000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## 📁 Project Structure

```
HackX/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── requirements.txt        # Python dependencies
│   ├── .env.example           # Environment variables template
│   └── data/
│       ├── heritage_sites.json # Heritage sites data
│       └── quizzes.json       # Quiz questions
├── frontend/
│   ├── src/
│   │   ├── components/        # React components
│   │   │   └── Navbar.jsx
│   │   ├── pages/             # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── GrandmaAI.jsx
│   │   │   ├── HeritageExplorer.jsx
│   │   │   ├── HeritageDetail.jsx
│   │   │   ├── QuizPage.jsx
│   │   │   ├── VRTours.jsx
│   │   │   ├── About.jsx
│   │   │   └── Contact.jsx
│   │   ├── App.jsx            # Main app component
│   │   ├── main.jsx           # Entry point
│   │   └── index.css          # Global styles
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🎯 API Endpoints

### Chat
- `POST /api/chat` - Chat with Grandma AI
- `POST /api/chat/tts` - Chat with text-to-speech

### Heritage
- `GET /api/heritage` - Get all heritage sites
- `GET /api/heritage/{site_id}` - Get specific heritage site

### Quizzes
- `GET /api/quizzes` - Get all quizzes
- `GET /api/quizzes/{quiz_id}` - Get specific quiz
- `POST /api/quizzes/{quiz_id}/submit` - Submit quiz answers
- `GET /api/leaderboard/{quiz_id}` - Get leaderboard

## 🎨 Design Theme

### Colors
- Pastel Beige: `#F5E6D3`
- Pastel Pink: `#F8D7DA`
- Pastel Brown: `#D4A574`
- Sandstone: `#E8D5B7`
- Soft Cream: `#FFF8F0`
- Muted Brown: `#B8956A`

### Fonts
- Headings: Cormorant Garamond (serif)
- Body: Poppins (sans-serif)

## 🔧 Configuration

### Environment Variables

**Backend (.env)**:
- `OPENAI_API_KEY`: Your OpenAI API key (required)
- `MONGODB_URI`: MongoDB connection string (optional)
- `DATABASE_NAME`: Database name (default: ancestra)

### Frontend
- API proxy configured in `vite.config.js`
- Backend URL: `http://localhost:8000`

## 📱 Pages

1. **Landing Page** (`/`) - Hero section, features, problem/solution
2. **AI Grandma Page** (`/grandma-ai`) - Chat interface with Grandma AI
3. **Heritage Explorer** (`/explore-heritage`) - Browse all heritage sites
4. **Individual Monument Page** (`/heritage/:id`) - Detailed site information
5. **Quiz Page** (`/quiz/:id`) - Interactive quizzes
6. **360° VR Page** (`/vr-tours`) - Virtual reality tours
7. **About Page** (`/about`) - Platform information
8. **Contact Page** (`/contact`) - Contact form

## 🚢 Deployment

### Backend Deployment

1. Set environment variables on your hosting platform
2. Install dependencies: `pip install -r requirements.txt`
3. Run with: `uvicorn main:app --host 0.0.0.0 --port 8000`

### Frontend Deployment

1. Build for production:
```bash
npm run build
```

2. Deploy the `dist` folder to your hosting service (Vercel, Netlify, etc.)

3. Update API URLs in production environment

## 🎓 Problem Statement

**Problem:**
Younger generations lack awareness of India's ancestral heritage. Physical accessibility to heritage sites is low. Traditional museum-style learning is boring for Gen-Z.

**Solution:**
Create an immersive AR/VR + AI powered platform for Indian heritage learning with AI narration, quizzes, 360° views, and multilingual support - making heritage education engaging, accessible, and fun for Gen-Z.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is created for educational purposes.

## 🙏 Acknowledgments

- OpenAI for GPT API
- Wikipedia for heritage site images
- Indian heritage sites and their rich history
- All contributors and supporters

## 📞 Support

For questions or support, please contact: contact@ancestra.in

---

**Built with ❤️ for preserving and sharing India's rich heritage**

