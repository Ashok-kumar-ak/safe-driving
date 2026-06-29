/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface SkillStep {
  stepNum: number;
  title: string;
  text: string;
  steeringAngle?: number; // visual steering wheel direction, e.g., -45 for left, +45 for right
  gear?: string; // e.g., "D", "R", "P", "1st", "2nd"
  diagramType?: string; // visual helper key for rendering customized SVG positions
}

export interface DrivingSkill {
  id: string;
  title: string;
  category: "maneuver" | "road" | "safety" | "advanced";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedTime: string;
  shortDesc: string;
  longDesc: string;
  steps: SkillStep[];
  criticalRules: string[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  category: "fundamentals" | "parking" | "right-of-way" | "hazards";
  diagramType?: "intersection" | "blindspot" | "parallel" | "general";
}

export interface PracticeSession {
  id: string;
  date: string;
  skillId: string;
  durationMinutes: number;
  notes: string;
  confidence: number; // 1 to 5
}

export interface UserProgress {
  name: string;
  transmission: "Automatic" | "Manual";
  completedSkills: string[]; // ids
  quizScores: { quizId: string; score: number; total: number; date: string }[];
  sessions: PracticeSession[];
}
