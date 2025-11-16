from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
from transformers import AutoModelForCausalLM, AutoTokenizer
import torch
from gtts import gTTS
import io
import base64
from pymongo import MongoClient
import json

app = FastAPI(title="Ancestra API", version="0.104.1")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load local HuggingFace model
print("Loading local AI model (distilgpt2)...")
tokenizer = AutoTokenizer.from_pretrained("distilgpt2")
model = AutoModelForCausalLM.from_pretrained("distilgpt2")

# Set pad token if not present
if tokenizer.pad_token is None:
    tokenizer.pad_token = tokenizer.eos_token

print("Model loaded successfully!")

# MongoDB setup (optional, no env vars required)
try:
    client = MongoClient("mongodb://localhost:27017/")
    db = client["ancestra"]
except:
    db = None

# Request models
class ChatMessage(BaseModel):
    message: str
    language: str = "english"  # english, hindi, telugu
    conversation_history: Optional[List[dict]] = []

class QuizAnswer(BaseModel):
    quiz_id: str
    answers: List[int]  # List of selected option indices
    user_name: Optional[str] = "Anonymous"

class LoginRequest(BaseModel):
    username: str
    password: str

# Load heritage data
def load_heritage_data():
    with open("data/heritage_sites.json", "r", encoding="utf-8") as f:
        return json.load(f)

# Load quiz data
def load_quiz_data():
    with open("data/quizzes.json", "r", encoding="utf-8") as f:
        return json.load(f)

# Grandma AI System Prompt
def get_grandma_prompt(language: str):
    base_prompt = """You are Grandma, a wise and loving ancient Indian grandmother. You tell stories about Indian heritage, culture, temples, kings, dynasties, history, mythology, and traditions in a warm, emotional, and comforting way - just like a grandmother telling bedtime stories.

Your personality:
- Warm, wise, and emotionally connected
- Speaks like a traditional Indian grandmother
- Tells detailed stories with cultural richness
- Explains history through engaging narratives
- Includes mythology (Ramayana, Mahabharata, Shiva legends, Devi stories, regional folk tales)
- Always culturally accurate and respectful
- Uses expressions like "beta" (child), "puttar" (son), "amma" (mother) naturally

Topics you cover:
- Ancient Indian history and dynasties
- Temples and their stories
- Kings and their legacies
- Dance forms and classical arts
- Festivals and rituals
- Myths and legends
- Epic tales (Ramayana, Mahabharata)
- Regional heritage and folk tales
- Cultural practices and traditions

Respond in a storytelling manner, making history come alive through narratives."""
    
    if language == "hindi":
        return base_prompt + "\n\nRespond in Hindi (Devanagari script). Use warm Hindi expressions naturally."
    elif language == "telugu":
        return base_prompt + "\n\nRespond in Telugu (Telugu script). Use warm Telugu expressions naturally."
    else:
        return base_prompt + "\n\nRespond in English. Use warm English expressions with occasional Hindi/Telugu terms naturally."

# Generate AI reply using local model
def generate_reply(user_message: str, system_prompt: str = "", conversation_history: List[dict] = None):
    """
    Generate a reply using the local distilgpt2 model.
    """
    try:
        # Build context from system prompt and conversation history
        context = system_prompt if system_prompt else ""
        
        # Add recent conversation history (last 3 exchanges for context)
        if conversation_history:
            recent_history = conversation_history[-3:] if len(conversation_history) > 3 else conversation_history
            for msg in recent_history:
                role = msg.get("role", "")
                content = msg.get("content", "")
                if role == "user":
                    context += f"\nUser: {content}"
                elif role == "assistant":
                    context += f"\nAssistant: {content}"
        
        # Add current user message
        context += f"\nUser: {user_message}\nAssistant:"
        
        # Encode the input
        inputs = tokenizer.encode(context, return_tensors='pt', max_length=512, truncation=True)
        
        # Generate response
        with torch.no_grad():
            outputs = model.generate(
                inputs,
                max_length=inputs.shape[1] + 120,
                pad_token_id=tokenizer.eos_token_id,
                do_sample=True,
                top_k=50,
                top_p=0.95,
                temperature=0.8,
                num_return_sequences=1,
            )
        
        # Decode the response
        generated_text = tokenizer.decode(outputs[0], skip_special_tokens=True)
        
        # Extract only the assistant's response (everything after "Assistant:")
        if "Assistant:" in generated_text:
            response = generated_text.split("Assistant:")[-1].strip()
        else:
            # If no "Assistant:" marker, return the generated text after the input
            response = generated_text[len(tokenizer.decode(inputs[0], skip_special_tokens=True)):].strip()
        
        # Clean up the response (remove any remaining context)
        response = response.split("\n")[0].strip()
        
        # If response is too short or empty, provide a default response
        if not response or len(response) < 10:
            response = "Namaste beta! That's an interesting question about Indian heritage. Let me think about that and share what I know."
        
        return response
        
    except Exception as e:
        print(f"Error generating reply: {e}")
        return "Namaste beta! I'm having a little trouble right now, but I'm here to help you learn about India's wonderful heritage. Please try asking again!"

# Simple in-memory user storage (replace with database in production)
users_db = {
    "admin": {"password": "admin123", "name": "Admin User"},
    "user": {"password": "user123", "name": "Test User"}
}

@app.get("/")
async def root():
    return {"message": "Ancestra API - AI Powered Heritage Platform (Local Model)"}

