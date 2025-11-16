# Ancestra Setup Checklist

Use this checklist to ensure everything is set up correctly.

## Pre-Installation

- [ ] Node.js 18+ installed (`node --version`)
- [ ] Python 3.9+ installed (`python --version`)
- [ ] Git installed (if cloning from repository)
- [ ] OpenAI API key obtained (https://platform.openai.com/api-keys)
- [ ] MongoDB installed (optional, for leaderboard)

## Backend Setup

- [ ] Navigated to `backend/` directory
- [ ] Created virtual environment (`python -m venv venv`)
- [ ] Activated virtual environment
- [ ] Installed dependencies (`pip install -r requirements.txt`)
- [ ] Created `.env` file from `.env.example`
- [ ] Added OpenAI API key to `.env`
- [ ] (Optional) Added MongoDB URI to `.env`
- [ ] Backend starts without errors (`python main.py`)
- [ ] Backend accessible at `http://localhost:8000`
- [ ] API endpoint `/` returns JSON response

## Frontend Setup

- [ ] Navigated to `frontend/` directory
- [ ] Installed dependencies (`npm install`)
- [ ] No installation errors
- [ ] Frontend starts without errors (`npm run dev`)
- [ ] Frontend accessible at `http://localhost:3000`
- [ ] Homepage loads correctly

## Functionality Tests

### Navigation
- [ ] Navbar displays correctly
- [ ] All navigation links work
- [ ] Mobile menu works (if testing on mobile)

### Home Page
- [ ] Hero section displays
- [ ] Feature cards show
- [ ] Buttons link to correct pages
- [ ] Animations work smoothly

### Grandma AI
- [ ] Chat interface loads
- [ ] Can send messages
- [ ] AI responds (requires OpenAI API key)
- [ ] Language selector works
- [ ] TTS button works (if available)
- [ ] Suggested questions work

### Heritage Explorer
- [ ] All heritage sites display
- [ ] Images load (may take time)
- [ ] Search functionality works
- [ ] Category filters work
- [ ] Clicking site opens detail page

### Heritage Detail
- [ ] Site information displays
- [ ] Image loads
- [ ] Historical facts show
- [ ] AI Explanation button works
- [ ] VR Tour button links correctly
- [ ] Quiz button links correctly

### Quiz Page
- [ ] Quiz questions load
- [ ] Can select answers
- [ ] Submit button works
- [ ] Results display correctly
- [ ] Score calculation works
- [ ] Badge displays
- [ ] Leaderboard shows (if MongoDB enabled)
- [ ] Retake quiz works

### VR Tours
- [ ] VR page loads
- [ ] Site selection works
- [ ] 360° viewer displays
- [ ] Can rotate view (click and drag)
- [ ] Can zoom (scroll)
- [ ] Navigation buttons work

### About & Contact
- [ ] About page displays correctly
- [ ] Contact form displays
- [ ] Form validation works

## API Tests

### Backend API
- [ ] `GET /` - Returns API info
- [ ] `POST /api/chat` - Chat endpoint works
- [ ] `POST /api/chat/tts` - TTS endpoint works
- [ ] `GET /api/heritage` - Returns all sites
- [ ] `GET /api/heritage/{id}` - Returns specific site
- [ ] `GET /api/quizzes` - Returns all quizzes
- [ ] `GET /api/quizzes/{id}` - Returns specific quiz
- [ ] `POST /api/quizzes/{id}/submit` - Submits quiz
- [ ] `GET /api/leaderboard/{id}` - Returns leaderboard

## Browser Compatibility

- [ ] Works in Chrome
- [ ] Works in Firefox
- [ ] Works in Safari
- [ ] Works in Edge
- [ ] Mobile responsive

## Performance

- [ ] Pages load quickly
- [ ] Images optimize properly
- [ ] No console errors
- [ ] No network errors (except expected API calls)

## Security

- [ ] `.env` file not committed to git
- [ ] API keys not exposed in frontend
- [ ] CORS configured correctly

## Documentation

- [ ] README.md reviewed
- [ ] QUICKSTART.md reviewed
- [ ] DEPLOYMENT.md reviewed (if deploying)

## Troubleshooting Common Issues

### Backend Issues
- [ ] Port 8000 not in use
- [ ] OpenAI API key is valid
- [ ] All Python packages installed
- [ ] Virtual environment activated

### Frontend Issues
- [ ] Port 3000 not in use
- [ ] Node modules installed
- [ ] No conflicting dependencies
- [ ] Browser cache cleared

### API Connection Issues
- [ ] Backend is running
- [ ] CORS configured correctly
- [ ] Network requests not blocked
- [ ] API endpoints accessible

### Image Loading Issues
- [ ] Internet connection active
- [ ] Wikipedia images accessible
- [ ] No CORS issues with image sources
- [ ] Fallback images work

## Ready for Production?

- [ ] All tests pass
- [ ] Environment variables set for production
- [ ] API keys secured
- [ ] Build process works (`npm run build`)
- [ ] No sensitive data in code
- [ ] Error handling implemented
- [ ] Loading states implemented
- [ ] Mobile responsive
- [ ] Performance optimized

---

**Status**: ⬜ Not Started | 🟡 In Progress | ✅ Complete

Mark items as you complete them to track your setup progress!

