import React, { useState, useEffect, useRef } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Canvas, useLoader } from '@react-three/fiber'
import { OrbitControls, Environment, PerspectiveCamera } from '@react-three/drei'
import * as THREE from 'three'
import './VRTours.css'

// Simple 360° panorama viewer component
const PanoramaViewer = ({ imageUrl }) => {
  const texture = useLoader(THREE.TextureLoader, imageUrl)

  return (
    <mesh>
      <sphereGeometry args={[500, 60, 40]} />
      <meshBasicMaterial side={THREE.BackSide} map={texture} />
    </mesh>
  )
}

const VRTours = () => {
  const [searchParams] = useSearchParams()
  const siteId = searchParams.get('site')
  const [selectedSite, setSelectedSite] = useState(null)
  const [heritageSites, setHeritageSites] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchHeritageSites()
  }, [])

  useEffect(() => {
    if (siteId && heritageSites.length > 0) {
      const site = heritageSites.find(s => s.id === siteId)
      if (site) {
        setSelectedSite(site)
      }
    }
  }, [siteId, heritageSites])

  const fetchHeritageSites = async () => {
    try {
      const response = await fetch('/api/heritage')
      const data = await response.json()
      const vrSites = data.sites.filter(site => site.vr_available)
      setHeritageSites(vrSites)
      if (!siteId && vrSites.length > 0) {
        setSelectedSite(vrSites[0])
      }
    } catch (error) {
      console.error('Error fetching heritage sites:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="vr-tours-page">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="vr-tours-page">
      <div className="container">
        <div className="vr-header">
          <h1>360° Virtual Reality Tours</h1>
          <p>Immerse yourself in India's heritage with interactive 360° panoramic views</p>
        </div>

        <div className="vr-content">
          <div className="vr-sidebar">
            <h3>Available Tours</h3>
            <div className="tour-list">
              {heritageSites.map(site => (
                <button
                  key={site.id}
                  onClick={() => setSelectedSite(site)}
                  className={`tour-item ${selectedSite?.id === site.id ? 'active' : ''}`}
                >
                  <img src={site.image} alt={site.name} className="tour-thumbnail" />
                  <div className="tour-info">
                    <h4>{site.name}</h4>
                    <p>{site.location}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="vr-viewer-container">
            {selectedSite ? (
              <>
                <div className="vr-viewer-header">
                  <h2>{selectedSite.name}</h2>
                  <p>📍 {selectedSite.location}</p>
                  <div className="vr-instructions">
                    <p>🖱️ Click and drag to rotate • 🔍 Scroll to zoom</p>
                  </div>
                </div>
                <div className="vr-viewer">
                  <Canvas>
                    <PerspectiveCamera makeDefault position={[0, 0, 0]} />
                    <OrbitControls
                      enableZoom={true}
                      enablePan={false}
                      minDistance={1}
                      maxDistance={10}
                    />
                    <PanoramaViewer imageUrl={selectedSite.image} />
                    <Environment preset="sunset" />
                  </Canvas>
                </div>
                <div className="vr-actions">
                  <Link to={`/heritage/${selectedSite.id}`} className="btn btn-secondary">
                    Learn More
                  </Link>
                  <Link to={`/quiz/${selectedSite.id}-quiz`} className="btn btn-primary">
                    Take Quiz
                  </Link>
                </div>
              </>
            ) : (
              <div className="no-tour-selected">
                <p>Select a heritage site from the sidebar to start your virtual tour</p>
              </div>
            )}
          </div>
        </div>

        <div className="vr-info-section">
          <div className="info-card card">
            <h3>🎮 How to Use</h3>
            <ul>
              <li>Click and drag to rotate the view</li>
              <li>Scroll to zoom in and out</li>
              <li>Select different sites from the sidebar</li>
              <li>Click "Learn More" for detailed information</li>
            </ul>
          </div>
          <div className="info-card card">
            <h3>🥽 VR Mode</h3>
            <p>For the best experience, use a VR headset or mobile device. The 360° views provide an immersive experience of India's heritage sites.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VRTours

