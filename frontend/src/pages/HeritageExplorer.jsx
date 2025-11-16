import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { motion } from 'framer-motion'
import './HeritageExplorer.css'

const HeritageExplorer = () => {
  const [heritageSites, setHeritageSites] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')

  useEffect(() => {
    fetchHeritageSites()
  }, [])

  const fetchHeritageSites = async () => {
    try {
      const response = await axios.get('/api/heritage')
      setHeritageSites(response.data.sites)
    } catch (error) {
      console.error('Error fetching heritage sites:', error)
    } finally {
      setLoading(false)
    }
  }

  const categories = ['all', ...new Set(heritageSites.map(site => site.category))]

  const filteredSites = heritageSites.filter(site => {
    const matchesSearch = site.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         site.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || site.category === filterCategory
    return matchesSearch && matchesCategory
  })

  if (loading) {
    return (
      <div className="heritage-explorer-page">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="heritage-explorer-page">
      <div className="container">
        <div className="explorer-header">
          <h1>Explore Indian Heritage</h1>
          <p>Discover magnificent monuments, temples, and historical sites from across India</p>
        </div>

        <div className="filters">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search heritage sites..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input search-input"
            />
          </div>
          <div className="category-filters">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setFilterCategory(category)}
                className={`category-btn ${filterCategory === category ? 'active' : ''}`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="heritage-grid">
          {filteredSites.map((site, idx) => (
            <motion.div
              key={site.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ scale: 1.02 }}
            >
              <Link to={`/heritage/${site.id}`} className="heritage-card card">
                <div className="heritage-image-container">
                  <img 
                    src={site.image} 
                    alt={site.name}
                    className="heritage-image"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/400x300?text=' + encodeURIComponent(site.name)
                    }}
                  />
                  <div className="heritage-badge">{site.category}</div>
                </div>
                <div className="heritage-info">
                  <h3>{site.name}</h3>
                  <p className="heritage-location">📍 {site.location}</p>
                  <p className="heritage-description">{site.description.substring(0, 150)}...</p>
                  <div className="heritage-features">
                    {site.vr_available && (
                      <span className="feature-tag">🥽 VR Available</span>
                    )}
                    <span className="feature-tag">📚 Learn More</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {filteredSites.length === 0 && (
          <div className="no-results">
            <p>No heritage sites found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default HeritageExplorer

