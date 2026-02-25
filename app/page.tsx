"use client"

import { useState } from "react"
import Image from "next/image"
import {
  questions,
  personalities,
  type PersonalityType,
} from "./quiz-data"

type Screen = "welcome" | "quiz" | "result"

function getResult(answers: PersonalityType[]): PersonalityType {
  const counts: Record<PersonalityType, number> = {
    "bold-adventurer": 0,
    "cozy-classic": 0,
    "social-butterfly": 0,
    "night-owl": 0,
  }

  for (const answer of answers) {
    counts[answer] = counts[answer] + 1
  }

  const ordered: PersonalityType[] = [
    "bold-adventurer",
    "cozy-classic",
    "social-butterfly",
    "night-owl",
  ]

  let winner = ordered[0]
  for (const personality of ordered) {
    if (counts[personality] > counts[winner]) {
      winner = personality
    }
  }

  return winner
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome")
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<PersonalityType[]>([])

  function handleStart() {
    setScreen("quiz")
    setCurrentQuestion(0)
    setAnswers([])
  }

  function handleAnswer(personality: PersonalityType) {
    const newAnswers = [...answers, personality]
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setScreen("result")
    }
  }

  function handleRetake() {
    setScreen("welcome")
    setCurrentQuestion(0)
    setAnswers([])
  }

  if (screen === "welcome") {
    return (
      <div className="quiz-container">
        <div className="card">
          <h1 className="welcome-title">
            What&rsquo;s Your Coffee Personality?
          </h1>
          <p className="welcome-subtitle">
            Answer 5 quick questions and discover the brew that matches your
            vibe. Ready to find your perfect cup?
          </p>
          <button className="btn-primary" onClick={handleStart}>
            Start Quiz
          </button>
        </div>
      </div>
    )
  }

  if (screen === "quiz") {
    const question = questions[currentQuestion]
    return (
      <div className="quiz-container">
        <div className="card">
          <p className="question-number">
            Question {currentQuestion + 1} of {questions.length}
          </p>
          <h2 className="question-text">{question.text}</h2>
          <div className="options-list">
            {question.options.map((option) => (
              <button
                key={option.label}
                className="option-btn"
                onClick={() => handleAnswer(option.personality)}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div className="progress-dots">
            {questions.map((_, i) => (
              <span
                key={i}
                className={`dot${i < currentQuestion ? " completed" : ""}${i === currentQuestion ? " active" : ""}`}
              />
            ))}
          </div>
        </div>
      </div>
    )
  }

  const result = personalities[getResult(answers)]

  return (
    <div className="quiz-container">
      <div className="card">
        <div className="result-image-wrapper">
          <Image
            src={result.image}
            alt={result.name}
            width={600}
            height={400}
            priority
            style={{ width: "100%", height: "auto" }}
          />
        </div>
        <p className="result-label">Your Coffee Personality</p>
        <h2 className="result-name">{result.name}</h2>
        <p className="result-tagline">&ldquo;{result.tagline}&rdquo;</p>
        <p className="result-description">{result.description}</p>
        <p className="result-coffee">Your brew: {result.coffee}</p>
        <div>
          <button className="btn-primary" onClick={handleRetake}>
            Retake Quiz
          </button>
        </div>
      </div>
    </div>
  )
}