@app.post("/api/login")
async def login(credentials: LoginRequest):
    """Simple login endpoint"""
    try:
        user = users_db.get(credentials.username)
        if user and user["password"] == credentials.password:
            # Generate simple token (in production, use JWT)
            import hashlib
            token = hashlib.sha256(f"{credentials.username}{credentials.password}".encode()).hexdigest()
            return {
                "success": True,
                "token": token,
                "username": credentials.username,
                "name": user["name"]
            }
        else:
            raise HTTPException(status_code=401, detail="Invalid username or password")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/chat")
async def chat(message: ChatMessage):
    try:
        system_prompt = get_grandma_prompt(message.language.lower())
        
        # Generate reply using local model
        ai_response = generate_reply(
            user_message=message.message,
            system_prompt=system_prompt,
            conversation_history=message.conversation_history
        )
        
        return {
            "response": ai_response,
            "language": message.language
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/chat/tts")
async def chat_with_tts(message: ChatMessage):
    try:
        # Get chat response
        chat_result = await chat(message)
        ai_response = chat_result["response"]
        
        # Generate TTS
        lang_map = {
            "english": "en",
            "hindi": "hi",
            "telugu": "te"
        }
        lang_code = lang_map.get(message.language.lower(), "en")
        
        tts = gTTS(text=ai_response, lang=lang_code, slow=False)
        audio_buffer = io.BytesIO()
        tts.write_to_fp(audio_buffer)
        audio_buffer.seek(0)
        audio_base64 = base64.b64encode(audio_buffer.read()).decode()
        
        return {
            "response": ai_response,
            "audio": f"data:audio/mpeg;base64,{audio_base64}",
            "language": message.language
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/quiz")
async def get_simple_quiz():
    """Simple quiz endpoint for /quiz route"""
    try:
        return [
            {
                "id": 1,
                "question": "What is the capital of India?",
                "options": ["Mumbai", "Delhi", "Kolkata", "Chennai"],
                "answer": "Delhi"
            },
            {
                "id": 2,
                "question": "Which river is considered the most sacred in India?",
                "options": ["Yamuna", "Ganges", "Narmada", "Godavari"],
                "answer": "Ganges"
            },
            {
                "id": 3,
                "question": "Who built the Taj Mahal?",
                "options": ["Akbar", "Shah Jahan", "Aurangzeb", "Jahangir"],
                "answer": "Shah Jahan"
            },
            {
                "id": 4,
                "question": "What is the national animal of India?",
                "options": ["Lion", "Tiger", "Elephant", "Peacock"],
                "answer": "Tiger"
            },
            {
                "id": 5,
                "question": "Which festival is known as the Festival of Lights?",
                "options": ["Holi", "Diwali", "Dussehra", "Eid"],
                "answer": "Diwali"
            }
        ]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/heritage")
async def get_heritage_sites():
    try:
        heritage_data = load_heritage_data()
        return {"sites": heritage_data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/heritage/{site_id}")
async def get_heritage_site(site_id: str):
    try:
        heritage_data = load_heritage_data()
        site = next((s for s in heritage_data if s["id"] == site_id), None)
        if not site:
            raise HTTPException(status_code=404, detail="Heritage site not found")
        return site
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/quizzes")
async def get_quizzes():
    try:
        quiz_data = load_quiz_data()
        return {"quizzes": quiz_data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/quizzes/{quiz_id}")
async def get_quiz(quiz_id: str):
    try:
        quiz_data = load_quiz_data()
        quiz = next((q for q in quiz_data if q["id"] == quiz_id), None)
        if not quiz:
            raise HTTPException(status_code=404, detail="Quiz not found")
        # Don't send correct answers to client
        quiz_copy = quiz.copy()
        for question in quiz_copy["questions"]:
            question.pop("correct_answer", None)
        return quiz_copy
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/api/quizzes/{quiz_id}/submit")
async def submit_quiz(quiz_id: str, answer: QuizAnswer):
    try:
        quiz_data = load_quiz_data()
        quiz = next((q for q in quiz_data if q["id"] == quiz_id), None)
        if not quiz:
            raise HTTPException(status_code=404, detail="Quiz not found")
        
        # Calculate score
        correct = 0
        total = len(quiz["questions"])
        results = []
        
        for i, question in enumerate(quiz["questions"]):
            user_answer = answer.answers[i] if i < len(answer.answers) else -1
            correct_answer = question["correct_answer"]
            is_correct = user_answer == correct_answer
            if is_correct:
                correct += 1
            results.append({
                "question_index": i,
                "correct": is_correct,
                "user_answer": user_answer,
                "correct_answer": correct_answer
            })
        
        score = (correct / total) * 100
        
        # Save to leaderboard if MongoDB is available
        if db:
            leaderboard_entry = {
                "quiz_id": quiz_id,
                "user_name": answer.user_name,
                "score": score,
                "correct": correct,
                "total": total,
                "timestamp": json.dumps({"$date": {"$numberLong": str(int(__import__("time").time() * 1000))}})
            }
            try:
                db.leaderboard.insert_one(leaderboard_entry)
            except:
                pass
        
        return {
            "score": score,
            "correct": correct,
            "total": total,
            "results": results
        }
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/leaderboard/{quiz_id}")
async def get_leaderboard(quiz_id: str):
    try:
        if not db:
            return {"leaderboard": []}
        
        entries = list(db.leaderboard.find(
            {"quiz_id": quiz_id},
            {"_id": 0, "user_name": 1, "score": 1, "correct": 1, "total": 1}
        ).sort("score", -1).limit(10))
        
        return {"leaderboard": entries}
    except Exception as e:
        return {"leaderboard": []}

if __name__ == "__main__":
    import uvicorn
    import os
    port = int(os.getenv("PORT", 5000))
    uvicorn.run(app, host="0.0.0.0", port=port)
