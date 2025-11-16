import React, { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { motion, AnimatePresence } from 'framer-motion'
import './QuizPage.css'

const QuizPage = () => {
  const { id } = useParams()
  const [quiz, setQuiz] = useState(null)
  const [loading, setLoading] = useState(true)
  const [answers, setAnswers] = useState([])
  const [submitted, setSubmitted] = useState(false)
  const [score, setScore] = useState(null)
  const [results, setResults] = useState([])
  const [userName, setUserName] = useState('')
  const [leaderboard, setLeaderboard] = useState([])
  const [showLeaderboard, setShowLeaderboard] = useState(false)

  useEffect(() => {
    fetchQuiz()
    fetchLeaderboard()
  }, [id])

  const fetchQuiz = async () => {
    try {
      const response = await axios.get(`/api/quizzes/${id}`)
      setQuiz(response.data)
      setAnswers(new Array(response.data.questions.length).fill(-1))
    } catch (error) {
      console.error('Error fetching quiz:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchLeaderboard = async () => {
    try {
      const response = await axios.get(`/api/leaderboard/${id}`)
      setLeaderboard(response.data.leaderboard)
    } catch (error) {
      console.error('Error fetching leaderboard:', error)
    }
  }

  const handleAnswerSelect = (questionIndex, optionIndex) => {
    if (submitted) return
    const newAnswers = [...answers]
    newAnswers[questionIndex] = optionIndex
    setAnswers(newAnswers)
  }

  const handleSubmit = async () => {
    if (answers.some(a => a === -1)) {
      alert('Please answer all questions before submitting!')
      return
    }

    try {
      const response = await axios.post(`/api/quizzes/${id}/submit`, {
        quiz_id: id,
        answers: answers,
        user_name: userName || 'Anonymous'
      })
      setScore(response.data.score)
      setResults(response.data.results)
      setSubmitted(true)
      fetchLeaderboard()
    } catch (error) {
      console.error('Error submitting quiz:', error)
      alert('Error submitting quiz. Please try again.')
    }
  }

  const resetQuiz = () => {
    setSubmitted(false)
    setScore(null)
    setResults([])
    setAnswers(new Array(quiz.questions.length).fill(-1))
    setUserName('')
  }

  const getBadge = (score) => {
    if (score >= 90) return { emoji: '🏆', text: 'Heritage Master' }
    if (score >= 75) return { emoji: '🥇', text: 'History Expert' }
    if (score >= 60) return { emoji: '🥈', text: 'Culture Enthusiast' }
    if (score >= 40) return { emoji: '🥉', text: 'Learning Explorer' }
    return { emoji: '📚', text: 'Keep Learning' }
  }

  if (loading) {
    return (
      <div className="quiz-page">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  if (!quiz) {
    return (
      <div className="quiz-page">
        <div className="container">
          <p>Quiz not found.</p>
        </div>
      </div>
    )
  }

  const badge = score !== null ? getBadge(score) : null

  return (
    <div className="quiz-page">
      <div className="container">
        <Link to="/explore-heritage" className="back-link">← Back to Heritage Explorer</Link>

        <div className="quiz-header">
          <h1>{quiz.title}</h1>
          <p>{quiz.description}</p>
        </div>

        {!submitted && (
          <div className="user-name-input">
            <input
              type="text"
              placeholder="Enter your name (optional)"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="input"
            />
          </div>
        )}

        <AnimatePresence mode="wait">
          {!submitted ? (
            <motion.div
              key="quiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="quiz-container card"
            >
              {quiz.questions.map((question, qIdx) => (
                <div key={qIdx} className="question-card">
                  <h3 className="question-number">Question {qIdx + 1}</h3>
                  <p className="question-text">{question.question}</p>
                  <div className="options">
                    {question.options.map((option, oIdx) => (
                      <button
                        key={oIdx}
                        onClick={() => handleAnswerSelect(qIdx, oIdx)}
                        className={`option-btn ${answers[qIdx] === oIdx ? 'selected' : ''}`}
                      >
                        <span className="option-letter">{String.fromCharCode(65 + oIdx)}</span>
                        <span className="option-text">{option}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <button onClick={handleSubmit} className="btn btn-primary submit-btn">
                Submit Quiz
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="results-container card"
            >
              <div className="score-display">
                <div className="score-circle">
                  <span className="score-value">{Math.round(score)}%</span>
                </div>
                <h2>Your Score</h2>
                {badge && (
                  <div className="badge-display">
                    <span className="badge-emoji">{badge.emoji}</span>
                    <span className="badge-text">{badge.text}</span>
                  </div>
                )}
              </div>

              <div className="results-details">
                <h3>Question Review</h3>
                {quiz.questions.map((question, qIdx) => {
                  const result = results.find(r => r.question_index === qIdx)
                  const isCorrect = result?.correct
                  return (
                    <div key={qIdx} className={`result-item ${isCorrect ? 'correct' : 'incorrect'}`}>
                      <div className="result-header">
                        <span className="result-icon">{isCorrect ? '✓' : '✗'}</span>
                        <span className="result-question">Q{qIdx + 1}: {question.question}</span>
                      </div>
                      <div className="result-answers">
                        <p>Your answer: {question.options[result.user_answer]}</p>
                        {!isCorrect && (
                          <p className="correct-answer">Correct answer: {question.options[result.correct_answer]}</p>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="results-actions">
                <button onClick={resetQuiz} className="btn btn-secondary">
                  Retake Quiz
                </button>
                <button onClick={() => setShowLeaderboard(!showLeaderboard)} className="btn btn-primary">
                  {showLeaderboard ? 'Hide' : 'Show'} Leaderboard
                </button>
              </div>

              {showLeaderboard && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="leaderboard-section"
                >
                  <h3>Leaderboard</h3>
                  {leaderboard.length > 0 ? (
                    <div className="leaderboard-list">
                      {leaderboard.map((entry, idx) => (
                        <div key={idx} className="leaderboard-item">
                          <span className="leaderboard-rank">#{idx + 1}</span>
                          <span className="leaderboard-name">{entry.user_name}</span>
                          <span className="leaderboard-score">{Math.round(entry.score)}%</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="no-leaderboard">No entries yet. Be the first!</p>
                  )}
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default QuizPage

