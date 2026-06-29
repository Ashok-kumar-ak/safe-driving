/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { UserProgress } from "./types";
import ProgressDashboard from "./components/ProgressDashboard";
import CockpitTrainer from "./components/CockpitTrainer";
import SkillsCatalog from "./components/SkillsCatalog";
import ScenarioQuiz from "./components/ScenarioQuiz";
import ReactionStopTest from "./components/ReactionStopTest";
import { 
  Car, 
  Gauge, 
  Map, 
  HelpCircle, 
  Compass, 
  Award, 
  Clock, 
  User, 
  ExternalLink 
} from "lucide-react";

// Storage Key
const LOCAL_STORAGE_KEY = "car_driver_academy_progress";

const DEFAULT_PROGRESS: UserProgress = {
  name: "Beginner Driver",
  transmission: "Automatic",
  completedSkills: [],
  quizScores: [],
  sessions: []
};

type ActiveTab = "dashboard" | "cockpit" | "skills" | "quiz" | "reaction";

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === "object") {
          return {
            name: typeof parsed.name === "string" ? parsed.name : DEFAULT_PROGRESS.name,
            transmission: (parsed.transmission === "Automatic" || parsed.transmission === "Manual") ? parsed.transmission : DEFAULT_PROGRESS.transmission,
            completedSkills: Array.isArray(parsed.completedSkills) ? parsed.completedSkills : DEFAULT_PROGRESS.completedSkills,
            quizScores: Array.isArray(parsed.quizScores) ? parsed.quizScores : DEFAULT_PROGRESS.quizScores,
            sessions: Array.isArray(parsed.sessions) ? parsed.sessions : DEFAULT_PROGRESS.sessions,
          };
        }
      }
      return DEFAULT_PROGRESS;
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  const [activeTab, setActiveTab] = useState<ActiveTab>("dashboard");
  const [selectedSkillId, setSelectedSkillId] = useState<string>("parallel-parking");

  // Sync state with LocalStorage safely
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(progress));
    } catch (e) {
      console.error("Storage write failure:", e);
    }
  }, [progress]);

  const handleUpdateProgress = (newProgress: UserProgress) => {
    setProgress(newProgress);
  };

  const handleNavigateToSkill = (skillId: string) => {
    setSelectedSkillId(skillId);
    setActiveTab("skills");
  };

  // Nav item list
  const navItems = [
    { id: "dashboard", label: "Dashboard", desc: "My hours, logbook entries, and milestones statistics", icon: Gauge },
    { id: "cockpit", label: "Interactive Cockpit", desc: "Study steering holds, pedal pressure, and wing-mirror blindspots", icon: Car },
    { id: "skills", label: "Skills Lessons", desc: "Visual interactive guides for parking, junction setups, and K-turns", icon: Compass },
    { id: "quiz", label: "Theory Permit Test", desc: "10-question license scenarios theory prep assessment", icon: HelpCircle },
    { id: "reaction", label: "Stopping Physics", desc: "Tester game for emergency panic reaction halts", icon: Award }
  ] as const;

  return (
    <div id="driver-academy-root" className="min-h-screen bg-slate-50 text-slate-800 flex flex-col antialiased">
      {/* Prime Header Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm px-4 md:px-8 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-slate-900 text-white rounded-xl p-2.5 shadow-md flex items-center justify-center">
              <Car className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h1 className="text-base md:text-lg font-black tracking-tight text-slate-900 flex items-center gap-2">
                Car Driving Instruction App
                <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full border border-emerald-200 font-bold uppercase tracking-wider font-mono">
                  Beginner ONLY
                </span>
              </h1>
              <p className="text-xs text-slate-400">Interactive curriculum and safety training platform for new drivers</p>
            </div>
          </div>

          <div className="flex items-center gap-4 font-mono text-xs">
            {/* Display logged total practice duration */}
            <div className="bg-slate-50 border border-slate-100 rounded-lg px-3.5 py-1.5 flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-600" />
              <span className="text-slate-500">Practice Logged:</span>
              <span className="font-extrabold text-slate-900">
                {(progress.sessions.reduce((acc, s) => acc + s.durationMinutes, 0) / 60).toFixed(1)} hrs
              </span>
            </div>

            {/* User preferenced vehicle detail */}
            <div className="bg-slate-50 border border-slate-100 rounded-lg px-3.5 py-1.5 flex items-center gap-2">
              <span className="text-slate-500">Gearbox Mode:</span>
              <span className="font-extrabold text-indigo-600 uppercase">
                {progress.transmission}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Structural Layout */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-8 py-8 flex flex-col md:flex-row gap-8 items-start">
        
        {/* Navigation panel */}
        <aside className="w-full md:w-64 bg-white border border-slate-150 rounded-2xl p-4 shadow-sm shrink-0 space-y-4">
          <div className="px-2 py-1">
            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">
              Academy Curriculum
            </h3>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-item-${item.id}`}
                  type="button"
                  className={`w-full flex items-center gap-3.5 p-3 rounded-xl text-left transition duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-slate-900 text-white font-semibold shadow"
                      : "text-slate-650 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                  onClick={() => setActiveTab(item.id)}
                >
                  <Icon className={`w-5 h-5 shrink-0 ${isSelected ? "text-emerald-400" : "text-slate-400"}`} />
                  <div>
                    <span className="text-xs font-bold block leading-snug">{item.label}</span>
                    <span className={`text-[9px] block leading-tight truncate max-w-[160px] ${
                      isSelected ? "text-slate-400" : "text-slate-400"
                    }`}>
                      {item.desc}
                    </span>
                  </div>
                </button>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-slate-100 px-2 space-y-2 text-[11px] text-slate-400">
            <h4 className="font-semibold text-slate-500">Classroom Policies:</h4>
            <p className="leading-relaxed">This tutorial strictly covers Category B standard car drivers. Motorcycles or heavy commercial trucks are excluded for simplicity.</p>
          </div>
        </aside>

        {/* Dynamic assessment display panels */}
        <main className="flex-1 w-full overflow-hidden min-h-[500px]">
          
          {activeTab === "dashboard" && (
            <ProgressDashboard
              progress={progress}
              onChangeProgress={handleUpdateProgress}
              onNavigateToSkill={handleNavigateToSkill}
            />
          )}

          {activeTab === "cockpit" && (
            <CockpitTrainer
              progress={progress}
            />
          )}

          {activeTab === "skills" && (
            <SkillsCatalog
              progress={progress}
              onChangeProgress={handleUpdateProgress}
              selectedSkillId={selectedSkillId}
              onSelectSkillId={setSelectedSkillId}
            />
          )}

          {activeTab === "quiz" && (
            <ScenarioQuiz
              progress={progress}
              onChangeProgress={handleUpdateProgress}
            />
          )}

          {activeTab === "reaction" && (
            <ReactionStopTest
              progress={progress}
            />
          )}

        </main>

      </div>

      {/* Footer Disclaimer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 text-center text-[11px] text-slate-400 font-mono">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p>© 2026 Car Driving Academy for Beginners • Designed exclusively for standard car education.</p>
          <p className="text-slate-400">
            ⚠️ <strong>Legal Disclaimer:</strong> This application is a theoretical classroom simulator tool and should not substitute physical instruction from an certified local driver examiner or school. Always secure seatbelts fully!
          </p>
        </div>
      </footer>
    </div>
  );
}
