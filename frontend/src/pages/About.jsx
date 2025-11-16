import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './About.css'

const About = () => {
  return (
    <div className="about-page">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="about-content"
        >
          <h1>About Ancestra</h1>
          
          <section className="about-section">
            <h2>Our Mission</h2>
            <p>
              Ancestra is an AI-powered platform designed to make Indian heritage, culture, and history 
              accessible and engaging for Gen-Z. We believe that learning about one's ancestral heritage 
              should be immersive, interactive, and fun.
            </p>
          </section>

          <section className="about-section">
            <h2>The Problem</h2>
            <p>
              Younger generations often lack awareness of India's rich ancestral heritage. Physical 
              accessibility to heritage sites is limited, and traditional museum-style learning can be 
              boring for Gen-Z audiences who are used to interactive, digital experiences.
            </p>
          </section>

          <section className="about-section">
            <h2>Our Solution</h2>
            <p>
              Ancestra combines cutting-edge AI technology with immersive AR/VR experiences to create 
              an engaging platform for heritage learning. Through our AI Grandma chatbot, interactive 
              quizzes, 360° virtual tours, and multilingual support, we make Indian heritage accessible 
              to everyone, everywhere.
            </p>
          </section>

          <section className="about-section">
            <h2>Key Features</h2>
            <div className="features-list">
              <div className="feature-item">
                <span className="feature-icon">🤖</span>
                <div>
                  <h3>AI Grandma Chatbot</h3>
                  <p>Chat with an AI that tells stories like a wise Indian grandmother, covering heritage, culture, mythology, and history.</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🏛️</span>
                <div>
                  <h3>Heritage Explorer</h3>
                  <p>Explore 15+ iconic Indian heritage sites with detailed information, historical facts, and beautiful images.</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🎯</span>
                <div>
                  <h3>Interactive Quizzes</h3>
                  <p>Test your knowledge with engaging quizzes, earn badges, and compete on leaderboards.</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🥽</span>
                <div>
                  <h3>360° VR Tours</h3>
                  <p>Experience heritage sites through immersive virtual reality tours with interactive 360° views.</p>
                </div>
              </div>
              <div className="feature-item">
                <span className="feature-icon">🌐</span>
                <div>
                  <h3>Multilingual Support</h3>
                  <p>Experience heritage in English, Hindi, or Telugu with culturally authentic narration.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="about-section">
            <h2>Technology Stack</h2>
            <div className="tech-stack">
              <div className="tech-category">
                <h3>Frontend</h3>
                <ul>
                  <li>React</li>
                  <li>Three.js / React Three Fiber</li>
                  <li>Framer Motion</li>
                  <li>Vite</li>
                </ul>
              </div>
              <div className="tech-category">
                <h3>Backend</h3>
                <ul>
                  <li>FastAPI</li>
                  <li>OpenAI API</li>
                  <li>MongoDB</li>
                  <li>gTTS (Text-to-Speech)</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="cta-section">
            <h2>Ready to Explore?</h2>
            <p>Start your journey into India's rich heritage today!</p>
            <div className="cta-buttons">
              <Link to="/grandma-ai" className="btn btn-primary">Chat with Grandma</Link>
              <Link to="/explore-heritage" className="btn btn-secondary">Explore Heritage</Link>
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  )
}

export default About

