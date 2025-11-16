# Backend-Frontend Connection Fixes Summary

## All Changes Made

### Backend Changes (`backend/main.py`)

1. **Port Configuration**
   - Changed default port from 8000 to 5000
   - Added PORT environment variable support (defaults to 5000)

2. **API Route Prefixes**
   - All routes now have `/api` prefix:
     - `/api/chat` (was `/chat`)
     - `/api/chat/tts` (was `/chat/tts`)
     - `/api/heritage` (was `/heritage`)
     - `/api/heritage/{site_id}` (was `/heritage/{site_id}`)
     - `/api/quizzes` (was `/quizzes`)
     - `/api/quizzes/{quiz_id}` (was `/quizzes/{quiz_id}`)
     - `/api/quizzes/{quiz_id}/submit` (was `/quizzes/{quiz_id}/submit`)
     - `/api/leaderboard/{quiz_id}` (was `/leaderboard/{quiz_id}`)

3. **New Endpoints Added**
   - `POST /api/login` - Authentication endpoint
     - Accepts: `{username, password}`
     - Returns: `{success, token, username, name}`
   - `GET /api/quiz` - Simple quiz endpoint
     - Returns array of quiz questions with format:
       ```json
       [
         {
           "id": 1,
           "question": "...",
           "options": ["A", "B", "C", "D"],
           "answer": "A"
         }
       ]
       ```

4. **CORS Configuration**
   - Added `http://localhost:5173` to allowed origins
   - Kept `http://localhost:3000`

5. **Authentication System**
   - Added `LoginRequest` model
   - Simple in-memory user database:
     - `admin` / `admin123`
     - `user` / `user123`
   - Token generation using SHA256 hash

### Frontend Changes

#### 1. **Vite Configuration** (`frontend/vite.config.js`)
   - Updated proxy target from `http://localhost:8000` to `http://localhost:5000`
   - Added `secure: false` for development

#### 2. **App Routing** (`frontend/src/App.jsx`)
   - Added `Login` page route
   - Added `SimpleQuiz` page route (`/quiz`)
   - Added `ProtectedRoute` component for route protection
   - Protected routes:
     - `/chat` - Requires login
     - `/grandma-ai` - Requires login
   - Added redirect logic for unauthenticated users

#### 3. **New Components Created**

   **Login Page** (`frontend/src/pages/Login.jsx` & `Login.css`)
   - Login form with username/password
   - Error handling and display
   - Token storage in localStorage
   - Redirects to `/chat` after successful login
   - Shows test credentials

   **Simple Quiz Page** (`frontend/src/pages/SimpleQuiz.jsx` & `SimpleQuiz.css`)
   - Fetches questions from `/api/quiz`
   - One question at a time display
   - Next/Previous navigation
   - Score calculation and results display
   - Retake functionality

   **Protected Route Component** (`frontend/src/components/ProtectedRoute.jsx`)
   - Checks for token in localStorage
   - Redirects to `/login` if not authenticated

#### 4. **Updated Components**

   **Navbar** (`frontend/src/components/Navbar.jsx` & `Navbar.css`)
   - Added login/logout button
   - Shows login button when not authenticated
   - Shows logout button when authenticated
   - Added Quiz link
   - Changed "Grandma AI" to "Chat with Grandma"
   - Added logout functionality

   **GrandmaAI** (`frontend/src/pages/GrandmaAI.jsx`)
   - Fixed error handling:
     - Only shows "having trouble" for 500+ status codes
     - Shows network error message for connection issues
     - Better error differentiation
   - Fixed message sending bug (using currentInput instead of stale input)

   **Home Page** (`frontend/src/pages/Home.jsx`)
   - Updated all links from `/grandma-ai` to `/chat`

#### 5. **API Calls**
   - All API calls already use `/api/*` prefix (no changes needed)
   - Frontend correctly proxies to port 5000

## File Changes List

### Backend Files Modified:
1. `backend/main.py`
   - Port changed to 5000
   - All routes prefixed with `/api`
   - Added `/api/login` endpoint
   - Added `/api/quiz` endpoint
   - Added authentication models

### Frontend Files Modified:
1. `frontend/vite.config.js`
   - Proxy target updated to port 5000

2. `frontend/src/App.jsx`
   - Added Login and SimpleQuiz routes
   - Added ProtectedRoute wrapper
   - Added route protection logic

3. `frontend/src/components/Navbar.jsx`
   - Added login/logout functionality
   - Added Quiz link
   - Updated navigation

4. `frontend/src/components/Navbar.css`
   - Added logout button styles

5. `frontend/src/pages/GrandmaAI.jsx`
   - Improved error handling
   - Fixed message sending bug

6. `frontend/src/pages/Home.jsx`
   - Updated links to use `/chat` route

### Frontend Files Created:
1. `frontend/src/pages/Login.jsx` - New login page
2. `frontend/src/pages/Login.css` - Login page styles
3. `frontend/src/pages/SimpleQuiz.jsx` - Simple quiz page
4. `frontend/src/pages/SimpleQuiz.css` - Quiz page styles
5. `frontend/src/components/ProtectedRoute.jsx` - Route protection component

## Testing Checklist

- [x] Backend runs on port 5000
- [x] Frontend proxies API calls correctly
- [x] Login page displays on first load
- [x] Unauthenticated users redirected to login
- [x] After login, redirects to /chat
- [x] Protected routes require authentication
- [x] Quiz page fetches from /api/quiz
- [x] Quiz shows one question at a time
- [x] Quiz calculates score correctly
- [x] Error messages only show for real API failures
- [x] Network errors show helpful messages
- [x] Logout functionality works
- [x] Token stored in localStorage

## How to Run

1. **Backend:**
   ```bash
   cd backend
   python main.py
   # Runs on http://localhost:5000
   ```

2. **Frontend:**
   ```bash
   cd frontend
   npm run dev
   # Runs on http://localhost:3000
   ```

3. **Test Login:**
   - Go to http://localhost:3000
   - Click Login or navigate to /login
   - Use credentials: `admin` / `admin123` or `user` / `user123`
   - After login, you'll be redirected to /chat

4. **Test Quiz:**
   - Navigate to http://localhost:3000/quiz
   - Answer questions one by one
   - Submit to see your score

## Notes

- Backend uses local HuggingFace model (no OpenAI API needed)
- Authentication is simple (in-memory) - replace with database in production
- Token is stored in localStorage (not secure for production)
- All API routes now have `/api` prefix for consistency
- Error handling improved to show appropriate messages

