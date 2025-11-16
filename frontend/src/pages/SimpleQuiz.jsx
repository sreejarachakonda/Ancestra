import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { motion } from 'framer-motion'
import './SimpleQuiz.css'

const SimpleQuiz = () => {
  const [questions, setQuestions] = useState([])
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswers, setSelectedAnswers] = useState({})
  const [score, setScore] = useState(null)
  const [loading, setLoading] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    fetchQuiz()
  }, [])

  const fetchQuiz = async () => {
    try {
      const response = await axios.get('/api/quiz')
      setQuestions(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching quiz:', error)
      setLoading(false)
    }
  }

  const handleAnswerSelect = (questionId, answer) => {
    setSelectedAnswers({
      ...selectedAnswers,
      [questionId]: answer
    })
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    let correct = 0
    questions.forEach(q => {
      if (selectedAnswers[q.id] === q.answer) {
        correct++
      }
    })
    const finalScore = (correct / questions.length) * 100
    setScore(finalScore)
    setSubmitted(true)
  }

  if (loading) {
    return (
      <div className="simple-quiz-page">
        <div className="loading">
          <div className="spinner"></div>
        </div>
      </div>
    )
  }

  if (submitted && score !== null) {
    return (
      <div className="simple-quiz-page">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="quiz-results card"
          >
            <h1>Quiz Results</h1>
            <div className="score-display">
              <div className="score-circle">
                <span className="score-value">{Math.round(score)}%</span>
              </div>
              <p>You got {questions.filter(q => selectedAnswers[q.id] === q.answer).length} out of {questions.length} correct!</p>
            </div>
            <button
              onClick={() => {
                setCurrentQuestion(0)
                setSelectedAnswers({})
                setScore(null)
                setSubmitted(false)
              }}
              className="btn btn-primary"
            >
              Retake Quiz
            </button>
          </motion.div>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]
  const progress = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="simple-quiz-page">
      <div className="container">
        <div className="quiz-header">
          <h1>India Heritage Quiz</h1>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <p>Question {currentQuestion + 1} of {questions.length}</p>
        </div>

        {question && (
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="quiz-card card"
          >
            <h2 className="question-text">{question.question}</h2>
            <div className="options">
              {question.options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswerSelect(question.id, option)}
                  className={`option-btn ${
                    selectedAnswers[question.id] === option ? 'selected' : ''
                  }`}
                >
                  <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                  <span className="option-text">{option}</span>
                </button>
              ))}
            </div>

            <div className="quiz-navigation">
              <button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                className="btn btn-secondary"
              >
                ← Previous
              </button>
              {currentQuestion === questions.length - 1 ? (
                <button
                  onClick={handleSubmit}
                  className="btn btn-primary"
                >
                  Submit Quiz
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="btn btn-primary"
                >
                  Next →
                </button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default SimpleQuiz

