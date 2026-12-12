import { useMemo, useState } from "react";
import { SKILL_ASSESSMENTS } from "../data/assessmentsData";
import {
  getAssessmentHistory,
  logActivity,
  saveAssessmentResult,
} from "../services/storage";

function getLevelFromScore(percentage) {
  if (percentage >= 80) return { label: "Advanced", badgeClass: "badge-green" };
  if (percentage >= 50)
    return { label: "Intermediate", badgeClass: "badge-blue" };
  return { label: "Beginner", badgeClass: "badge-amber" };
}

function SkillAssessment({ onNavigate }) {
  const [selectedAssessmentId, setSelectedAssessmentId] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submittedResult, setSubmittedResult] = useState(null);
  const [history, setHistory] = useState(() => getAssessmentHistory());
  const [validationMessage, setValidationMessage] = useState("");

  const activeAssessment = useMemo(() => {
    return (
      SKILL_ASSESSMENTS.find((a) => a.id === selectedAssessmentId) || null
    );
  }, [selectedAssessmentId]);

  const latestBySkill = useMemo(() => {
    const map = {};
    for (const item of history) {
      if (!map[item.skill]) {
        map[item.skill] = item;
      }
    }
    return map;
  }, [history]);

  const startAssessment = (assessmentId) => {
    setSelectedAssessmentId(assessmentId);
    setCurrentIndex(0);
    setAnswers({});
    setSubmittedResult(null);
    setValidationMessage("");
  };

  const handleSelectOption = (questionId, optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: optionIndex,
    }));
    setValidationMessage("");
  };

  const handleSubmit = () => {
    if (!activeAssessment) return;
    const total = activeAssessment.questions.length;
    const answeredCount = Object.keys(answers).length;

    if (answeredCount < total) {
      setValidationMessage(
        `Please answer all questions before submitting (${answeredCount}/${total} answered).`
      );
      return;
    }

    let score = 0;
    const weakTopicsSet = new Set();
    const breakdown = activeAssessment.questions.map((q) => {
      const selectedIndex = answers[q.id];
      const isCorrect = selectedIndex === q.correctIndex;
      if (isCorrect) {
        score += 1;
      } else {
        weakTopicsSet.add(q.topic);
      }
      return {
        questionId: q.id,
        question: q.question,
        topic: q.topic,
        options: q.options,
        selectedIndex,
        correctIndex: q.correctIndex,
        isCorrect,
        explanation: q.explanation,
      };
    });

    const percentage = Math.round((score / total) * 100);
    const levelInfo = getLevelFromScore(percentage);
    const weakAreas = Array.from(weakTopicsSet);

    const resultRecord = {
      id: `${Date.now()}`,
      assessmentId: activeAssessment.id,
      skill: activeAssessment.skill,
      score,
      total,
      percentage,
      level: levelInfo.label,
      weakAreas,
      date: new Date().toISOString(),
    };

    const updatedHistory = saveAssessmentResult(resultRecord);
    setHistory(updatedHistory);
    logActivity(
      "assessment",
      `Completed ${activeAssessment.skill} assessment`,
      `Score: ${score}/${total} (${percentage}%) · ${levelInfo.label}`
    );

    setSubmittedResult({
      ...resultRecord,
      badgeClass: levelInfo.badgeClass,
      breakdown,
    });
  };

  const resetToMenu = () => {
    setSelectedAssessmentId(null);
    setCurrentIndex(0);
    setAnswers({});
    setSubmittedResult(null);
    setValidationMessage("");
  };

  // 1. Skill Selection View
  if (!activeAssessment) {
    return (
      <div className="module-page">
        <div className="page-heading">
          <div>
            <p className="eyebrow">SKILL EVALUATION</p>
            <h1>Skill Assessment</h1>
            <p className="page-description">
              Select a technical skill to test your understanding, measure readiness, and uncover gaps.
            </p>
          </div>
        </div>

        <div className="cards-grid-3">
          {SKILL_ASSESSMENTS.map((item) => {
            const latest = latestBySkill[item.skill];
            return (
              <div className="project-card" key={item.id}>
                <div>
                  <div className="card-header-row" style={{ marginBottom: "10px" }}>
                    <span className="badge">
                      {item.questions.length} Questions
                    </span>
                    {latest && (
                      <span
                        className={`badge ${
                          getLevelFromScore(latest.percentage).badgeClass
                        }`}
                      >
                        Last: {latest.percentage}% ({latest.level})
                      </span>
                    )}
                  </div>
                  <h3>{item.skill}</h3>
                  <p style={{ marginTop: "8px" }}>{item.description}</p>
                </div>

                <button
                  type="button"
                  className="primary-button"
                  style={{ width: "100%" }}
                  onClick={() => startAssessment(item.id)}
                >
                  {latest ? "Retake Assessment" : "Start Assessment"}
                </button>
              </div>
            );
          })}
        </div>

        <section className="content-card" style={{ marginTop: "24px" }}>
          <div className="section-title">
            <h3>Recent Assessment Attempts</h3>
          </div>

          {history.length === 0 ? (
            <p className="empty-activity">
              No assessments completed yet. Pick any skill above to begin.
            </p>
          ) : (
            <div className="stack-gap">
              {history.slice(0, 6).map((attempt) => (
                <div className="recommendation" key={attempt.id}>
                  <div>
                    <strong>{attempt.skill}</strong>
                    <p>
                      Score: {attempt.score}/{attempt.total} ({attempt.percentage}%) · Level: {attempt.level}
                      {attempt.weakAreas?.length > 0
                        ? ` · Focus on: ${attempt.weakAreas.join(", ")}`
                        : " · All topics mastered"}
                    </p>
                  </div>
                  <span>
                    {new Date(attempt.date).toLocaleDateString(undefined, {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    );
  }

  // 2. Results & Answer Review View
  if (submittedResult) {
    return (
      <div className="module-page">
        <div className="page-heading">
          <div>
            <p className="eyebrow">ASSESSMENT RESULTS</p>
            <h1>{submittedResult.skill}</h1>
            <p className="page-description">
              Review your score, skill classification, and recommended improvement topics.
            </p>
          </div>

          <div className="button-row">
            <button
              type="button"
              className="secondary-button"
              onClick={() => startAssessment(activeAssessment.id)}
            >
              Retake Quiz
            </button>
            <button
              type="button"
              className="primary-button"
              onClick={resetToMenu}
            >
              All Assessments
            </button>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <p>Final Score</p>
            <h2>
              {submittedResult.score}/{submittedResult.total}
            </h2>
            <span>Correct answers</span>
          </div>

          <div className="stat-card">
            <p>Accuracy</p>
            <h2>{submittedResult.percentage}%</h2>
            <span>Overall percentage</span>
          </div>

          <div className="stat-card">
            <p>Assessed Level</p>
            <h2 style={{ fontSize: "24px" }}>{submittedResult.level}</h2>
            <span>Based on score threshold</span>
          </div>

          <div className="stat-card">
            <p>Topics to Review</p>
            <h2>{submittedResult.weakAreas.length}</h2>
            <span>Identified focus areas</span>
          </div>
        </div>

        <section className="content-card" style={{ marginBottom: "22px" }}>
          <div className="section-title">
            <h3>Recommended Areas for Improvement</h3>
            <span
              className={`badge ${submittedResult.badgeClass}`}
              style={{ cursor: "default" }}
            >
              {submittedResult.level}
            </span>
          </div>

          {submittedResult.weakAreas.length === 0 ? (
            <div className="notice-banner success" style={{ marginBottom: 0 }}>
              Excellent work! You answered every question correctly in{" "}
              <strong>{submittedResult.skill}</strong>. Consider advancing to
              practical projects or testing another skill track.
            </div>
          ) : (
            <div>
              <p
                style={{
                  fontSize: "13px",
                  color: "#525252",
                  marginBottom: "12px",
                  lineHeight: 1.6,
                }}
              >
                Based on the questions you missed, prioritize reviewing these topics
                in the Learning Roadmap and Resources modules:
              </p>
              <div className="tag-list" style={{ marginBottom: "16px" }}>
                {submittedResult.weakAreas.map((topic) => (
                  <span className="badge badge-amber" key={topic}>
                    {topic}
                  </span>
                ))}
              </div>
              <div className="button-row">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => onNavigate && onNavigate("Resources")}
                >
                  Browse Learning Resources
                </button>
                <button
                  type="button"
                  className="secondary-button"
                  onClick={() => onNavigate && onNavigate("Learning Roadmap")}
                >
                  Open Learning Roadmap
                </button>
              </div>
            </div>
          )}
        </section>

        <section className="content-card">
          <div className="section-title">
            <h3>Question-by-Question Review</h3>
          </div>

          {submittedResult.breakdown.map((item, idx) => (
            <div
              key={item.questionId}
              className={`review-item ${
                item.isCorrect ? "correct" : "incorrect"
              }`}
            >
              <div className="card-header-row" style={{ marginBottom: "8px" }}>
                <strong style={{ fontSize: "14px", color: "#171717" }}>
                  {idx + 1}. {item.question}
                </strong>
                <span
                  className={`badge ${
                    item.isCorrect ? "badge-green" : "badge-red"
                  }`}
                >
                  {item.isCorrect ? "Correct" : "Incorrect"}
                </span>
              </div>

              <p style={{ fontSize: "12px", color: "#737373", marginBottom: "8px" }}>
                Topic: {item.topic}
              </p>

              <p style={{ fontSize: "13px", color: "#404040", marginBottom: "4px" }}>
                <strong>Your answer:</strong>{" "}
                {item.options[item.selectedIndex]}
              </p>

              {!item.isCorrect && (
                <p style={{ fontSize: "13px", color: "#15803d", marginBottom: "6px" }}>
                  <strong>Correct answer:</strong>{" "}
                  {item.options[item.correctIndex]}
                </p>
              )}

              <p style={{ fontSize: "12px", color: "#525252", lineHeight: 1.55 }}>
                {item.explanation}
              </p>
            </div>
          ))}
        </section>
      </div>
    );
  }

  // 3. Active Quiz View
  const questions = activeAssessment.questions;
  const currentQuestion = questions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const progressPercent = Math.round((answeredCount / questions.length) * 100);
  const selectedOptionIndex = answers[currentQuestion.id];

  return (
    <div className="module-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">ACTIVE ASSESSMENT</p>
          <h1>{activeAssessment.skill}</h1>
          <p className="page-description">
            Question {currentIndex + 1} of {questions.length} · {answeredCount} answered
          </p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={resetToMenu}
        >
          ← Back to Skills
        </button>
      </div>

      <section className="content-card" style={{ marginBottom: "18px" }}>
        <div className="progress-info">
          <span>Assessment progress</span>
          <strong>
            {answeredCount} / {questions.length} ({progressPercent}%)
          </strong>
        </div>
        <div className="progress-track" style={{ marginBottom: "16px" }}>
          <div
            className="progress-fill"
            style={{ width: `${progressPercent}%`, background: "#2563eb" }}
          />
        </div>

        <div className="question-nav-dots">
          {questions.map((q, idx) => {
            const isAnswered = answers[q.id] !== undefined;
            const isCurrent = idx === currentIndex;
            return (
              <button
                key={q.id}
                type="button"
                className={`question-dot ${isAnswered ? "answered" : ""} ${
                  isCurrent ? "current" : ""
                }`}
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Go to question ${idx + 1}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </section>

      {validationMessage && (
        <div className="notice-banner error">{validationMessage}</div>
      )}

      <section className="content-card">
        <div className="button-row" style={{ marginBottom: "14px" }}>
          <span className="badge badge-blue">{currentQuestion.topic}</span>
          <span className="badge">{currentQuestion.difficulty}</span>
        </div>

        <h2
          style={{
            fontSize: "19px",
            fontWeight: 650,
            color: "#171717",
            lineHeight: 1.45,
          }}
        >
          {currentIndex + 1}. {currentQuestion.question}
        </h2>

        <div className="assessment-option-list">
          {currentQuestion.options.map((opt, optIdx) => {
            const isSelected = selectedOptionIndex === optIdx;
            const letter = String.fromCharCode(65 + optIdx);
            return (
              <button
                key={opt}
                type="button"
                className={`quiz-option ${isSelected ? "selected" : ""}`}
                onClick={() => handleSelectOption(currentQuestion.id, optIdx)}
              >
                <span className="quiz-option-key">{letter}</span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
            flexWrap: "wrap",
            paddingTop: "14px",
            borderTop: "1px solid #eeeeee",
          }}
        >
          <button
            type="button"
            className="secondary-button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
          >
            ← Previous
          </button>

          <div className="button-row">
            {currentIndex < questions.length - 1 ? (
              <button
                type="button"
                className="primary-button"
                onClick={() =>
                  setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))
                }
              >
                Next Question →
              </button>
            ) : null}

            <button
              type="button"
              className="accent-button"
              onClick={handleSubmit}
            >
              Submit Assessment
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SkillAssessment;
