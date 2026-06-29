/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { UserProgress } from "../types";
import { Play, Flame, AlertTriangle, ShieldCheck, HelpCircle, RefreshCw, Zap } from "lucide-react";

interface ReactionStopTestProps {
  progress: UserProgress;
}

export default function ReactionStopTest({ progress }: ReactionStopTestProps) {
  // Game state
  const [gameState, setGameState] = useState<"idle" | "ready" | "cruising" | "alert" | "stopped">("idle");
  const [speed, setSpeed] = useState(60); // 60 MPH
  const [roadProgress, setRoadProgress] = useState(0);
  const [reactionTimeMs, setReactionTimeMs] = useState<number | null>(null);
  const [feedback, setFeedback] = useState("");

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef<number>(0);
  const animationRef = useRef<number | null>(null);

  // Animating road lines during cruising state
  useEffect(() => {
    if (gameState === "cruising") {
      const animateRoad = () => {
        setRoadProgress(prev => (prev + 4) % 100);
        animationRef.current = requestAnimationFrame(animateRoad);
      };
      animationRef.current = requestAnimationFrame(animateRoad);
    } else {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    }

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [gameState]);

  // Clean timeouts on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleStartSim = () => {
    setGameState("ready");
    setReactionTimeMs(null);
    setFeedback("");
  };

  const handleHoldGas = () => {
    if (gameState !== "ready" && gameState !== "stopped") return;
    
    setGameState("cruising");
    
    // Set a random time interval for the threat trigger (2.5 to 5.5 seconds)
    const holdDuration = 2500 + Math.random() * 3000;
    
    timerRef.current = setTimeout(() => {
      triggerThreat();
    }, holdDuration);
  };

  const triggerThreat = () => {
    setGameState("alert");
    startTimeRef.current = performance.now();
  };

  // User releases gas pedal prematurely
  const handleReleaseGasPremature = () => {
    if (gameState === "cruising") {
      if (timerRef.current) clearTimeout(timerRef.current);
      setGameState("ready");
      setFeedback("⚠️ Early departure: You released the gas pedal before any obstacle was detected. Keep holding the pedal until you perceive the hazards alert.");
    }
  };

  const handleStompBrake = () => {
    if (gameState !== "alert") {
      // Pressed brake when not alerted
      if (gameState === "cruising") {
        if (timerRef.current) clearTimeout(timerRef.current);
        setGameState("ready");
        setFeedback("⚠️ Accidental braking: You hit the brakes unnecessarily while roads were clear. Practice keeping steady gas line cruising.");
      }
      return;
    }

    const endTime = performance.now();
    const reactDiff = Math.round(endTime - startTimeRef.current);
    setReactionTimeMs(reactDiff);
    setGameState("stopped");

    // Assign coach feedback rating
    if (reactDiff < 250) {
      setFeedback("🏎️ Outstanding reaction reserves! Your response speed mimics Formula-1 reflexes. Highly alert.");
    } else if (reactDiff < 450) {
      setFeedback("🟢 Safe alert baseline: You completed the safety transfer efficiently within standard average driver benchmarks.");
    } else if (reactDiff < 750) {
      setFeedback("🟡 Marginal response speed: You are slightly slow. Avoid checking sound configurations or mirrors during heavy lane overlaps.");
    } else {
      setFeedback("🔴 Severe danger lag! This delays brake initiation too late. A real crash would occurred at these reaction scales.");
    }
  };

  // Stopping distance calculators based on US metric guidelines
  // Assuming a constant deceleration friction factor 'f' of 0.7 for dry roads.
  // Velocity in feet per second (FPS) = speed in MPH * 1.47
  const calculateDistances = (timeMs: number) => {
    const fps = speed * 1.467;
    const thinkingDist = Math.round((timeMs / 1000) * fps);
    
    // Standard dry asphalt braking physics formula: D = v^2 / (2 * g * f)
    // where g = 32.2 FPS^2 and f = 0.7
    // This reduces roughly to standard D = Speed^2 / 20.
    const brakingDist = Math.round(Math.pow(speed, 2) / 20);
    const totalDist = thinkingDist + brakingDist;

    return { thinkingDist, brakingDist, totalDist };
  };

  const dMetrics = reactionTimeMs ? calculateDistances(reactionTimeMs) : null;

  return (
    <div id="reaction-stop-test" className="space-y-8 max-w-4xl mx-auto">
      
      {/* Introduction Info Deck */}
      <div className="bg-slate-50 border border-slate-150 rounded-xl p-5 md:p-6 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="space-y-3 text-xs">
          <span className="inline-block bg-indigo-50 text-indigo-700 font-bold px-2 py-0.5 rounded text-[10px]">
            EDUCATIONAL PHYSICS
          </span>
          <h3 className="font-extrabold text-slate-900 text-sm md:text-base leading-tight">
            Stop Science: Thinking & Braking Physics
          </h3>
          <p className="text-slate-650 text-slate-650 text-slate-500 leading-relaxed">
            Stopping a car at high speeds is not instantaneous. Your overall stopping track is determined by the summation of two phases:
          </p>
          <div className="space-y-2">
            <p className="leading-tight">
              <strong>1. Thinking Distance:</strong> How far your car zooms forward in the split-second interval it takes your brain to see a threat, lift your foot off the gas, and hover it to stomp the brake!
            </p>
            <p className="leading-tight">
              <strong>2. Braking Distance:</strong> The real friction deceleration gap needed after the brake pad binds the wheels until tires scrub energy to 0. This scale quadruples when speeds double!
            </p>
          </div>
        </div>

        {/* Dynamic Parameter configuration */}
        <div className="bg-slate-900 text-white rounded-xl p-4 space-y-3.5 border border-slate-850">
          <div className="flex justify-between items-center">
            <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
              <Zap className="w-3.5 h-3.5 text-amber-500" /> Cruising Parameter Configuration
            </h4>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-350">Theoretical Speed Focus</span>
              <span className="text-amber-400 font-bold font-mono">{speed} MPH</span>
            </div>
            <input
              id="slider-game-speed"
              type="range"
              min="30"
              max="80"
              step="5"
              disabled={gameState === "cruising" || gameState === "alert"}
              className="w-full accent-amber-400 bg-slate-800 cursor-pointer h-1.5 rounded disabled:opacity-40"
              value={speed}
              onChange={(e) => setSpeed(parseInt(e.target.value))}
            />
          </div>
          <p className="text-[10px] text-slate-400 leading-tight">
            Adjusting the sliding dial increases stopping momentum to show the absolute physics load difference of standard speeds!
          </p>
        </div>
      </div>

      {/* Actual Simulation Area */}
      <div className="bg-white border border-slate-150 rounded-2xl p-6 md:p-8 shadow-md space-y-6">
        
        {/* Dynamic Road Window HUD */}
        <div className="relative h-48 md:h-56 bg-slate-950 border border-slate-900 rounded-xl overflow-hidden flex flex-col justify-between p-4">
          
          {/* Status badge */}
          <div className="flex justify-between items-start z-10">
            <div className="bg-slate-900/90 border border-slate-800 px-3 py-1 rounded text-[10px] font-mono text-slate-300">
              Cruising State: <span className="uppercase text-amber-400 font-bold">{gameState}</span>
            </div>
            
            <div className="text-right text-[10px] font-mono text-slate-300 bg-slate-900/90 border border-slate-800 px-3 py-1 rounded">
              Velocity: <span className="text-emerald-400 font-bold">{gameState === "cruising" || gameState === "alert" ? speed : 0} MPH</span>
            </div>
          </div>

          {/* Canvas animation depending on state */}
          {gameState === "idle" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
              <Play className="w-8 h-8 text-indigo-400 mb-2 animate-bounce cursor-pointer" onClick={handleStartSim} />
              <h4 className="text-white text-xs font-bold font-sans">Click "Start Simulation" below to begin</h4>
            </div>
          )}

          {gameState === "ready" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
              <span className="text-2xl font-black text-slate-600 animate-pulse">FOOT OFF PEDALS</span>
              <p className="text-[10px] text-slate-400 max-w-xs mt-1">Press down and hold your cursor on the GAS PEDAL below to roll out.</p>
            </div>
          )}

          {gameState === "cruising" && (
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden">
              {/* Converging perspective lane lines */}
              <svg className="w-full h-full opacity-40" xmlns="http://www.w3.org/2000/svg">
                <line x1="50%" y1="0%" x2="0%" y2="100%" stroke="yellow" strokeWidth="2" strokeDasharray="10,12" />
                <line x1="50%" y1="0%" x2="100%" y2="100%" stroke="yellow" strokeWidth="2" strokeDasharray="10,12" />
                
                {/* Dashed center paint moving down the line */}
                <line 
                  x1="50%" y1="0%" x2="50%" y2="100%" 
                  stroke="white" strokeWidth="3" 
                  strokeDasharray="15,15" 
                  strokeDashoffset={-roadProgress * 2} 
                />
              </svg>
              <div className="text-center z-10">
                <span className="text-xs bg-emerald-950/85 border border-emerald-500/20 text-emerald-400 font-bold px-3 py-1.5 rounded-full uppercase tracking-wider animate-pulse">
                  🚗 Driving steady... Keep Holding Accelerator
                </span>
                <p className="text-[10px] text-slate-400 mt-2">Wait for the RED ALERT obstacle to trigger suddenly!</p>
              </div>
            </div>
          )}

          {gameState === "alert" && (
            <div className="absolute inset-0 bg-red-600/95 flex flex-col items-center justify-center text-center p-4 z-20 animate-pulse">
              <AlertTriangle className="w-12 h-12 text-white mb-2 animate-bounce" />
              <h3 className="text-white text-base md:text-lg font-black tracking-tight uppercase">
                🚨 EMERGENCY HAZARD! OBSTACLE ON LANE!
              </h3>
              <p className="text-red-100 text-xs font-bold uppercase mt-1">
                RELEASE GAS & STOMP THE RED BRAKE PEDAL NOW!
              </p>
            </div>
          )}

          {gameState === "stopped" && reactionTimeMs && dMetrics && (
            /* Stopped metrics HUD statistics display */
            <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center text-center p-4 z-20">
              <span className="inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-500/20 uppercase tracking-widest">
                Safe Emergency Stopped Secured
              </span>
              <h4 className="text-white font-bold text-xs mt-2">
                Reaction Delay: <span className="text-amber-400 text-sm font-extrabold">{reactionTimeMs} ms</span>
              </h4>
              <p className="text-slate-400 text-[10px] max-w-md mt-1 italic">
                {feedback}
              </p>

              <div className="grid grid-cols-3 gap-2 mt-4 text-[10px] font-mono w-full max-w-md border-t border-slate-800 pt-3">
                <div className="text-slate-400">
                  <span className="block text-slate-500">Thinking Dist</span>
                  <span className="text-white font-bold text-xs">{dMetrics.thinkingDist} ft</span>
                </div>
                <div className="text-slate-400">
                  <span className="block text-slate-500">Braking physics</span>
                  <span className="text-white font-bold text-xs">{dMetrics.brakingDist} ft</span>
                </div>
                <div className="bg-slate-950 p-1.5 rounded text-slate-400 border border-slate-800">
                  <span className="block text-slate-500 font-semibold">TOTAL STOP</span>
                  <span className="text-emerald-400 font-extrabold text-xs">{dMetrics.totalDist} ft</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Warning helper text */}
        {feedback && gameState === "ready" && (
          <div className="bg-amber-50 border border-amber-100 text-amber-950 p-3.5 rounded-lg text-xs leading-relaxed font-medium">
            {feedback}
          </div>
        )}

        {/* The Action Controller Foot Pedals Interface */}
        <div className="border border-slate-100 bg-slate-50 rounded-xl p-5 md:p-6 flex flex-col items-center space-y-6">
          
          {gameState === "idle" ? (
            <div className="text-center">
              <button
                id="btn-trigger-game"
                type="button"
                className="bg-slate-900 text-white font-semibold text-xs py-3 px-8 rounded-xl hover:bg-slate-800 transition"
                onClick={handleStartSim}
              >
                Start Emergency Stopping assessment
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-8 md:gap-12 w-full max-w-sm">
              
              {/* Dynamic Gas pedal (Hold to run!) */}
              <div className="flex flex-col items-center space-y-2">
                <span className="text-[10px] font-mono text-slate-500 font-semibold uppercase">Holding Accelerator</span>
                <button
                  id="game-pedal-gas"
                  type="button"
                  className={`w-16 h-28 border-2 rounded shadow-md select-none touch-none cursor-pointer flex flex-col justify-between items-center py-4 transition-all duration-150 active:scale-95 ${
                    gameState === "cruising"
                      ? "bg-emerald-600 border-emerald-400 text-white shadow-emerald-500/10 h-24 mt-4"
                      : "bg-slate-700 border-slate-600 text-slate-350 hover:bg-slate-650"
                  }`}
                  onMouseDown={handleHoldGas}
                  onMouseUp={handleReleaseGasPremature}
                  onMouseLeave={handleReleaseGasPremature}
                  onTouchStart={() => {
                    handleHoldGas();
                  }}
                  onTouchEnd={() => {
                    handleReleaseGasPremature();
                  }}
                  disabled={gameState === "stopped" || gameState === "alert"}
                >
                  <span className="text-[9px] font-mono font-bold tracking-widest rotate-[-95deg] block uppercase">GAS</span>
                  <span className="text-[8px] font-mono block opacity-50">HOLD</span>
                </button>
                <p className="text-[10px] text-slate-400 text-center leading-tight">Touch &amp; lock your finger to accelerate</p>
              </div>

              {/* Dynamic Emergency Red Brake Pedal */}
              <div className="flex flex-col items-center space-y-2">
                <span className="text-[10px] font-mono text-slate-500 font-semibold uppercase">Panic Foot Stomper</span>
                <button
                  id="game-pedal-brake"
                  type="button"
                  className={`w-20 h-28 border-2 rounded shadow-md select-none touch-none cursor-pointer flex flex-col justify-between items-center py-4 transition-all duration-75 active:scale-90 ${
                    gameState === "alert"
                      ? "bg-red-500 border-red-300 text-white shadow-lg shadow-red-500/30 animate-pulse animate-bounce"
                      : "bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-750"
                  }`}
                  onClick={handleStompBrake}
                >
                  <span className="text-[10px] font-black tracking-wider block font-mono">BRAKE</span>
                  <span className="text-[8px] block opacity-40 font-mono">SLAM CLICK</span>
                </button>
                <p className="text-[10px] text-slate-400 text-center leading-tight">Click/Tap instantly when threat sparks</p>
              </div>

            </div>
          )}

          {/* Reset assessment controls */}
          {gameState === "stopped" && (
            <div>
              <button
                id="btn-re-verify"
                type="button"
                className="bg-indigo-600 text-white font-semibold text-xs py-2 px-6 rounded-lg hover:bg-indigo-500 flex items-center gap-1 shadow-md transition"
                onClick={handleStartSim}
              >
                <RefreshCw className="w-3.5 h-3.5" /> Practice Emergency Stopping Again
              </button>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
