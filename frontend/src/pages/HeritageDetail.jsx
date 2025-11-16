import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { motion } from 'framer-motion'
import './HeritageDetail.css'

const HeritageDetail = () => {
  const { id } = useParams()
  const [site, setSite] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showAIExplanation, setShowAIExplanation] = useState(false)
  const [aiExplanation, setAiExplanation] = useState('')
  const [loadingAI, setLoadingAI] = useState(false)

  useEffect(() => {
    fetchHeritageSite()
  }, [id])

  const fetchHeritageSite = async () => {
    try {
      const response = await axios.get(`/api/heritage/${id}`)
      setSite(response.data)
    } catch (error) {
      console.error('Error fetching heritage site:', error)
    } finally {
      setLoading(false)
    }
  }

  const getAIExplanation = async () => {
    if (showAIExplanation && aiExplanation) {
      setShowAIExplanation(false)
      return
    }

    setLoadingAI(true)
    setShowAIExplanation(true)
    try {
      const response = await axios.post('/api/chat', {
        message: `Tell me a detailed story about ${site.name}. Include its history, significance, and any interesting legends or facts.`,
        language: 'english',
        conversation_history: []
      })
      setAiExplanation(response.data.response)
    } catch (error) {
      console.error('Error fetching AI explanation:', error)
      setAiExplanation('Sorry, I couldn\'t fetch the explanation right now. Please try again later.')
    } finally {
      setLoadingAI(false)
    }
  }

  if (loading) {
    return (
      <div className="heritage-detail-page">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  if (!site) {
    return (
      <div className="heritage-detail-page">
        <div className="container">
          <p>Heritage site not found.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="heritage-detail-page">
      <div className="container">
        <Link to="/explore-heritage" className="back-link">← Back to Heritage Explorer</Link>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="heritage-detail"
        >
          <div className="heritage-hero">
            <div className="heritage-image-wrapper">
              <img 
                src={site.image} 
                alt={site.name}
                className="heritage-main-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/800x500?text=' + encodeURIComponent(site.name)
                }}
              />
              <div className="heritage-category-badge">{site.category}</div>
            </div>
            <div className="heritage-header-info">
              <h1>{site.name}</h1>
              <p className="heritage-location-large">📍 {site.location}</p>
              <div className="heritage-actions">
                {site.vr_available && (
                  <Link to={`/vr-tours?site=${id}`} className="btn btn-primary">
                    🥽 Take VR Tour
                  </Link>
                )}
                <Link to={`/quiz/${id}-quiz`} className="btn btn-secondary">
                  🎯 Take Quiz
                </Link>
                <button onClick={getAIExplanation} className="btn btn-secondary">
                  🤖 AI Explanation
                </button>
              </div>
            </div>
          </div>

          <div className="heritage-content">
            <div className="heritage-description-section">
              <h2>About</h2>
              <p>{site.description}</p>
            </div>

            <div className="heritage-facts-section">
              <h2>Key Historical Facts</h2>
              <ul className="facts-list">
                {site.historical_facts.map((fact, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    {fact}
                  </motion.li>
                ))}
              </ul>
            </div>

            {showAIExplanation && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                className="ai-explanation-section card"
              >
                <div className="ai-explanation-header">
                  <span className="ai-icon">👵</span>
                  <h3>Grandma's Story</h3>
                </div>
                {loadingAI ? (
                  <div className="loading">
                    <div className="spinner"></div>
                  </div>
                ) : (
                  <p className="ai-explanation-text">{aiExplanation}</p>
                )}
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default HeritageDetail

