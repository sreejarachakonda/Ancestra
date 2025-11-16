import React, { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import './GrandmaAI.css'

const GrandmaAI = () => {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Namaste beta! I am Grandma, your wise guide to India\'s rich heritage. Ask me anything about temples, kings, dynasties, festivals, mythology, or ancient stories. I\'ll tell you beautiful tales just like a grandmother would! 🌸',
      language: 'english'
    }
  ])
  const [input, setInput] = useState('')
  const [language, setLanguage] = useState('english')
  const [isLoading, setIsLoading] = useState(false)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const messagesEndRef = useRef(null)
  const audioRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (withAudio = false) => {
    if (!input.trim() || isLoading) return

    const currentInput = input.trim()
    const userMessage = {
      role: 'user',
      content: currentInput,
      language: language
    }

    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const endpoint = withAudio ? '/api/chat/tts' : '/api/chat'
      const response = await axios.post(endpoint, {
        message: currentInput,
        language: language,
        conversation_history: messages.map(m => ({
          role: m.role,
          content: m.content
        }))
      })

      const assistantMessage = {
        role: 'assistant',
        content: response.data.response,
        language: language,
        audio: response.data.audio
      }

      setMessages(prev => [...prev, assistantMessage])

      // Play audio if available
      if (withAudio && response.data.audio) {
        setIsPlayingAudio(true)
        const audio = new Audio(response.data.audio)
        audioRef.current = audio
        audio.onended = () => setIsPlayingAudio(false)
        audio.play().catch(err => {
          console.error('Audio play error:', err)
          setIsPlayingAudio(false)
        })
      }
    } catch (error) {
      console.error('Error:', error)
      // Only show error if it's a real API failure (not network/CORS issues)
      if (error.response && error.response.status >= 500) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: 'Sorry beta, I\'m having trouble right now. Please try again in a moment.',
          language: language
        }])
      } else if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: 'Unable to connect to the server. Please make sure the backend is running on port 5000.',
          language: language
        }])
      } else {
        // For other errors, show a helpful message
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: 'Sorry beta, something went wrong. Please check your connection and try again.',
          language: language
        }])
      }
    } finally {
      setIsLoading(false)
    }
  }

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
      setIsPlayingAudio(false)
    }
  }

  const suggestedQuestions = [
    "Tell me about the Taj Mahal",
    "What is the story of Ramayana?",
    "Explain the history of Hampi",
    "Tell me about Indian festivals",
    "Who built the Charminar?",
    "What are the stories of Lord Shiva?"
  ]

  return (
    <div className="grandma-ai-page">
      <div className="container">
        <div className="grandma-header">
          <h1>Chat with Grandma AI</h1>
          <p>Ask me anything about India's heritage, culture, temples, kings, dynasties, mythology, and ancient stories!</p>
        </div>

        <div className="language-selector">
          <label>Language:</label>
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            className="language-select"
          >
            <option value="english">English</option>
            <option value="hindi">हिंदी (Hindi)</option>
            <option value="telugu">తెలుగు (Telugu)</option>
          </select>
        </div>

        <div className="chat-container card">
          <div className="messages-container">
            <AnimatePresence>
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`message ${msg.role}`}
                >
                  <div className="message-avatar">
                    {msg.role === 'assistant' ? '👵' : '👤'}
                  </div>
                  <div className="message-content">
                    <p>{msg.content}</p>
                    {msg.audio && (
                      <button 
                        className="audio-btn"
                        onClick={() => {
                          if (isPlayingAudio) {
                            stopAudio()
                          } else {
                            const audio = new Audio(msg.audio)
                            audioRef.current = audio
                            setIsPlayingAudio(true)
                            audio.onended = () => setIsPlayingAudio(false)
                            audio.play().catch(err => {
                              console.error('Audio play error:', err)
                              setIsPlayingAudio(false)
                            })
                          }
                        }}
                      >
                        {isPlayingAudio ? '⏸️ Pause' : '🔊 Listen'}
                      </button>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
            {isLoading && (
              <div className="message assistant">
                <div className="message-avatar">👵</div>
                <div className="message-content">
                  <div className="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="suggested-questions">
            <p>Suggested questions:</p>
            <div className="suggestions">
              {suggestedQuestions.map((q, idx) => (
                <button
                  key={idx}
                  className="suggestion-btn"
                  onClick={() => {
                    setInput(q)
                    setTimeout(() => handleSend(), 100)
                  }}
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          <div className="input-container">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask Grandma anything about Indian heritage..."
              className="input chat-input"
              disabled={isLoading}
            />
            <div className="input-buttons">
              <button
                onClick={() => handleSend(false)}
                disabled={isLoading || !input.trim()}
                className="btn btn-primary send-btn"
              >
                Send
              </button>
              <button
                onClick={() => handleSend(true)}
                disabled={isLoading || !input.trim()}
                className="btn btn-secondary audio-send-btn"
              >
                🔊 Send & Listen
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GrandmaAI

