/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { UserProgress, QuizQuestion } from "../types";
import { DRIVING_QUIZ_DATA } from "../data/quizData";
import { Award, CheckCircle2, AlertOctagon, HelpCircle, ArrowRight, RotateCcw, Share2 } from "lucide-react";

interface ScenarioQuizProps {
  progress: UserProgress;
  onChangeProgress: (newProgress: UserProgress) => void;
}

export default function ScenarioQuiz({ progress, onChangeProgress }: ScenarioQuizProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  
  // Track user's responses for review
  const [userAnswers, setUserAnswers] = useState<number[]>([]);

  const question: QuizQuestion = DRIVING_QUIZ_DATA[currentIdx];

  const handleOptionClick = (optIdx: number) => {
    if (isAnswered) return;
    setSelectedOpt(optIdx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOpt === null || isAnswered) return;

    setIsAnswered(true);
    const correct = selectedOpt === question.correctAnswerIndex;
    if (correct) {
      setScore(prev => prev + 1);
    }

    // Save user choice
    setUserAnswers(prev => [...prev, selectedOpt]);
  };

  const handleNextQuestion = () => {
    setSelectedOpt(null);
    setIsAnswered(false);

    if (currentIdx < DRIVING_QUIZ_DATA.length - 1) {
      setCurrentIdx(prev => prev + 1);
    } else {
      // Finished! Save the score to the profile
      const rawScore = score;
      const total = DRIVING_QUIZ_DATA.length;
      
      const newScoreLog = {
        quizId: "quiz_" + Date.now(),
        score: rawScore,
        total: total,
        date: new Date().toISOString().split("T")[0]
      };

      onChangeProgress({
        ...progress,
        quizScores: [...progress.quizScores, newScoreLog]
      });

      setQuizFinished(true);
    }
  };

  const handleRestartQuiz = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
    setReviewMode(false);
    setUserAnswers([]);
  };

  const passThreshold = 8; // 8/10 as standard licensing accuracy requirement

  return (
    <div id="scenario-quiz" className="space-y-8">
      
      {!quizFinished ? (
        /* Regular active quiz state */
        <div className="bg-white border border-slate-150 rounded-2xl p-6 md:p-8 shadow-md space-y-6 max-w-3xl mx-auto">
          
          {/* Progress bar and counter */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs font-semibold text-slate-500 font-mono">
              <span className="uppercase tracking-widest text-indigo-600">
                Beginner Theory Assessment
              </span>
              <span>
                Question {currentIdx + 1} of {DRIVING_QUIZ_DATA.length}
              </span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2">
              <div 
                className="bg-indigo-600 h-2 rounded-full transition-all duration-300" 
                style={{ width: `${((currentIdx) / DRIVING_QUIZ_DATA.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Special Visual Category Overlay */}
          <div className="flex items-center gap-2">
            <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2 px-2.5 py-1 rounded-full uppercase tracking-wider border border-indigo-100">
              Category: {question.category}
            </span>
          </div>

          {/* Question Text */}
          <h2 className="text-base md:text-lg font-bold text-slate-900 leading-snug">
            {question.question}
          </h2>

          {/* Options deck */}
          <div className="space-y-3">
            {question.options.map((option, idx) => {
              const optLetter = ["A", "B", "C", "D"][idx];
              
              const isSelected = selectedOpt === idx;
              let btnClass = "border-slate-100 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50/50";
              
              if (isSelected) {
                btnClass = "border-indigo-600 bg-indigo-50/40 text-indigo-900 ring-1 ring-indigo-600";
              }

              // Post-submission colors
              if (isAnswered) {
                const isCorrectVal = idx === question.correctAnswerIndex;
                const isMyWrongVal = isSelected && !isCorrectVal;

                if (isCorrectVal) {
                  btnClass = "border-emerald-600 bg-emerald-50 text-emerald-950 font-medium ring-1 ring-emerald-500";
                } else if (isMyWrongVal) {
                  btnClass = "border-rose-500 bg-rose-50/40 text-rose-950 ring-1 ring-rose-500";
                } else {
                  btnClass = "opacity-60 border-slate-100 bg-white text-slate-400 cursor-not-allowed";
                }
              }

              return (
                <button
                  key={idx}
                  id={`opt-btn-${currentIdx}-${idx}`}
                  type="button"
                  className={`w-full text-left p-4 rounded-xl border text-xs md:text-sm flex items-start gap-3.5 transition duration-200 ${btnClass}`}
                  onClick={() => handleOptionClick(idx)}
                  disabled={isAnswered}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                    isSelected ? "bg-indigo-600 text-white" : "bg-slate-100 text-slate-500 font-mono"
                  }`}>
                    {optLetter}
                  </span>
                  <span className="leading-normal flex-1 font-sans">{option}</span>
                </button>
              );
            })}
          </div>

          {/* Submit and Next buttons */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="text-xs text-slate-400 font-medium flex items-center gap-1">
              <HelpCircle className="w-4 h-4" /> Keep calm and study reference markings
            </div>

            {!isAnswered ? (
              <button
                id="btn-quiz-submit"
                type="button"
                className={`py-2.5 px-6 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                  selectedOpt === null
                    ? "bg-slate-100 text-slate-400 cursor-not-allowed border"
                    : "bg-slate-900 text-white hover:bg-slate-800"
                }`}
                onClick={handleSubmitAnswer}
                disabled={selectedOpt === null}
              >
                Submit Answer
              </button>
            ) : (
              <button
                id="btn-quiz-next"
                type="button"
                className="py-2.5 px-6 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-500 transition flex items-center gap-1.5"
                onClick={handleNextQuestion}
              >
                {currentIdx < DRIVING_QUIZ_DATA.length - 1 ? "Next Question" : "Conclude Assessment"} 
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Education Explanations Box */}
          {isAnswered && (
            <div className={`p-4 rounded-xl border animate-fade-in text-xs leading-relaxed space-y-2 ${
              selectedOpt === question.correctAnswerIndex
                ? "bg-emerald-50/50 border-emerald-250 text-emerald-900"
                : "bg-rose-50/30 border-rose-200/60 text-rose-950"
            }`}>
              <h5 className="font-bold uppercase tracking-wider flex items-center gap-1">
                {selectedOpt === question.correctAnswerIndex ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                ) : (
                  <AlertOctagon className="w-4 h-4 text-rose-600" />
                )}
                {selectedOpt === question.correctAnswerIndex ? "Excellent: Correct Decision!" : "Incorrect Decision Pattern"}
              </h5>
              <p className="font-sans">
                {question.explanation}
              </p>
            </div>
          )}

        </div>
      ) : (
        /* Quiz Finished scorecard display representing permit approval rules */
        <div className="bg-white border border-slate-150 rounded-2xl p-6 md:p-8 shadow-md max-w-2xl mx-auto space-y-8 text-center animate-fade-in">
          
          <div className="space-y-3">
            <div className="bg-indigo-50 text-indigo-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2">
              <Award className="w-8 h-8" />
            </div>
            
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Beginner Assessment Completed
            </h2>
            <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
              We evaluated your car controls operations, rules of right-of-way, and parallel margins parameters behind the wheel.
            </p>
          </div>

          {/* Big circular score gauge */}
          <div className="relative inline-flex items-center justify-center">
            <div className="bg-slate-50 rounded-full w-40 h-40 flex flex-col justify-center items-center shadow-inner border border-slate-100">
              <span className="text-4xl font-black text-slate-900">
                {score * 10}%
              </span>
              <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 font-semibold mt-1">
                {score} / {DRIVING_QUIZ_DATA.length} Correct
              </span>
            </div>
          </div>

          {/* Pass status banner */}
          <div className={`p-4 rounded-xl border max-w-sm mx-auto text-xs ${
            score >= passThreshold
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-rose-50 border-rose-200 text-rose-800"
          }`}>
            <h4 className="font-bold mb-1 flex items-center justify-center gap-1.5">
              {score >= passThreshold ? "🎉 Theory Test Approved!" : "⚠️ Additional Practice Recommended"}
            </h4>
            <p className="leading-normal">
              {score >= passThreshold
                ? `Wonderful! You achieved the standard licensing approval limit (${passThreshold * 10}% accuracy required to secure a permit).`
                : "Learners should securely read instructions cards, and try again until mastering at least 8 correct questions."}
            </p>
          </div>

          {/* Review answers toggle block */}
          {reviewMode && (
            <div className="text-left space-y-4 pt-4 border-t border-slate-100">
              <h3 className="font-bold text-xs text-slate-800 uppercase tracking-widest mb-3">
                Review of your Answers
              </h3>

              <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                {DRIVING_QUIZ_DATA.map((q, idx) => {
                  const uAns = userAnswers[idx];
                  const isCorrect = uAns === q.correctAnswerIndex;
                  return (
                    <div key={q.id} className="p-3.5 rounded-lg border border-slate-100 bg-slate-50/50 space-y-2 text-xs">
                      <div className="flex items-start justify-between gap-4">
                        <span className="font-bold text-slate-800">
                          {idx + 1}. {q.question}
                        </span>
                        <span className={`px-2 py-0.5 rounded font-bold text-[10px] uppercase ${
                          isCorrect ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                        }`}>
                          {isCorrect ? "Correct" : "Wrong"}
                        </span>
                      </div>
                      
                      <p className="text-[11px] text-slate-650 text-slate-500">
                        Your answer: <span className="font-semibold">{q.options[uAns]}</span>
                      </p>
                      {!isCorrect && (
                        <p className="text-[11px] text-emerald-700">
                          Correct: <span className="font-semibold">{q.options[q.correctAnswerIndex]}</span>
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-4 border-t border-slate-100">
            <button
              id="btn-restart-quiz"
              type="button"
              className="w-full sm:w-auto bg-slate-900 text-white font-semibold text-xs py-2.5 px-6 rounded-xl hover:bg-slate-850 flex items-center justify-center gap-1.5 transition"
              onClick={handleRestartQuiz}
            >
              <RotateCcw className="w-4 h-4" /> Take Quiz Again
            </button>
            <button
              id="btn-toggle-review"
              type="button"
              className="w-full sm:w-auto bg-slate-100 text-slate-700 font-semibold text-xs py-2.5 px-6 rounded-xl hover:bg-slate-200 transition"
              onClick={() => setReviewMode(!reviewMode)}
            >
              {reviewMode ? "Hide Answers Review" : "Review Correct Answers"}
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
