/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { UserProgress, PracticeSession } from "../types";
import { DRIVING_SKILLS_DATA } from "../data/drivingSkillsData";
import { Award, BookOpen, Clock, Plus, ShieldCheck, Trash2, Milestone, RotateCcw, AlertTriangle, Calendar, Download, ExternalLink } from "lucide-react";

interface ProgressDashboardProps {
  progress: UserProgress;
  onChangeProgress: (newProgress: UserProgress) => void;
  onNavigateToSkill: (skillId: string) => void;
}

export default function ProgressDashboard({
  progress,
  onChangeProgress,
  onNavigateToSkill
}: ProgressDashboardProps) {
  const [nameInput, setNameInput] = useState(progress.name);
  const [showLogForm, setShowLogForm] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  
  // Log form state
  const [selectedSkillId, setSelectedSkillId] = useState(DRIVING_SKILLS_DATA[0].id);
  const [duration, setDuration] = useState("20");
  const [confidence, setConfidence] = useState(3);
  const [notes, setNotes] = useState("");

  // Outlook Planner appointment scheduler states
  const [scheduleSkillId, setScheduleSkillId] = useState(DRIVING_SKILLS_DATA[0].id);
  const [scheduleDate, setScheduleDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  });
  const [scheduleTime, setScheduleTime] = useState("10:00");
  const [scheduleDuration, setScheduleDuration] = useState("60");

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onChangeProgress({
        ...progress,
        name: nameInput.trim()
      });
    }
  };

  const handleTransmissionChange = (type: "Automatic" | "Manual") => {
    onChangeProgress({
      ...progress,
      transmission: type
    });
  };

  const handleAddSession = (e: React.FormEvent) => {
    e.preventDefault();
    const newSession: PracticeSession = {
      id: "session_" + Date.now(),
      date: new Date().toISOString().split("T")[0],
      skillId: selectedSkillId,
      durationMinutes: parseInt(duration) || 20,
      confidence: confidence,
      notes: notes.trim()
    };

    onChangeProgress({
      ...progress,
      sessions: [newSession, ...progress.sessions]
    });

    // Reset form
    setNotes("");
    setShowLogForm(false);
  };

  const handleDeleteSession = (id: string) => {
    onChangeProgress({
      ...progress,
      sessions: progress.sessions.filter(s => s.id !== id)
    });
  };

  const handleResetProgress = () => {
    setShowResetConfirm(true);
  };

  const executeResetProgress = () => {
    onChangeProgress({
      name: "Beginner Driver",
      transmission: "Automatic",
      completedSkills: [],
      quizScores: [],
      sessions: []
    });
    setNameInput("Beginner Driver");
    setShowResetConfirm(false);
  };

  // Generate Microsoft Outlook Calendar deep link URLs
  const getOutlookUrl = (accountType: "personal" | "business") => {
    try {
      const baseUrl = accountType === "personal" 
        ? "https://outlook.live.com/calendar/0/deeplink/compose"
        : "https://outlook.office.com/calendar/0/deeplink/compose";
      
      if (!scheduleDate || !scheduleTime) {
        return "#";
      }

      // Parse date parts to be cross-browser safe
      const parts = scheduleDate.split("-");
      const timeParts = scheduleTime.split(":");
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10);
      const day = parseInt(parts[2], 10);
      const hour = parseInt(timeParts[0], 10);
      const minute = parseInt(timeParts[1], 10);
      
      if (isNaN(year) || isNaN(month) || isNaN(day) || isNaN(hour) || isNaN(minute)) {
        return "#";
      }

      const startD = new Date(year, month - 1, day, hour, minute);
      if (isNaN(startD.getTime())) {
        return "#";
      }
      
      const durMin = parseInt(scheduleDuration) || 60;
      const endD = new Date(startD.getTime() + durMin * 60000);
      
      const padL = (num: number) => num.toString().padStart(2, "0");
      const startISO = `${year}-${padL(month)}-${padL(day)}T${padL(hour)}:${padL(minute)}:00`;
      const endISO = `${endD.getFullYear()}-${padL(endD.getMonth() + 1)}-${padL(endD.getDate())}T${padL(endD.getHours())}:${padL(endD.getMinutes())}:00`;

      const skillObj = DRIVING_SKILLS_DATA.find(s => s.id === scheduleSkillId);
      const title = skillObj ? skillObj.title : "General Operations Practice";
      
      const subject = encodeURIComponent(`Academy Driving Practice: ${title}`);
      const location = encodeURIComponent("Beginner Training Zone & Local Highways");
      const body = encodeURIComponent(
        `Academy Lesson Reminder\n\n` +
        `- Focus Area: ${title}\n` +
        `- Gearbox Setting: ${progress.transmission}\n` +
        `- Duration: ${durMin} minutes\n\n` +
        `Keep standard controls calibrated, visual mirrors checked, and seatbelts fully secured. Made with Driving Academy App!`
      );

      return `${baseUrl}?rru=addevent&subject=${subject}&startdt=${startISO}&enddt=${endISO}&body=${body}&location=${location}`;
    } catch (e) {
      console.error("Error generating Outlook URL", e);
      return "#";
    }
  };

  const handleDownloadIcs = () => {
    try {
      if (!scheduleDate || !scheduleTime) return;
      
      const parts = scheduleDate.split("-");
      const timeParts = scheduleTime.split(":");
      const year = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10);
      const day = parseInt(parts[2], 10);
      const hour = parseInt(timeParts[0], 10);
      const minute = parseInt(timeParts[1], 10);
      
      if (isNaN(year) || isNaN(month) || isNaN(day) || isNaN(hour) || isNaN(minute)) {
        return;
      }

      const startD = new Date(year, month - 1, day, hour, minute);
      if (isNaN(startD.getTime())) return;
      
      const skillObj = DRIVING_SKILLS_DATA.find(s => s.id === scheduleSkillId);
      const title = skillObj ? skillObj.title : "General Operations Practice";
      const durMin = parseInt(scheduleDuration) || 60;
      const endD = new Date(startD.getTime() + durMin * 60000);

      const pad = (num: number) => num.toString().padStart(2, "0");
      const formatUTC = (d: Date) => {
        return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
      };

      const stamp = formatUTC(new Date());
      const startStr = formatUTC(startD);
      const endStr = formatUTC(endD);

      const icsLines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Academy driving//Lessons//EN",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        `UID:lesson_${Date.now()}@drivingacademy.beginners`,
        `DTSTAMP:${stamp}`,
        `DTSTART:${startStr}`,
        `DTEND:${endStr}`,
        `SUMMARY:Driving Practice: ${title}`,
        `DESCRIPTION:Curriculum area: ${title}. Vehicle settings: ${progress.transmission} transition. Plan carefully and check blindspots!`,
        "LOCATION:Practice Roads & Parking Zone",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");

      const blob = new Blob([icsLines], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const tag = document.createElement("a");
      tag.href = url;
      tag.setAttribute("download", `driving_practice_${scheduleSkillId}.ics`);
      document.body.appendChild(tag);
      tag.click();
      document.body.removeChild(tag);
      URL.revokeObjectURL(url);
    } catch (e) {
      console.error("Error downloading ICS file", e);
    }
  };

  // Calculations
  const totalMinutes = progress.sessions.reduce((acc, s) => acc + s.durationMinutes, 0);
  const totalHours = (totalMinutes / 60).toFixed(1);
  const masteredCount = progress.completedSkills.length;
  const totalSkillsCount = DRIVING_SKILLS_DATA.length;
  const masterPercentage = Math.round((masteredCount / totalSkillsCount) * 100);

  const highestQuizScore = progress.quizScores.length > 0 
    ? Math.max(...progress.quizScores.map(q => Math.round((q.score / q.total) * 100))) 
    : 0;

  return (
    <div id="progress-dashboard" className="space-y-8">
      {/* Intro Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-2xl p-6 md:p-8 text-white shadow-md relative overflow-hidden">
        <div className="absolute right-0 bottom-0 opacity-10 pointer-events-none transform translate-y-4 translate-x-4">
          <Milestone className="w-64 h-64 text-emerald-400" />
        </div>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <span className="inline-block bg-emerald-500/20 text-emerald-400 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-500/10">
              License Prep: Cat B Car Driver
            </span>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                Welcome back, {progress.name}!
              </h2>
            </div>
            <p className="text-slate-300 max-w-xl text-sm md:text-base">
              Track your driving milestones, log practice hours behind the wheel, and configure your cockpit settings.
            </p>
          </div>

          <div className="bg-slate-800/80 backdrop-blur border border-slate-700 p-4 rounded-xl space-y-3 min-w-[240px]">
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-widest">
              My Driving Vehicle Preference
            </h4>
            <div className="grid grid-cols-2 gap-2 bg-slate-900 p-1 rounded-lg">
              <button
                id="btn-trans-auto"
                type="button"
                className={`py-1.5 text-xs font-medium rounded-md transition-all ${
                  progress.transmission === "Automatic"
                    ? "bg-emerald-500 text-slate-950 shadow"
                    : "text-slate-400 hover:text-white"
                }`}
                onClick={() => handleTransmissionChange("Automatic")}
              >
                Automatic
              </button>
              <button
                id="btn-trans-manual"
                type="button"
                className={`py-1.5 text-xs font-medium rounded-md transition-all ${
                  progress.transmission === "Manual"
                    ? "bg-emerald-500 text-slate-950 shadow"
                    : "text-slate-400 hover:text-white"
                }`}
                onClick={() => handleTransmissionChange("Manual")}
              >
                Manual (Stick Shift)
              </button>
            </div>
            <p className="text-[11px] text-slate-400 text-center leading-tight">
              Switches pedagogy cockpit controls between standard PRND and 3-pedal clutch setups.
            </p>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Practice Timer Indicator */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex items-start gap-4 hover:border-emerald-100 transition duration-300">
          <div className="bg-emerald-50 text-emerald-600 rounded-xl p-3">
            <Clock className="w-6 h-6" />
          </div>
          <div className="flex-1 space-y-1">
            <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider">Practice Time Logged</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-slate-900">{totalHours}</span>
              <span className="text-sm font-medium text-slate-500">hours</span>
            </div>
            <p className="text-xs text-slate-400">Recorded across {progress.sessions.length} training sessions</p>
          </div>
        </div>

        {/* Mastered Skills Card */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex items-start gap-4 hover:border-indigo-100 transition duration-300">
          <div className="bg-indigo-50 text-indigo-600 rounded-xl p-3">
            <Award className="w-6 h-6" />
          </div>
          <div className="flex-1 space-y-1">
            <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider">Skills Mastered</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-slate-900">{masteredCount}</span>
              <span className="text-sm font-medium text-slate-500">/ {totalSkillsCount}</span>
            </div>
            {/* Progress bar */}
            <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1.5">
              <div 
                className="bg-indigo-600 h-1.5 rounded-full transition-all duration-500" 
                style={{ width: `${masterPercentage}%` }}
              />
            </div>
            <p className="text-xs text-slate-400">{masterPercentage}% Curriculum complete</p>
          </div>
        </div>

        {/* Permit Theory Score */}
        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm flex items-start gap-4 hover:border-amber-100 transition duration-300">
          <div className="bg-amber-50 text-amber-600 rounded-xl p-3">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="flex-1 space-y-1">
            <h3 className="text-xs font-medium text-slate-500 uppercase tracking-wider font-sans">Theory Quiz Accuracy</h3>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-slate-900">{highestQuizScore}</span>
              <span className="text-sm font-medium text-slate-500">%</span>
            </div>
            <p className="text-xs text-slate-400">
              {progress.quizScores.length > 0 
                ? `Based on ${progress.quizScores.length} attempts` 
                : "No quiz attempts yet"}
            </p>
          </div>
        </div>
      </div>

      {/* Two Columns: Action Panel & Recent logs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column - Controls & Practice Logger */}
        <div className="lg:col-span-4 space-y-6">
          {/* Profile Editor */}
          <div className="bg-white border border-slate-150 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-slate-500" />
              Driver Profile Name
            </h3>
            <form onSubmit={handleSaveName} className="flex gap-2">
              <input
                id="input-profile-name"
                type="text"
                className="flex-1 text-sm border border-slate-200 rounded-lg px-3 py-2 focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                placeholder="Enter learner's name"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
              />
              <button
                id="btn-save-name"
                type="submit"
                className="bg-slate-900 text-white text-xs font-semibold px-3 py-2 rounded-lg hover:bg-slate-800 transition"
              >
                Update
              </button>
            </form>
          </div>

          {/* Quick Practice Logger Button / Area */}
          <div className="bg-white border border-slate-150 rounded-xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-500" />
                Practice Log Entry
              </h3>
              {!showLogForm && (
                <button
                  id="btn-log-toggle"
                  type="button"
                  className="bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-lg p-1 hover:bg-emerald-100 transition"
                  onClick={() => setShowLogForm(true)}
                  title="Log Driving Hour"
                >
                  <Plus className="w-4 h-4" />
                </button>
              )}
            </div>

            {showLogForm ? (
              <form onSubmit={handleAddSession} className="space-y-3 text-xs text-slate-700">
                <div className="space-y-1">
                  <label htmlFor="log-skill" className="font-semibold text-slate-500">Practice Skill Focus</label>
                  <select
                    id="log-skill"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                    value={selectedSkillId}
                    onChange={(e) => setSelectedSkillId(e.target.value)}
                  >
                    {DRIVING_SKILLS_DATA.map(skill => (
                      <option key={skill.id} value={skill.id}>
                        {skill.title} ({skill.difficulty})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label htmlFor="log-duration" className="font-semibold text-slate-500">Minutes Drank</label>
                    <input
                      id="log-duration"
                      type="number"
                      min="5"
                      max="300"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                    />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="log-confidence" className="font-semibold text-slate-500">Confidence (1-5)</label>
                    <select
                      id="log-confidence"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                      value={confidence}
                      onChange={(e) => setConfidence(e.target.value ? parseInt(e.target.value) : 3)}
                    >
                      <option value="1">1 - Panicky / Unsafe</option>
                      <option value="2">2 - Hesitant</option>
                      <option value="3">3 - Standard Focus</option>
                      <option value="4">4 - Getting Confident</option>
                      <option value="5">5 - Completely Mastered</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="log-notes" className="font-semibold text-slate-500">Session Notes & Reflections</label>
                  <textarea
                    id="log-notes"
                    rows={2}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-emerald-500 focus:outline-none"
                    placeholder="E.g., struggled with looking over left bumper shoulder, but lined up parallel references perfectly"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div className="flex gap-2 pt-1">
                  <button
                    id="btn-log-submit"
                    type="submit"
                    className="flex-1 bg-emerald-600 text-white font-semibold py-2 rounded-lg hover:bg-emerald-500 transition text-[11px]"
                  >
                    Save Practice Log
                  </button>
                  <button
                    id="btn-log-cancel"
                    type="button"
                    className="bg-slate-100 text-slate-600 font-medium px-2.5 py-2 rounded-lg hover:bg-slate-200 transition text-[11px]"
                    onClick={() => setShowLogForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="bg-slate-50 rounded-lg p-4 text-center border border-dashed border-slate-200">
                <p className="text-xs text-slate-500 leading-relaxed mb-3">
                  Completed a real practice drive? Log it to build your total student practice target!
                </p>
                <button
                  id="btn-log-start"
                  type="button"
                  className="bg-emerald-600 text-white text-xs font-semibold px-4 py-2 rounded-lg hover:bg-emerald-500 transition inline-flex items-center gap-1.5"
                  onClick={() => setShowLogForm(true)}
                >
                  <Plus className="w-3.5 h-3.5" /> Log Steering Practice Hour
                </button>
              </div>
            )}
          </div>

          {/* Microsoft Outlook Lesson Planner / Calendar Scheduler */}
          <div className="bg-white border border-slate-150 rounded-xl p-5 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Calendar className="w-4 h-4 text-indigo-600" />
              Outlook Lesson Planner
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Plan and add your upcoming hands-on driving practices or lessons to your <strong>Microsoft Outlook Calendar</strong> to stay consistent.
            </p>

            <div className="space-y-3 text-xs text-slate-700">
              <div className="space-y-1">
                <label htmlFor="sched-skill" className="font-semibold text-slate-500">Upcoming Practice Focus</label>
                <select
                  id="sched-skill"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                  value={scheduleSkillId}
                  onChange={(e) => setScheduleSkillId(e.target.value)}
                >
                  {DRIVING_SKILLS_DATA.map(skill => (
                    <option key={skill.id} value={skill.id}>
                      {skill.title} ({skill.difficulty})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1">
                  <label htmlFor="sched-date" className="font-semibold text-slate-500">Target Date</label>
                  <input
                    id="sched-date"
                    type="date"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                  />
                </div>
                <div className="space-y-1">
                  <label htmlFor="sched-time" className="font-semibold text-slate-500">Start Time</label>
                  <input
                    id="sched-time"
                    type="time"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label htmlFor="sched-duration" className="font-semibold text-slate-500">Lesson Duration (Mins)</label>
                <select
                  id="sched-duration"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:ring-1 focus:ring-indigo-500 focus:outline-none"
                  value={scheduleDuration}
                  onChange={(e) => setScheduleDuration(e.target.value)}
                >
                  <option value="30">30 minutes</option>
                  <option value="45">45 minutes</option>
                  <option value="60">1 hour (Recommended)</option>
                  <option value="90">1.5 hours</option>
                  <option value="120">2 hours</option>
                </select>
              </div>

              <div className="h-px bg-slate-100 my-2" />

              <div className="space-y-2">
                <span className="font-semibold text-[10px] text-slate-400 uppercase tracking-wider block">Add to Outlook Calendar Options</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <a
                    id="btn-add-outlook-live"
                    href={getOutlookUrl("personal")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-indigo-600 hover:bg-slate-900 text-white text-[11px] font-semibold py-2.5 px-3 rounded-lg transition text-center flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Outlook (Personal)
                  </a>
                  <a
                    id="btn-add-outlook-office"
                    href={getOutlookUrl("business")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-sky-600 hover:bg-slate-900 text-white text-[11px] font-semibold py-2.5 px-3 rounded-lg transition text-center flex items-center justify-center gap-1.5 shadow-md"
                  >
                    <ExternalLink className="w-3.5 h-3.5" /> Outlook (0365)
                  </a>
                </div>

                <button
                  id="btn-download-ics"
                  type="button"
                  className="w-full border border-slate-200 hover:bg-slate-50 text-slate-700 text-[11px] font-semibold py-2 rounded-lg transition text-center flex items-center justify-center gap-1.5"
                  onClick={handleDownloadIcs}
                >
                  <Download className="w-3.5 h-3.5" /> Download Offline .ics File
                </button>
              </div>
            </div>
          </div>

          {/* Quick Help Box */}
          <div className="bg-amber-50/50 border border-amber-200/50 rounded-xl p-4 space-y-2 text-xs">
            <h4 className="font-bold text-amber-900 flex items-center gap-1.5">
              💡 Beginner Tip of the Match
            </h4>
            <p className="text-amber-850 text-amber-700 leading-relaxed">
              Always adjust your rear and side-view mirrors <strong>before</strong> you turn the ignition key. Your body posture shifts, altering your mirror reflections. Setting mirrors prior to departure is a standard licensing evaluation step!
            </p>
          </div>
        </div>

        {/* Right Column - Curriculum Milestones & Practice History */}
        <div className="lg:col-span-8 space-y-6">
          {/* List of Curriculum Masteries */}
          <div className="bg-white border border-slate-150 rounded-xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
              Curriculum Core Milestones
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {DRIVING_SKILLS_DATA.map((skill) => {
                const isCompleted = progress.completedSkills.includes(skill.id);
                return (
                  <div
                    key={skill.id}
                    className={`flex items-center justify-between p-3.5 rounded-xl border transition ${
                      isCompleted 
                        ? "bg-slate-50/50 border-emerald-200" 
                        : "bg-white border-slate-100 hover:border-slate-200"
                    }`}
                  >
                    <div className="space-y-1">
                      <span className="text-xs font-semibold text-slate-800 block">
                        {skill.title}
                      </span>
                      <span className="text-[10px] bg-slate-100 text-slate-550 text-slate-500 px-1.5 py-0.5 rounded uppercase tracking-wider">
                        {skill.difficulty}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        className="text-[11px] font-medium text-slate-500 hover:text-slate-800 transition"
                        onClick={() => onNavigateToSkill(skill.id)}
                      >
                        Study
                      </button>
                      <button
                        type="button"
                        className={`w-6 h-6 rounded-full flex items-center justify-center border transition ${
                          isCompleted
                            ? "bg-emerald-500 border-emerald-500 text-slate-950"
                            : "bg-slate-50 border-slate-200 hover:border-slate-350"
                        }`}
                        onClick={() => {
                          const newCompleted = isCompleted
                            ? progress.completedSkills.filter(id => id !== skill.id)
                            : [...progress.completedSkills, skill.id];
                          onChangeProgress({
                            ...progress,
                            completedSkills: newCompleted
                          });
                        }}
                        title={isCompleted ? "Mark as Incomplete" : "Mark as Mastered"}
                      >
                        ✓
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Practice History list */}
          <div className="bg-white border border-slate-150 rounded-xl p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                  Logbook History
                </h3>
                <p className="text-xs text-slate-400">Recorded offline sessions with your trainer or school</p>
              </div>
              {progress.sessions.length > 0 && (
                <button
                  id="btn-reset"
                  type="button"
                  className="text-xs text-red-500 hover:text-red-700 flex items-center gap-1.5 transition"
                  onClick={handleResetProgress}
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset Data
                </button>
              )}
            </div>

            {progress.sessions.length === 0 ? (
              <div className="text-center py-8 bg-slate-50/50 rounded-xl border border-dashed border-slate-100">
                <Clock className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs text-slate-400">Your logbook is empty. Enter your first practice session on the left!</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
                {progress.sessions.map((session) => {
                  const skill = DRIVING_SKILLS_DATA.find(s => s.id === session.skillId);
                  return (
                    <div
                      key={session.id}
                      className="bg-slate-50/50 hover:bg-slate-50 border border-slate-100 rounded-xl p-3 flex items-start justify-between gap-4 transition"
                    >
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-xs text-slate-800">
                            {skill ? skill.title : "General Driving Basics"}
                          </span>
                          <span className="bg-slate-200/60 text-slate-650 text-[10px] px-1.5 py-0.5 rounded font-mono">
                            {session.durationMinutes} min
                          </span>
                        </div>
                        {session.notes && (
                          <p className="text-xs text-slate-600 line-clamp-2 italic bg-white p-1.5 rounded border border-slate-100">
                            "{session.notes}"
                          </p>
                        )}
                        <div className="flex items-center gap-4 text-[10px] text-slate-400">
                          <span>Date: {session.date}</span>
                          <span className="flex items-center gap-1">
                            Confidence: 
                            <span className="font-semibold text-slate-700">
                              {"★".repeat(session.confidence)}{"☆".repeat(5 - session.confidence)}
                            </span>
                          </span>
                        </div>
                      </div>

                      <button
                        type="button"
                        className="text-slate-400 hover:text-red-500 p-1 rounded transition"
                        onClick={() => handleDeleteSession(session.id)}
                        title="Delete entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {showResetConfirm && (
        <div id="reset-confirm-modal" className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl max-w-sm w-full border border-slate-100 p-6 shadow-2xl space-y-4 text-center">
            <div className="bg-red-50 text-red-600 w-12 h-12 rounded-full flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-900">
                Confirm Reset Progress
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Are you sure you want to completely reset all your driver achievements, quiz credentials, and custom practice journals? This step is permanent and cannot be undone.
              </p>
            </div>

            <div className="flex gap-2">
              <button
                id="btn-confirm-delete-yes"
                type="button"
                className="flex-1 bg-red-600 text-white text-xs font-semibold py-2.5 rounded-xl hover:bg-red-700 transition"
                onClick={executeResetProgress}
              >
                Yes, Reset All
              </button>
              <button
                id="btn-confirm-delete-no"
                type="button"
                className="flex-1 bg-slate-100 text-slate-700 text-xs font-semibold py-2.5 rounded-xl hover:bg-slate-200 transition"
                onClick={() => setShowResetConfirm(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
