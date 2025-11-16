import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Home.css'

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="hero-title"
          >
            Discover India's Rich Heritage
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-subtitle"
          >
            Experience ancient stories, temples, dynasties, and culture through AI-powered immersive learning
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="hero-buttons"
          >
            <Link to="/chat" className="btn btn-primary">
              Chat with Grandma AI
            </Link>
            <Link to="/explore-heritage" className="btn btn-secondary">
              Explore Heritage
            </Link>
          </motion.div>
        </div>
        <div className="hero-decoration">
          <div className="decoration-circle"></div>
          <div className="decoration-circle"></div>
          <div className="decoration-circle"></div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Experience Heritage Like Never Before</h2>
          <div className="features-grid">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="feature-card card"
            >
              <div className="feature-icon">🤖</div>
              <h3>AI Grandma Chatbot</h3>
              <p>Chat with Grandma AI to learn about Indian heritage, culture, and ancient stories in a warm, storytelling manner.</p>
              <Link to="/chat" className="feature-link">Try Now →</Link>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="feature-card card"
            >
              <div className="feature-icon">🏛️</div>
              <h3>Heritage Explorer</h3>
              <p>Explore 15+ iconic Indian heritage sites with detailed information, historical facts, and beautiful images.</p>
              <Link to="/explore-heritage" className="feature-link">Explore →</Link>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="feature-card card"
            >
              <div className="feature-icon">🎯</div>
              <h3>Interactive Quizzes</h3>
              <p>Test your knowledge with engaging quizzes on Indian heritage sites. Earn badges and compete on leaderboards.</p>
              <Link to="/explore-heritage" className="feature-link">Take Quiz →</Link>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="feature-card card"
            >
              <div className="feature-icon">🥽</div>
              <h3>360° VR Tours</h3>
              <p>Immerse yourself in virtual reality tours of heritage sites. Experience history through immersive 360° views.</p>
              <Link to="/vr-tours" className="feature-link">Start Tour →</Link>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="feature-card card"
            >
              <div className="feature-icon">🌐</div>
              <h3>Multilingual Support</h3>
              <p>Experience heritage in English, Hindi, or Telugu. Grandma AI speaks your language with cultural authenticity.</p>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="feature-card card"
            >
              <div className="feature-icon">📚</div>
              <h3>Cultural Library</h3>
              <p>Access a rich collection of stories, myths, legends, and historical narratives about India's glorious past.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem Statement Section */}
      <section className="problem-section">
        <div className="container">
          <div className="problem-content">
            <h2>The Problem</h2>
            <p>
              Younger generations lack awareness of India's ancestral heritage. Physical accessibility to heritage sites is low. 
              Traditional museum-style learning is boring for Gen-Z.
            </p>
            <h2>The Solution</h2>
            <p>
              Ancestra creates an immersive AR/VR + AI powered platform for Indian heritage learning with AI narration, quizzes, 
              360° views, and multilingual support - making heritage education engaging, accessible, and fun for Gen-Z.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="cta-content"
          >
            <h2>Ready to Explore India's Heritage?</h2>
            <p>Start your journey with Grandma AI or explore our heritage collection</p>
            <div className="cta-buttons">
              <Link to="/chat" className="btn btn-primary">Chat with Grandma</Link>
              <Link to="/explore-heritage" className="btn btn-secondary">Browse Heritage</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Home

