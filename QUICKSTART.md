# Quick Start Guide - Ancestra

Get Ancestra up and running in 5 minutes!

## Prerequisites Check

- [ ] Node.js 18+ installed (`node --version`)
- [ ] Python 3.9+ installed (`python --version`)
- [ ] OpenAI API key (get from https://platform.openai.com/api-keys)
- [ ] MongoDB (optional, for leaderboard features)

## Step 1: Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# Windows:
venv\Scripts\activate
# Linux/Mac:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
# Windows:
copy .env.example .env
# Linux/Mac:
cp .env.example .env

# Edit .env and add your OpenAI API key
# OPENAI_API_KEY=sk-your-key-here
```

## Step 2: Start Backend (30 seconds)

```bash
# Make sure you're in backend directory with venv activated
python main.py
```

Backend should now be running on `http://localhost:8000`

## Step 3: Frontend Setup (2 minutes)

Open a new terminal:

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install
```

## Step 4: Start Frontend (30 seconds)

```bash
# Start development server
npm run dev
```

Frontend should now be running on `http://localhost:3000`

## Step 5: Open in Browser

Open `http://localhost:3000` in your browser and start exploring!

## Quick Test

1. **Test Grandma AI**: Go to `/grandma-ai` and ask: "Tell me about the Taj Mahal"
2. **Test Heritage Explorer**: Go to `/explore-heritage` and browse sites
3. **Test Quiz**: Click on any heritage site and take its quiz
4. **Test VR**: Go to `/vr-tours` and explore 360° views

## Troubleshooting

### Backend won't start
- Check if port 8000 is already in use
- Verify OpenAI API key is set in `.env`
- Make sure all dependencies are installed

### Frontend won't start
- Check if port 3000 is already in use
- Verify Node.js version is 18+
- Delete `node_modules` and run `npm install` again

### API calls failing
- Verify backend is running on port 8000
- Check browser console for CORS errors
- Verify OpenAI API key is valid

### Images not loading
- Some images are from Wikipedia and may take time to load
- Check internet connection
- Images will fallback to placeholder if unavailable

## Next Steps

- Read the full [README.md](README.md) for detailed documentation
- Check [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment
- Customize heritage sites in `backend/data/heritage_sites.json`
- Add more quizzes in `backend/data/quizzes.json`

## Need Help?

- Check the main README for detailed information
- Review error messages in terminal/console
- Verify all environment variables are set correctly

Happy exploring! 🏛️✨

