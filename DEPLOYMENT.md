# Deployment Guide for Ancestra

This guide covers deploying the Ancestra platform to production.

## Prerequisites

- Backend hosting (Heroku, Railway, Render, etc.)
- Frontend hosting (Vercel, Netlify, etc.)
- MongoDB Atlas account (optional, for leaderboard)
- OpenAI API key

## Backend Deployment

### Option 1: Railway / Render

1. **Create a new project** on Railway or Render
2. **Connect your repository** or push code
3. **Set environment variables**:
   - `OPENAI_API_KEY`: Your OpenAI API key
   - `MONGODB_URI`: MongoDB connection string (if using)
   - `DATABASE_NAME`: ancestra
4. **Set build command**: `pip install -r requirements.txt`
5. **Set start command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
6. **Deploy**

### Option 2: Heroku

1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create ancestra-backend`
4. Set environment variables:
```bash
heroku config:set OPENAI_API_KEY=your_key
heroku config:set MONGODB_URI=your_mongodb_uri
```
5. Deploy: `git push heroku main`

### Option 3: Docker

1. Create `Dockerfile`:
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

2. Build: `docker build -t ancestra-backend .`
3. Run: `docker run -p 8000:8000 --env-file .env ancestra-backend`

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. Install Vercel CLI: `npm i -g vercel`
2. Navigate to frontend: `cd frontend`
3. Deploy: `vercel`
4. Update API URL in production:
   - Create `.env.production`:
   ```
   VITE_API_URL=https://your-backend-url.com
   ```
   - Update `vite.config.js` to use environment variable

### Option 2: Netlify

1. Build: `npm run build`
2. Deploy `dist` folder to Netlify
3. Set environment variables in Netlify dashboard
4. Configure redirects for SPA routing

### Option 3: GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to `package.json`:
```json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}
```
3. Deploy: `npm run deploy`

## Environment Configuration

### Backend Production Environment

```env
OPENAI_API_KEY=your_production_key
MONGODB_URI=your_production_mongodb_uri
DATABASE_NAME=ancestra
CORS_ORIGINS=https://your-frontend-url.com
```

### Frontend Production Environment

Update `vite.config.js`:
```javascript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'https://your-backend-url.com',
        changeOrigin: true
      }
    }
  }
})
```

## MongoDB Setup (Optional)

1. Create MongoDB Atlas account
2. Create a cluster
3. Get connection string
4. Add to backend environment variables
5. Database will be created automatically

## CORS Configuration

Update `backend/main.py` CORS settings:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://localhost:5173",
        "https://your-frontend-url.com"  # Add production URL
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

## SSL/HTTPS

- Vercel/Netlify provide SSL automatically
- For custom domains, configure SSL certificates
- Ensure backend API uses HTTPS in production

## Monitoring

- Set up error tracking (Sentry, etc.)
- Monitor API usage and costs
- Set up logging for backend
- Track user analytics

## Performance Optimization

1. **Frontend**:
   - Enable compression
   - Optimize images
   - Use CDN for static assets
   - Enable caching

2. **Backend**:
   - Use connection pooling for MongoDB
   - Cache API responses where appropriate
   - Rate limiting for API endpoints
   - Monitor OpenAI API usage

## Troubleshooting

### CORS Errors
- Check CORS origins in backend
- Verify frontend URL is in allowed origins

### API Connection Issues
- Verify backend URL in frontend config
- Check environment variables
- Test API endpoints directly

### Build Errors
- Check Node.js/Python versions
- Verify all dependencies are installed
- Check for missing environment variables

## Post-Deployment Checklist

- [ ] Backend API is accessible
- [ ] Frontend loads correctly
- [ ] API calls work from frontend
- [ ] Environment variables are set
- [ ] CORS is configured correctly
- [ ] SSL/HTTPS is enabled
- [ ] MongoDB connection works (if used)
- [ ] OpenAI API key is valid
- [ ] All pages load correctly
- [ ] VR tours work
- [ ] Quizzes function properly
- [ ] Leaderboard saves data (if MongoDB enabled)

