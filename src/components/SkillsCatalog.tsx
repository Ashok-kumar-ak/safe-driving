/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { UserProgress, DrivingSkill, SkillStep } from "../types";
import { DRIVING_SKILLS_DATA } from "../data/drivingSkillsData";
import { ChevronLeft, ChevronRight, CheckCircle2, Award, Clock, ArrowRight, ShieldAlert } from "lucide-react";

interface SkillsCatalogProps {
  progress: UserProgress;
  onChangeProgress: (newProgress: UserProgress) => void;
  selectedSkillId: string;
  onSelectSkillId: (id: string) => void;
}

export default function SkillsCatalog({
  progress,
  onChangeProgress,
  selectedSkillId,
  onSelectSkillId
}: SkillsCatalogProps) {
  const activeSkill = DRIVING_SKILLS_DATA.find(s => s.id === selectedSkillId) || DRIVING_SKILLS_DATA[0];
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // Safely update selected skill and reset active step index
  const handleSelectSkillId = (id: string) => {
    onSelectSkillId(id);
    setActiveStepIdx(0);
  };

  const isCompleted = progress.completedSkills.includes(activeSkill.id);

  const handleToggleCompleted = () => {
    const isNowCompleted = !isCompleted;
    const newCompleted = isNowCompleted
      ? [...progress.completedSkills, activeSkill.id]
      : progress.completedSkills.filter(id => id !== activeSkill.id);
    
    onChangeProgress({
      ...progress,
      completedSkills: newCompleted
    });
  };

  const nextStep = () => {
    if (activeStepIdx < activeSkill.steps.length - 1) {
      setActiveStepIdx(activeStepIdx + 1);
    }
  };

  const prevStep = () => {
    if (activeStepIdx > 0) {
      setActiveStepIdx(activeStepIdx - 1);
    }
  };

  const activeStep: SkillStep = activeSkill.steps[activeStepIdx] || activeSkill.steps[0];

  // Helper function to render customized interactive SVGs for each step!
  // This provides beautiful, responsive, and immediate visual simulation of car alignments.
  const renderInteractiveDiagram = (skillId: string, stepNum: number) => {
    // Standard drawing parameters
    const svgWidth = 400;
    const svgHeight = 220;

    switch (skillId) {
      case "parallel-parking":
        return (
          <svg className="w-full h-full bg-slate-800 rounded-xl" viewBox={`0 0 ${svgWidth} ${svgHeight}`} xmlns="http://www.w3.org/2000/svg">
            {/* Grid & Curbs */}
            <rect width="100%" height="100%" fill="#1e293b" />
            <line x1="0" y1="180" x2="400" y2="180" stroke="#f1f5f9" strokeWidth="6" /> {/* Curb Line */}
            <rect x="0" y="180" width="400" height="40" fill="#475569" /> {/* Sidewalk */}

            {/* Parking space bounding indicators */}
            <line x1="120" y1="180" x2="120" y2="120" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3,3" />
            <line x1="280" y1="180" x2="280" y2="120" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3,3" />

            {/* Parked front vehicle */}
            <g transform="translate(60, 130)">
              <rect x="-35" y="-18" width="70" height="36" rx="6" fill="#64748b" /> {/* Vehicle body */}
              <rect x="15" y="-12" width="12" height="24" rx="2" fill="#334155" /> {/* Windshield */}
              <circle cx="-15" cy="-21" r="5" fill="#000" /> {/* Top Wheel */}
              <circle cx="15" cy="-21" r="5" fill="#000" />
              <circle cx="-15" cy="21" r="5" fill="#000" /> {/* Bottom Wheel */}
              <circle cx="15" cy="21" r="5" fill="#000" />
              <text x="0" y="4" fill="#cbd5e1" fontSize="9" fontWeight="bold" textAnchor="middle" transform="rotate(-90)">FRONT</text>
            </g>

            {/* Parked rear vehicle */}
            <g transform="translate(340, 130)">
              <rect x="-35" y="-18" width="70" height="36" rx="6" fill="#64748b" />
              <rect x="-27" y="-12" width="12" height="24" rx="2" fill="#334155" /> 
              <circle cx="-15" cy="-21" r="5" fill="#000" /> 
              <circle cx="15" cy="-21" r="5" fill="#000" />
              <circle cx="-15" cy="21" r="5" fill="#000" /> 
              <circle cx="15" cy="21" r="5" fill="#000" />
              <text x="0" y="4" fill="#cbd5e1" fontSize="9" fontWeight="bold" textAnchor="middle" transform="rotate(-90)">REAR</text>
            </g>

            {/* TARGET PARKING SPACE */}
            <text x="200" y="155" fill="#475569" fontSize="10" textAnchor="middle" className="font-mono">PARKING BAY</text>

            {/* User car representation (Teal) with dynamic positions and angles! */}
            {stepNum === 1 && (
              /* Step 1: Aligned right next to the front car */
              <g transform="translate(60, 75)">
                <rect x="-35" y="-18" width="70" height="36" rx="6" fill="#10b981" className="shadow-lg" />
                <rect x="15" y="-12" width="12" height="24" rx="2" fill="#064e3b" />
                {/* Reference alignment laser beam */}
                <line x1="35" y1="0" x2="35" y2="55" stroke="#fbbf24" strokeWidth="2" strokeDasharray="3,3" />
                <text x="0" y="4" fill="#fff" fontSize="9" fontWeight="bold" textAnchor="middle" transform="rotate(180)">ME (STEP 1)</text>
              </g>
            )}

            {stepNum === 2 && (
              /* Step 2: Pivoted 45 degrees back towards curb gap */
              <g transform="translate(180, 110) rotate(40)">
                <rect x="-35" y="-18" width="70" height="36" rx="6" fill="#10b981" />
                <rect x="15" y="-12" width="12" height="24" rx="2" fill="#064e3b" />
                {/* Wheels cut right */}
                <rect x="10" y="-23" width="12" height="5" fill="#000" transform="rotate(25, 16, -21)" />
                <rect x="10" y="18" width="12" height="5" fill="#000" transform="rotate(25, 16, 21)" />
                {/* Back tires */}
                <rect x="-20" y="-23" width="12" height="5" fill="#000" />
                <rect x="-20" y="18" width="12" height="5" fill="#000" />
                <text x="0" y="4" fill="#fff" fontSize="9" fontWeight="bold" textAnchor="middle">ME</text>
                {/* Direction indicators */}
                <path d="M-35,0 L-50,-20" fill="none" stroke="#67e8f9" strokeWidth="2" strokeDasharray="2,2" />
              </g>
            )}

            {stepNum === 3 && (
              /* Step 3: Straight back slide deeper */
              <g transform="translate(210, 125) rotate(30)">
                <rect x="-35" y="-18" width="70" height="36" rx="6" fill="#10b981" />
                <rect x="15" y="-12" width="12" height="24" rx="2" fill="#064e3b" />
                {/* Straight wheels */}
                <rect x="10" y="-22" width="12" height="4" fill="#1e293b" />
                <rect x="10" y="18" width="12" height="4" fill="#1e293b" />
                <text x="0" y="4" fill="#fff" fontSize="9" fontWeight="bold" textAnchor="middle">ME</text>
                <line x1="-35" y1="0" x2="-65" y2="0" stroke="#22d3ee" strokeWidth="2" strokeDasharray="4,2" />
              </g>
            )}

            {stepNum === 4 && (
              /* Step 4: Cut Left pivot in */
              <g transform="translate(202, 142) rotate(15)">
                <rect x="-35" y="-18" width="70" height="36" rx="6" fill="#10b981" />
                <rect x="15" y="-12" width="12" height="24" rx="2" fill="#064e3b" />
                {/* Wheels cut left */}
                <rect x="12" y="-23" width="11" height="5" fill="#000" transform="rotate(-25, 17, -21)" />
                <rect x="12" y="18" width="11" height="5" fill="#000" transform="rotate(-25, 17, 21)" />
                <text x="0" y="4" fill="#fff" fontSize="9" fontWeight="bold" textAnchor="middle">ME</text>
              </g>
            )}

            {stepNum === 5 && (
              /* Step 5: Beautiful Centered */
              <g transform="translate(200, 148)">
                <rect x="-35" y="-18" width="70" height="36" rx="6" fill="#10b981" />
                <rect x="15" y="-12" width="12" height="24" rx="2" fill="#064e3b" />
                <circle cx="-15" cy="-21" r="5" fill="#000" /> 
                <circle cx="15" cy="-21" r="5" fill="#000" />
                <circle cx="-15" cy="21" r="5" fill="#000" /> 
                <circle cx="15" cy="21" r="5" fill="#000" />
                <text x="0" y="4" fill="#fff" fontSize="9" fontWeight="bold" textAnchor="middle" transform="rotate(180)">PARKED</text>
                <circle cx="0" cy="0" r="10" fill="rgba(16, 185, 129, 0.4)" className="animate-ping" />
              </g>
            )}
          </svg>
        );

      case "three-point-turn":
        return (
          <svg className="w-full h-full bg-slate-800 rounded-xl" viewBox={`0 0 ${svgWidth} ${svgHeight}`} xmlns="http://www.w3.org/2000/svg">
            {/* Narrow Road drawing */}
            <rect width="100%" height="100%" fill="#1e293b" />
            <line x1="0" y1="40" x2="400" y2="40" stroke="#e2e8f0" strokeWidth="4" /> {/* Top street curb */}
            <line x1="0" y1="180" x2="400" y2="180" stroke="#e2e8f0" strokeWidth="4" /> {/* Bottom street curb */}
            <line x1="0" y1="110" x2="400" y2="110" stroke="#64748b" strokeWidth="2" strokeDasharray="10,10" /> {/* Center line */}

            {stepNum === 1 && (
              /* Step 1: Stopped on right side */
              <g transform="translate(100, 148)">
                <rect x="-32" y="-16" width="64" height="32" rx="5" fill="#10b981" />
                <rect x="12" y="-10" width="10" height="20" rx="2" fill="#064e3b" />
                <text x="0" y="3" fill="#fff" fontSize="9" fontWeight="bold" textAnchor="middle">ME</text>
                {/* Blink indicator */}
                <circle cx="30" cy="-14" r="3" fill="#fbbf24" className="animate-pulse" />
                <text x="-90" y="4" fill="#94a3b8" fontSize="10" transform="rotate(-90)">START POSITION</text>
              </g>
            )}

            {stepNum === 2 && (
              /* Step 2: Cross road fully cut left nose touching curb */
              <g transform="translate(200, 68) rotate(-55)">
                <rect x="-32" y="-16" width="64" height="32" rx="5" fill="#10b981" />
                <rect x="12" y="-10" width="10" height="20" rx="2" fill="#064e3b" />
                <text x="0" y="3" fill="#fff" fontSize="9" fontWeight="bold" textAnchor="middle">ME</text>
                {/* Turning arrow path */}
                <path d="M-60,70 Q-10,50 10,-10" fill="none" stroke="#22d3ee" strokeWidth="2.5" markerStart="url(#arrow)" />
                <text x="40" y="-10" fill="#94a3b8" fontSize="9" transform="rotate(55)">POINT 1</text>
              </g>
            )}

            {stepNum === 3 && (
              /* Step 3: Reverse back to starting curb side cut right */
              <g transform="translate(230, 140) rotate(50)">
                <rect x="-32" y="-16" width="64" height="32" rx="5" fill="#10b981" />
                <rect x="12" y="-10" width="10" height="20" rx="2" fill="#064e3b" />
                <text x="0" y="3" fill="#fff" fontSize="9" fontWeight="bold" textAnchor="middle">ME</text>
                {/* Backwards movement arrow */}
                <path d="M-30,-20 Q-10,-50 -55,-50" fill="none" stroke="#ec4899" strokeWidth="2.5" strokeDasharray="3,2" />
                <text x="-30" y="30" fill="#94a3b8" fontSize="9" transform="rotate(-50)">POINT 2</text>
              </g>
            )}

            {stepNum === 4 && (
              /* Step 4: Straighten out in new direction */
              <g transform="translate(300, 72) rotate(180)">
                <rect x="-32" y="-16" width="64" height="32" rx="5" fill="#10b981" />
                <rect x="12" y="-10" width="10" height="20" rx="2" fill="#064e3b" />
                <text x="0" y="3" fill="#fff" fontSize="9" fontWeight="bold" textAnchor="middle" transform="rotate(180)">DONE</text>
                <path d="M50,0 L80,0" fill="none" stroke="#10b981" strokeWidth="2" />
                <polygon points="80,-4 88,0 80,4" fill="#10b981" />
              </g>
            )}
          </svg>
        );

      case "highway-merging":
        return (
          <svg className="w-full h-full bg-slate-800 rounded-xl" viewBox={`0 0 ${svgWidth} ${svgHeight}`} xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="105%" fill="#1e293b" />
            
            {/* Merging lane geometry */}
            {/* Highway Outer Line */}
            <line x1="0" y1="40" x2="400" y2="40" stroke="#cbd5e1" strokeWidth="4" />
            {/* Mid white lane separating two standard traffic flows */}
            <line x1="0" y1="105" x2="400" y2="105" stroke="#fff" strokeWidth="2" strokeDasharray="12,12" />
            {/* Merging barrier turning to dash */}
            <path d="M0,170 Q250,170 400,105" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="6,4" />
            
            {/* Existing flowing vehicle (red) on highway */}
            <g transform="translate(190, 72)">
              <rect x="-32" y="-16" width="64" height="32" rx="5" fill="#ef4444" />
              <rect x="12" y="-10" width="10" height="20" rx="2" fill="#7f1d1d" />
              <text x="0" y="3" fill="#fff" fontSize="9" textAnchor="middle" transform="rotate(180)">FAST</text>
            </g>

            {/* Existing tail truck on highway */}
            <g transform="translate(60, 72)">
              <rect x="-42" y="-18" width="84" height="36" rx="3" fill="#475569" />
              <text x="0" y="3" fill="#cbd5e1" fontSize="9" textAnchor="middle">TRUCK</text>
            </g>

            {/* User car climbing ramp depending on steps */}
            {stepNum === 1 && (
              <g transform="translate(100, 168)">
                <rect x="-32" y="-16" width="64" height="32" rx="5" fill="#10b981" />
                <rect x="12" y="-10" width="10" height="20" rx="2" fill="#064e3b" />
                <text x="0" y="3" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle">ACCEL</text>
                <text x="0" y="-22" fill="#22d3ee" fontSize="10" className="font-mono animate-pulse">45 MPH ↑</text>
              </g>
            )}

            {stepNum === 2 && (
              <g transform="translate(180, 155) rotate(-10)">
                <rect x="-32" y="-16" width="64" height="32" rx="5" fill="#10b981" />
                <rect x="12" y="-10" width="10" height="20" rx="2" fill="#064e3b" />
                <text x="0" y="3" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle">SIGNAL</text>
                {/* Flash signal Indicator */}
                <circle cx="28" cy="-14" r="4" fill="#fbbf24" className="animate-ping" />
                <circle cx="28" cy="-14" r="3" fill="#fbbf24" />
                <text x="0" y="-22" fill="#22d3ee" fontSize="10" className="font-mono">60 MPH ↑</text>
              </g>
            )}

            {stepNum === 3 && (
              <g transform="translate(280, 130) rotate(-20)">
                <rect x="-32" y="-16" width="64" height="32" rx="5" fill="#10b981" />
                <rect x="12" y="-10" width="10" height="20" rx="2" fill="#064e3b" />
                <text x="0" y="3" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle">SLID IN</text>
                {/* Safe cushion zone indicator lines */}
                <path d="M35,-10 L70,-10" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="2,2" />
                <path d="M35,10 L70,10" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="2,2" />
              </g>
            )}

            {stepNum === 4 && (
              <g transform="translate(320, 105)">
                <rect x="-32" y="-16" width="64" height="32" rx="5" fill="#10b981" />
                <rect x="12" y="-10" width="10" height="20" rx="2" fill="#064e3b" />
                <text x="0" y="3" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle" transform="rotate(180)">MERGED</text>
                <circle cx="0" cy="0" r="14" fill="rgba(16, 185, 129, 0.4)" className="animate-ping" />
              </g>
            )}
          </svg>
        );

      case "hill-starts":
        return (
          <svg className="w-full h-full bg-slate-800 rounded-xl" viewBox={`0 0 ${svgWidth} ${svgHeight}`} xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="#1e293b" />
            
            {/* Big green background representing a steep hill */}
            <path d="M0,180 Q200,160 400,80 L400,220 L0,220 Z" fill="#334155" />
            <path d="M0,180 Q200,160 400,80" fill="none" stroke="#f1f5f9" strokeWidth="5" />
            
            {/* Target crest direction indicator */}
            <path d="M320,50 L350,35" fill="none" stroke="#10b981" strokeWidth="2" />
            <polygon points="350,-4 358,0 350,4" fill="#10b981" transform="translate(350,35) rotate(-25)" />
            <text x="310" y="30" fill="#94a3b8" fontSize="9">CLIMB UP</text>

            {/* Rear Danger Car (stopped closely to simulate risk) */}
            <g transform="translate(90, 160) rotate(-12)">
              <rect x="-30" y="-15" width="60" height="30" rx="4" fill="#94a3b8" />
              <rect x="10" y="-8" width="10" height="16" rx="2" fill="#334155" />
            </g>

            {/* User car climbing up with brake vectors */}
            {stepNum === 1 && (
              <g transform="translate(190, 137) rotate(-14)">
                <rect x="-32" y="-16" width="64" height="32" rx="5" fill="#10b981" />
                <rect x="12" y="-10" width="10" height="20" rx="2" fill="#064e3b" />
                <text x="0" y="3" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle">LOCKED</text>
                {/* Handbrake locking symbol overlay */}
                <circle cx="-15" cy="0" r="7" fill="none" stroke="#ef4444" strokeWidth="1.5" />
                <text x="-15" y="3" fill="#ef4444" fontSize="8" fontWeight="bold" textAnchor="middle">P</text>
                <text x="0" y="-22" fill="#ef4444" fontSize="10">Rollback hazard checked</text>
              </g>
            )}

            {stepNum === 2 && (
              <g transform="translate(190, 137) rotate(-14)">
                <rect x="-32" y="-16" width="64" height="32" rx="5" fill="#10b981" />
                <rect x="12" y="-10" width="10" height="20" rx="2" fill="#064e3b" />
                <text x="0" y="3" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle">BITE PT</text>
                {/* Engagement wave arcs */}
                <path d="M40,-5 Q48,0 40,5" fill="none" stroke="#fbbf24" strokeWidth="2" className="animate-ping" />
              </g>
            )}

            {stepNum === 3 && (
              <g transform="translate(220, 128) rotate(-15)">
                <rect x="-32" y="-16" width="64" height="32" rx="5" fill="#10b981" />
                <rect x="12" y="-10" width="10" height="20" rx="2" fill="#064e3b" />
                <text x="0" y="3" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle">RELEASE</text>
                <line x1="-35" y1="0" x2="-55" y2="0" stroke="#f472b6" strokeWidth="2" />
              </g>
            )}

            {stepNum === 4 && (
              <g transform="translate(280, 110) rotate(-16)">
                <rect x="-32" y="-16" width="64" height="32" rx="5" fill="#10b981" />
                <rect x="12" y="-10" width="10" height="20" rx="2" fill="#064e3b" />
                <text x="0" y="3" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle">CLIMBING</text>
                <circle cx="0" cy="0" r="14" fill="rgba(16, 185, 129, 0.3)" className="animate-ping" />
              </g>
            )}
          </svg>
        );

      case "roundabout-rules":
        return (
          <svg className="w-full h-full bg-slate-800 rounded-xl" viewBox={`0 0 ${svgWidth} ${svgHeight}`} xmlns="http://www.w3.org/2000/svg">
            <rect width="100%" height="100%" fill="#1e293b" />
            
            {/* Center Island Cylinder representing Roundabout center */}
            <circle cx="200" cy="110" r="45" fill="#475569" stroke="#1e293b" strokeWidth="4" />
            <circle cx="200" cy="110" r="40" fill="#22c55e" opacity="0.8" /> {/* Green hub */}
            <text x="200" y="114" fill="#14532d" fontSize="10" fontWeight="bold" textAnchor="middle">ISLAND</text>

            {/* Circular Ring lanes */}
            <circle cx="200" cy="110" r="80" fill="none" stroke="#94a3b8" strokeWidth="16" />
            <circle cx="200" cy="110" r="80" fill="none" stroke="#fff" strokeWidth="1" strokeDasharray="3,3" />

            {/* Intersecting Roads Entry/Exits */}
            {/* South Entry */}
            <rect x="184" y="150" width="32" height="70" fill="#475569" />
            <line x1="200" y1="150" x2="200" y2="220" stroke="#fff" strokeWidth="1.5" strokeDasharray="4,4" />
            {/* North Exit */}
            <rect x="184" y="0" width="32" height="60" fill="#475569" />
            {/* East Exit */}
            <rect x="250" y="94" width="150" height="32" fill="#475569" />

            {/* A Yield triangle marker line at South entry point */}
            <line x1="184" y1="165" x2="216" y2="165" stroke="#fbbf24" strokeWidth="3" />

            {/* Left incoming circulating threat (Red car already inside) */}
            <g transform="translate(133, 85) rotate(40)">
              <rect x="-26" y="-13" width="52" height="26" rx="4" fill="#ef4444" />
              <text x="0" y="3" fill="#fff" fontSize="8" textAnchor="middle">INSIDER</text>
            </g>

            {/* User car depending on roundabout tutorial stages */}
            {stepNum === 1 && (
              <g transform="translate(200, 195)">
                <rect x="-26" y="-13" width="52" height="26" rx="4" fill="#10b981" transform="rotate(-90)" />
                <text x="0" y="4" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle">YIELD</text>
                <text x="0" y="-20" fill="#fbbf24" fontSize="9" className="font-semibold animate-pulse">Wait for Red Car</text>
              </g>
            )}

            {stepNum === 2 && (
              <g transform="translate(200, 175)">
                <rect x="-26" y="-13" width="52" height="26" rx="4" fill="#10b981" transform="rotate(-90)" />
                <text x="0" y="4" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle">ENTERING</text>
                <path d="M200,195 Q200,170 170,165" fill="none" stroke="#22d3ee" strokeWidth="2.5" />
              </g>
            )}

            {stepNum === 3 && (
              <g transform="translate(142, 125) rotate(-35)">
                <rect x="-26" y="-13" width="52" height="26" rx="4" fill="#10b981" />
                <text x="0" y="3" fill="#fff" fontSize="8" fontWeight="bold" textAnchor="middle">CIRCLING</text>
                <path d="M142,125 Q170,80 200,70" fill="none" stroke="#22d3ee" strokeWidth="2" strokeDasharray="3,1" />
              </g>
            )}

            {stepNum === 4 && (
              <g transform="translate(235, 110) rotate(180)">
                <rect x="-26" y="-13" width="52" height="26" rx="4" fill="#10b981" transform="rotate(180)" />
                <text x="0" y="3" fill="#fff" fontSize="7" fontWeight="bold" textAnchor="middle">SIGNAL EXIT</text>
                {/* Blink indicator */}
                <circle cx="-20" cy="-11" r="3.5" fill="#fbbf24" className="animate-ping" />
                <path d="M235,110 L280,110" fill="none" stroke="#10b981" strokeWidth="2" />
              </g>
            )}
          </svg>
        );

      default:
        return (
          <div className="w-full h-full bg-slate-900 rounded-xl flex items-center justify-center text-xs text-slate-500 font-mono">
            Interactive Classroom Diagram Overlay
          </div>
        );
    }
  };

  return (
    <div id="skills-catalog" className="space-y-8">
      
      {/* 2-Column Desktop Setup: Left sidebar for skills list, Right master area for active interactive lesson */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left column: Skills Master Index Menu (width = 4/12) */}
        <div className="lg:col-span-4 space-y-4">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              DRIVING REPERTOIRE
            </h3>
            <p className="text-xs text-slate-400">Select which car skill you want to review step-by-step</p>
          </div>

          <div className="space-y-3">
            {DRIVING_SKILLS_DATA.map((skill) => {
              const isSelected = skill.id === selectedSkillId;
              const hasMastered = progress.completedSkills.includes(skill.id);
              return (
                <button
                  key={skill.id}
                  id={`skill-tab-${skill.id}`}
                  type="button"
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${
                    isSelected
                      ? "bg-slate-900 text-white border-slate-900 shadow-md"
                      : "bg-white text-slate-700 border-slate-100 hover:border-slate-350 hover:bg-slate-50/50"
                  }`}
                  onClick={() => handleSelectSkillId(skill.id)}
                >
                  <div className="flex justify-between items-start gap-2">
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-xs font-sans tracking-tight">
                          {skill.title}
                        </span>
                        {hasMastered && (
                          <span className="text-emerald-500" title="Mastered">✓</span>
                        )}
                      </div>
                      <p className={`text-xs p line-clamp-2 leading-relaxed ${isSelected ? "text-slate-300" : "text-slate-500"}`}>
                        {skill.shortDesc}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-dashed mt-3 pt-2.5 flex items-center justify-between text-[10px] uppercase tracking-wider">
                    <span className={`font-semibold ${isSelected ? "text-slate-400" : "text-slate-500"}`}>
                      Diff: {skill.difficulty}
                    </span>
                    <span className={`inline-flex items-center gap-1 ${isSelected ? "text-slate-300" : "text-slate-400"}`}>
                      <Clock className="w-3 h-3" /> {skill.estimatedTime}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: Dynamic Step Classroom (width = 8/12) */}
        <div className="lg:col-span-8 bg-white border border-slate-150 rounded-2xl p-6 shadow-md space-y-6">
          
          {/* Header Summary info */}
          <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-slate-100 pb-5 gap-4">
            <div className="space-y-1">
              <span className="text-[10px] bg-indigo-50 text-indigo-600 font-bold px-2 py-0.5 rounded-full uppercase tracking-widest">
                Category: {activeSkill.category}
              </span>
              <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
                {activeSkill.title} Classroom
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <button
                id="btn-complete-skill"
                type="button"
                className={`py-2 px-4 rounded-lg text-xs font-semibold transition inline-flex items-center gap-1.5 border ${
                  isCompleted
                    ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                    : "bg-slate-900 text-white border-slate-900 hover:bg-slate-800"
                }`}
                onClick={handleToggleCompleted}
              >
                <CheckCircle2 className={`w-4 h-4 ${isCompleted ? "fill-emerald-200 text-emerald-700" : ""}`} />
                {isCompleted ? "Marked as Mastered!" : "Mark skill as Mastered"}
              </button>
            </div>
          </div>

          <p className="text-xs text-slate-550 text-slate-600 leading-relaxed font-sans mt-2">
            {activeSkill.longDesc}
          </p>

          {/* Interactive Classroom Visualizer Window */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <span className="font-mono">SIMULATION VISUALIZER</span>
              <span className="text-indigo-600 uppercase tracking-widest text-[10px]">
                Step {activeStepIdx + 1} of {activeSkill.steps.length}
              </span>
            </div>
            
            {/* The SVG Diagram area */}
            <div className="w-full h-56 md:h-64 rounded-xl border border-slate-100 overflow-hidden relative shadow-inner">
              {renderInteractiveDiagram(activeSkill.id, activeStep.stepNum)}
            </div>
          </div>

          {/* Step Instruction Deck */}
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-xs text-slate-800 uppercase tracking-wider">
                Step {activeStep.stepNum}: {activeStep.title}
              </h4>
              <div className="flex gap-4 text-[10px] font-mono font-semibold">
                {activeStep.gear && (
                  <span className="bg-slate-200/80 text-slate-700 px-2 py-0.5 rounded">
                    Gear selector: {activeStep.gear}
                  </span>
                )}
                {activeStep.steeringAngle !== undefined && (
                  <span className="bg-slate-200/80 text-slate-700 px-2 py-0.5 rounded">
                    Wheel: {activeStep.steeringAngle === 0 ? "Straight" : activeStep.steeringAngle > 0 ? "Turn Right" : "Turn Left"}
                  </span>
                )}
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {activeStep.text}
            </p>

            {/* Step Controls bar */}
            <div className="flex items-center justify-between pt-3 border-t border-slate-200/60">
              <button
                id="btn-prev-step"
                type="button"
                className={`py-1.5 px-3 rounded-lg text-xs font-semibold border flex items-center gap-1 transition ${
                  activeStepIdx === 0
                    ? "text-slate-300 border-slate-100 cursor-not-allowed"
                    : "text-slate-600 border-slate-200 hover:bg-slate-100"
                }`}
                onClick={prevStep}
                disabled={activeStepIdx === 0}
              >
                <ChevronLeft className="w-4 h-4" /> Previous Step
              </button>

              <div className="flex gap-1.5">
                {activeSkill.steps.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`w-2 h-2 rounded-full transition ${
                      idx === activeStepIdx ? "bg-indigo-600 scale-125" : "bg-slate-300"
                    }`}
                    onClick={() => setActiveStepIdx(idx)}
                  />
                ))}
              </div>

              {activeStepIdx < activeSkill.steps.length - 1 ? (
                <button
                  id="btn-next-step"
                  type="button"
                  className="py-1.5 px-3 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-500 transition flex items-center gap-1"
                  onClick={nextStep}
                >
                  Next Step <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  id="btn-conclude-lesson"
                  type="button"
                  className={`py-1.5 px-3 rounded-lg text-xs font-semibold transition flex items-center gap-1 border ${
                    isCompleted
                      ? "text-emerald-700 border-emerald-200 bg-emerald-50"
                      : "bg-emerald-600 text-white hover:bg-emerald-500 border-emerald-600"
                  }`}
                  onClick={handleToggleCompleted}
                >
                  {isCompleted ? "✔ Completed Entire Skill" : "✔ Finish & Master Skill"}
                </button>
              )}
            </div>
          </div>

          {/* Golden Rules Checklist */}
          <div className="space-y-3.5 pt-2">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
              <ShieldAlert className="w-4.5 h-4.5 text-amber-500" />
              Critical Instructor Safety Warnings
            </h3>
            <div className="bg-amber-50/40 border border-amber-200/30 rounded-xl p-4 space-y-2 text-xs text-amber-900">
              {activeSkill.criticalRules.map((rule, idx) => (
                <p key={idx} className="leading-relaxed flex gap-2">
                  <span className="font-bold shrink-0">•</span>
                  <span>{rule}</span>
                </p>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
