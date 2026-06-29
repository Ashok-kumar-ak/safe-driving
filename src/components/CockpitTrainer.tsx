/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { UserProgress } from "../types";
import { Eye, HelpCircle, AlertTriangle, Disc, ArrowUpCircle } from "lucide-react";

interface CockpitTrainerProps {
  progress: UserProgress;
}

export default function CockpitTrainer({ progress }: CockpitTrainerProps) {
  const isManual = progress.transmission === "Manual";
  
  // Interactive Panel states
  const [activeGear, setActiveGear] = useState(isManual ? "N" : "P");
  const [steeringAngle, setSteeringAngle] = useState(0); // in degrees
  const [pedalPressed, setPedalPressed] = useState<"none" | "gas" | "brake" | "clutch">("none");
  const [hornActive, setHornActive] = useState(false);
  const [mirrorCheck, setMirrorCheck] = useState<"none" | "rear" | "left" | "right">("none");
  const [shoulderLook, setShoulderLook] = useState(false);
  const [currentHelpMsg, setCurrentHelpMsg] = useState<string>(
    "Explore the cockpit! Click on any controller to understand its primary operating rules as a beginner."
  );

  // Help messages catalog
  const helpData: Record<string, string> = {
    steering: "Safe posture: Place hands at 9 and 3 o'clock. Do not lock your elbows. This allows modern steering wheels to protect your face should safety airbags deploy.",
    gear_P: "P (Park): Locks the transmission. Use only when completely stopped with the handbrake pulled.",
    gear_R: "R (Reverse): Prepares the transmission for backing up. Fasten your foot on the brake fully before shifting. Always turn your torso to look backwards physical bumpers.",
    gear_N: "N (Neutral): Disconnects transmission power from wheels. Use when waiting at long traffic stops or towing the vehicle.",
    gear_D: "D (Drive): Moves the car forward. Automatically handles gear-shifting according to acceleration level.",
    // manual gears
    gear_1: "1st Gear: Provides the most power at the lowest speeds. Use for moving away from a complete standstill, hill starts, and slow traffic crawling.",
    gear_2: "2nd Gear: Up-shift around 10-15 MPH. Use for moderate neighborhood speeds or cornering turns safely.",
    gear_3: "3rd Gear: Up-shift around 20-30 MPH. Ideal for standard city avenue speeds.",
    gear_4: "4th Gear: Up-shift around 35-45 MPH. Used for steady cruising in suburban environments.",
    gear_5: "5th Gear+: Up-shift at speeds exceeding 50 MPH for efficient highway speed preservation.",
    // pedals
    pedal_gas: "Gas (Accelerator): Feed power smoothly! For beginners, practice squeezing (never stomping) the pedal like an eggshell to avoid lunging forwards.",
    pedal_brake: "Brake: Responsible for deceleration. Practice progressive braking: apply smooth pressure initially, ease slightly, and bring to a soft final halt. Always use your right foot ONLY.",
    pedal_clutch: "Clutch (Manual only): Required to disconnect the engine from gears. Lock the pedal fully down to shift gears, and smoothly search for the 'bite point' while launching uphill.",
    // mirrors
    mirror_left: "Left Wing Mirror: Set this so you can just barely see the edge of your own car bumper on the right margin. Useful for examining left overtaking lanes.",
    mirror_right: "Right Wing Mirror: Displays elements on your passenger side. Crucial for parallel parking alignment and checking bicycle lanes.",
    mirror_rear: "Rear-View Mirror: Frame the back window fully. Always check this before slowing down or braking to know if anyone is tailgating you."
  };

  const handleControlClick = (key: string, customMsg?: string) => {
    if (customMsg) {
      setCurrentHelpMsg(customMsg);
    } else if (helpData[key]) {
      setCurrentHelpMsg(helpData[key]);
    }
  };

  return (
    <div id="cockpit-trainer" className="space-y-8">
      {/* Visual Workspace Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Dynamic HUD Simulator Canvas */}
        <div className="lg:col-span-8 bg-slate-900 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden border border-slate-800">
          <div className="absolute top-4 left-4 bg-slate-950/70 border border-slate-800 px-3 py-1.5 rounded-lg text-xs font-mono text-emerald-400 flex items-center gap-1.5 z-10">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            VIRTUAL COCKPIT: {progress.transmission}
          </div>

          {/* Interactive Windshield & Mirrors Area */}
          <div className="relative h-64 md:h-80 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800 rounded-xl overflow-hidden mb-6 border border-slate-950">
            
            {/* Windshield view: Grid lines representing the road ahead */}
            <div className="absolute inset-0 flex justify-center items-end overflow-hidden">
              <svg className="w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
                <line x1="50%" y1="40%" x2="0%" y2="100%" stroke="white" strokeWidth="2" />
                <line x1="50%" y1="40%" x2="100%" y2="100%" stroke="white" strokeWidth="2" />
                <line x1="50%" y1="40%" x2="50%" y2="100%" stroke="white" strokeWidth="1" strokeDasharray="6,6" />
                
                {/* Horizontal distance rings */}
                <ellipse cx="50%" cy="100%" rx="40%" ry="15%" fill="none" stroke="white" strokeWidth="1" />
                <ellipse cx="50%" cy="100%" rx="80%" ry="30%" fill="none" stroke="white" strokeWidth="1" />
              </svg>
              
              {/* Overlay graphics depending on simulator interactions */}
              <div className="absolute top-[45%] text-center px-4 w-full">
                {pedalPressed === "gas" ? (
                  <div className="inline-flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800/50 animate-bounce">
                    <ArrowUpCircle className="w-4 h-4" /> Accelerating... Smooth RPM climb
                  </div>
                ) : pedalPressed === "brake" ? (
                  <div className="inline-flex items-center gap-1.5 text-xs text-red-400 bg-red-950/80 px-3 py-1 rounded-full border border-red-800/50">
                    <AlertTriangle className="w-4 h-4 animate-pulse" /> Braking applied: Vehicle slow-rolling
                  </div>
                ) : (
                  <p className="text-[11px] text-slate-500 font-mono">Simulating standard flat street idling</p>
                )}
              </div>
            </div>

            {/* Rear-View Mirror Element */}
            <div 
              className={`absolute top-4 left-1/2 transform -translate-x-1/2 w-48 h-10 bg-slate-800 border-2 rounded-md shadow-md overflow-hidden text-center cursor-pointer transition-all duration-300 ${
                mirrorCheck === "rear" ? "ring-2 ring-emerald-400 scale-105" : "border-slate-600"
              }`}
              onClick={() => {
                setMirrorCheck("rear");
                handleControlClick("mirror_rear");
              }}
            >
              <div className="w-full h-full bg-slate-950 flex items-center justify-center relative">
                <div className="text-[10px] text-slate-400 font-mono">
                  [ REAR MIRROR VIEW ]
                </div>
                {/* Safe behind car image representation */}
                <div className="absolute bottom-1 w-12 h-6 bg-slate-800 rounded flex items-center justify-center text-[8px] text-slate-500 border border-slate-700">
                  Tail Car
                </div>
              </div>
            </div>

            {/* Left and Right Wing Mirrors (Simulated in the interface margins) */}
            <div 
              className={`absolute bottom-8 left-4 w-24 h-14 bg-slate-800 border-2 rounded-r-lg shadow overflow-hidden cursor-pointer transition duration-300 ${
                mirrorCheck === "left" ? "ring-2 ring-emerald-400 border-emerald-400" : "border-slate-600"
              }`}
              onClick={() => {
                setMirrorCheck("left");
                handleControlClick("mirror_left");
              }}
            >
              <div className="w-full h-full bg-slate-900 relative p-1">
                <span className="text-[8px] text-slate-500 font-mono block">LEFT MIRROR</span>
                <div className="absolute bottom-1.5 left-1 w-5 h-7 bg-slate-400/10 border-l border-slate-500" title="Your car tail bumper" />
                {/* Visual depiction of a blind-spot car */}
                {!shoulderLook ? (
                  <div className="absolute top-2 right-2 text-[8px] text-yellow-500 bg-yellow-950 px-1 rounded animate-pulse">
                    ⚠️ BLIND SPOT!
                  </div>
                ) : (
                  <div className="text-[8px] text-slate-500 text-center mt-1">Empty lane</div>
                )}
              </div>
            </div>

            <div 
              className={`absolute bottom-8 right-4 w-24 h-14 bg-slate-800 border-2 rounded-l-lg shadow overflow-hidden cursor-pointer transition duration-300 ${
                mirrorCheck === "right" ? "ring-2 ring-emerald-400 border-emerald-400" : "border-slate-600"
              }`}
              onClick={() => {
                setMirrorCheck("right");
                handleControlClick("mirror_right");
              }}
            >
              <div className="w-full h-full bg-slate-900 relative p-1 text-right">
                <span className="text-[8px] text-slate-500 font-mono block">RIGHT MIRROR</span>
                <div className="absolute bottom-1.5 right-1 w-5 h-7 bg-slate-400/10 border-r border-slate-500" />
                <div className="absolute top-2 left-2 w-7 h-4 bg-slate-700 rounded text-[6px] text-slate-300 text-center border overflow-hidden">
                  Parked Car
                </div>
              </div>
            </div>

            {/* Simulated Blind Spot Alert & Shoulder Look button */}
            <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 flex items-center gap-2">
              <button
                id="btn-shoulder-look"
                type="button"
                className={`text-xs px-3 py-1.5 rounded-full font-semibold transition flex items-center gap-1 shadow ${
                  shoulderLook 
                    ? "bg-amber-500 text-slate-950 hover:bg-amber-400" 
                    : "bg-slate-800 text-slate-200 hover:bg-slate-750"
                }`}
                onClick={() => {
                  setShoulderLook(!shoulderLook);
                  handleControlClick("shoulder", 
                    shoulderLook 
                      ? "You returned your eyes back to the road." 
                      : "Awesome! By looking over your left shoulder (a head-check), you see a yellow hatchback hiding right in your blind spot that was completely invisible in your mirrors! Never change lanes without testing this space."
                  );
                }}
              >
                <Eye className="w-3.5 h-3.5" />
                {shoulderLook ? "Return View Forward" : "Perform Shoulder Head-Check"}
              </button>
            </div>

            {/* Visual indicator of the shoulder-look state */}
            {shoulderLook && (
              <div className="absolute inset-0 bg-amber-950/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center text-center p-4">
                <AlertTriangle className="w-8 h-8 text-amber-500 mb-2 animate-bounce" />
                <h4 className="font-bold text-sm text-white">Left Shoulder View (Rear Side-Window)</h4>
                <p className="text-xs text-amber-200 max-w-sm">
                  ⚠️ <strong>ALERT:</strong> A hatchback is driving parallel next to your rear cabin door! Changing paths now would cause an immediate side-swipe crash.
                </p>
                <span className="text-[10px] text-slate-400 mt-2">(This explains why shoulder checks are mandatory)</span>
              </div>
            )}
          </div>

          {/* Interactive Car Dashboard Controls Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            
            {/* Steering Wheel Canvas Component */}
            <div className="bg-slate-950 rounded-xl p-4 flex flex-col items-center select-none relative">
              <span className="text-[10px] font-mono text-slate-500 mb-2">STEERING CONTROL STUDY</span>
              
              {/* Actual Visual steering wheel that rotates via slider */}
              <div 
                className="w-40 h-40 rounded-full border-[10px] border-slate-800 flex items-center justify-center relative cursor-move transition-transform duration-200 shadow-inner"
                style={{ transform: `rotate(${steeringAngle}deg)` }}
                onClick={() => handleControlClick("steering")}
              >
                {/* Horizontal wheel support */}
                <div className="absolute w-full h-4 bg-slate-800" />
                {/* Vertical wheel support */}
                <div className="absolute h-full w-4 bg-slate-800 bottom-0" style={{ height: "50%" }} />
                {/* Steering logo center cap */}
                <div 
                  className={`w-12 h-12 rounded-full bg-slate-900 border-2 border-slate-700 flex items-center justify-center cursor-pointer relative z-10 ${
                    hornActive ? "scale-95 bg-slate-800" : ""
                  }`}
                  onMouseDown={() => {
                    setHornActive(true);
                    handleControlClick("steering", "BEEP! The car horn is situated at the wheel's center. Use only to warm drivers of immediate danger, never for aggressive signaling.");
                  }}
                  onMouseUp={() => setHornActive(false)}
                  onMouseLeave={() => setHornActive(false)}
                  onTouchStart={() => {
                    setHornActive(true);
                    handleControlClick("steering", "BEEP! The car horn is situated at the wheel's center. Use only to warm drivers of immediate danger, never for aggressive signaling.");
                  }}
                  onTouchEnd={() => setHornActive(false)}
                >
                  <span className="text-[10px] font-bold text-slate-500 select-none">HORN</span>
                </div>

                {/* Left hand indicators at 9 o'clock */}
                <div className="absolute left-1.5 w-3.5 h-7 bg-emerald-500 rounded flex items-center justify-center text-[7px] text-slate-950 font-bold select-none rotate-[-90deg]">
                  9H
                </div>
                {/* Right hand indicators at 3 o'clock */}
                <div className="absolute right-1.5 w-3.5 h-7 bg-emerald-500 rounded flex items-center justify-center text-[7px] text-slate-950 font-bold select-none rotate-[90deg]">
                  3H
                </div>
              </div>

              {/* Angle control slider */}
              <div className="w-full space-y-1.5 mt-4">
                <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                  <span>← Full Left</span>
                  <span className="text-emerald-400 font-bold">Angle: {steeringAngle}°</span>
                  <span>Full Right →</span>
                </div>
                <input
                  id="slider-steering"
                  type="range"
                  min="-90"
                  max="90"
                  step="5"
                  className="w-full accent-emerald-500 bg-slate-800 cursor-pointer h-1 rounded"
                  value={steeringAngle}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setSteeringAngle(val);
                    if (val < -30) {
                      handleControlClick("steering", `Steering Left (${val}°). Cutting left swings the front frame clockwise when backing in reverse.`);
                    } else if (val > 30) {
                      handleControlClick("steering", `Steering Right (${val}°). Turning right turns the wheels toward the curb, helpful when stopping downhill.`);
                    }
                  }}
                />
              </div>
            </div>

            {/* Shifter and Pedals Study Column */}
            <div className="space-y-4">
              {/* Interactive Pedals Floor */}
              <div className="bg-slate-950 rounded-xl p-4 space-y-3">
                <span className="text-[10px] font-mono text-slate-500 block text-center">FOOT PEDALS EXERCISE</span>
                
                <div className="flex justify-center items-end gap-5 h-24">
                  
                  {/* Manual Clutch Pedal */}
                  {isManual && (
                    <div className="flex flex-col items-center">
                      <button
                        id="pedal-clutch-btn"
                        type="button"
                        className={`w-10 bg-slate-800 border-2 rounded shadow-md transition-all ${
                          pedalPressed === "clutch" ? "h-14 bg-emerald-600 border-emerald-400" : "h-20 border-slate-600 hover:border-slate-400"
                        }`}
                        onMouseDown={() => {
                          setPedalPressed("clutch");
                          handleControlClick("pedal_clutch");
                        }}
                        onMouseUp={() => setPedalPressed("none")}
                        onMouseLeave={() => setPedalPressed("none")}
                        onTouchStart={() => {
                          setPedalPressed("clutch");
                          handleControlClick("pedal_clutch");
                        }}
                        onTouchEnd={() => setPedalPressed("none")}
                      >
                        <span className="text-[8px] rotate-[-90deg] block font-mono">CLUTCH</span>
                      </button>
                      <span className="text-[10px] text-slate-400 mt-1 font-mono">Left Foot</span>
                    </div>
                  )}

                  {/* Progressive Brake Pedal */}
                  <div className="flex flex-col items-center">
                    <button
                      id="pedal-brake-btn"
                      type="button"
                      className={`w-14 bg-slate-800 border-2 rounded shadow-md transition-all ${
                        pedalPressed === "brake" ? "h-14 bg-red-600 border-red-400" : "h-20 border-slate-600 hover:border-slate-400"
                      }`}
                      onMouseDown={() => {
                        setPedalPressed("brake");
                        handleControlClick("pedal_brake");
                      }}
                      onMouseUp={() => setPedalPressed("none")}
                      onMouseLeave={() => setPedalPressed("none")}
                      onTouchStart={() => {
                        setPedalPressed("brake");
                        handleControlClick("pedal_brake");
                      }}
                      onTouchEnd={() => setPedalPressed("none")}
                    >
                      <span className="text-[9px] block font-bold font-mono">BRAKE</span>
                    </button>
                    <span className="text-[10px] text-slate-400 mt-1 font-mono">{isManual ? "Right Foot" : "Right Foot Only"}</span>
                  </div>

                  {/* Organ-style Accelerator (Gas) */}
                  <div className="flex flex-col items-center">
                    <button
                      id="pedal-gas-btn"
                      type="button"
                      className={`w-8 bg-slate-800 border-2 rounded shadow-md transition-all ${
                        pedalPressed === "gas" ? "h-14 bg-emerald-600 border-emerald-400" : "h-20 border-slate-600 hover:border-slate-400"
                      }`}
                      onMouseDown={() => {
                        setPedalPressed("gas");
                        handleControlClick("pedal_gas");
                      }}
                      onMouseUp={() => setPedalPressed("none")}
                      onMouseLeave={() => setPedalPressed("none")}
                      onTouchStart={() => {
                        setPedalPressed("gas");
                        handleControlClick("pedal_gas");
                      }}
                      onTouchEnd={() => setPedalPressed("none")}
                    >
                      <span className="text-[8px] rotate-[-90deg] block font-mono">GAS</span>
                    </button>
                    <span className="text-[10px] text-slate-400 mt-1 font-mono">{isManual ? "Right Foot" : "Right Foot Only"}</span>
                  </div>
                </div>
              </div>

              {/* Shifter study depending on current preference */}
              <div className="bg-slate-950 rounded-xl p-4">
                <span className="text-[10px] font-mono text-slate-500 block text-center mb-2">GEAR LEVER SELECTOR</span>
                
                {isManual ? (
                  /* Manual Shifter 5-speed representation */
                  <div className="space-y-3">
                    <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
                      {["1", "3", "5"].map(g => (
                        <button
                          key={g}
                          type="button"
                          className={`p-2 rounded border transition ${
                            activeGear === g ? "bg-emerald-500 text-slate-950 font-bold border-emerald-400" : "bg-slate-900 border-slate-800 hover:border-slate-600"
                          }`}
                          onClick={() => {
                            setActiveGear(g);
                            handleControlClick(`gear_${g}`);
                          }}
                        >
                          {g}
                        </button>
                      ))}
                      {["2", "4", "R"].map(g => (
                        <button
                          key={g}
                          type="button"
                          className={`p-2 rounded border transition ${
                            activeGear === g ? "bg-emerald-500 text-slate-950 font-bold border-emerald-400" : "bg-slate-900 border-slate-800 hover:border-slate-600"
                          }`}
                          onClick={() => {
                            setActiveGear(g);
                            handleControlClick(`gear_${g}`);
                          }}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                    <div className="text-center">
                      <button
                        type="button"
                        className={`w-full py-1 rounded border text-[10px] font-mono transition ${
                          activeGear === "N" ? "bg-emerald-500 text-slate-950 font-bold border-emerald-400" : "bg-slate-900 border-slate-800 hover:border-slate-600"
                        }`}
                        onClick={() => {
                          setActiveGear("N");
                          handleControlClick("gear_N");
                        }}
                      >
                        NEUTRAL (N)
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Automatic Shifter block */
                  <div className="flex justify-around items-center bg-slate-900 p-2 rounded-lg text-xs font-mono">
                    {["P", "R", "N", "D"].map(gear => (
                      <button
                        key={gear}
                        type="button"
                        className={`w-8 h-8 rounded-full flex items-center justify-center border font-bold transition-all duration-200 ${
                          activeGear === gear 
                            ? "bg-emerald-500 text-slate-950 border-emerald-400 scale-110 shadow-lg shadow-emerald-500/20" 
                            : "bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-600"
                        }`}
                        onClick={() => {
                          setActiveGear(gear);
                          handleControlClick(`gear_${gear}`);
                        }}
                      >
                        {gear}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Right Side: Visual Lesson Coach Explanation */}
        <div className="lg:col-span-4 bg-white border border-slate-150 rounded-2xl p-6 shadow-md space-y-6">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
              <HelpCircle className="w-5 h-5 text-emerald-500" />
              Interactive Coach Notes
            </h3>
            <p className="text-xs text-slate-400">Click elements on the left to activate educational feedback</p>
          </div>

          <div className="bg-slate-50 border border-slate-100 rounded-xl p-5 min-h-[160px] flex flex-col justify-between">
            <span className="text-xs text-slate-700 leading-relaxed font-sans font-medium italic">
              "{currentHelpMsg}"
            </span>
            
            <div className="border-t border-slate-200 pt-3 mt-4 flex items-center gap-2 text-[10px] text-slate-400 uppercase tracking-widest font-mono">
              <Disc className={`w-3 h-3 ${pedalPressed !== "none" ? "text-emerald-500 animate-spin" : "text-slate-400"}`} />
              Active state: gear [{activeGear}] • pedal [{pedalPressed}]
            </div>
          </div>

          {/* Golden Rules list for Beginners */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest">
              Standard Car Driver Safe Foundations
            </h4>
            <div className="space-y-2.5 text-xs text-slate-600 leading-normal">
              <div className="flex gap-2">
                <span className="text-emerald-500 font-bold">1.</span>
                <p>
                  <strong>Unused foot placement:</strong> In automatic vehicles, your left foot rests on the flat safety brace dead-pedal frame. Never hover it over the brake!
                </p>
              </div>
              <div className="flex gap-2">
                <span className="text-emerald-500 font-bold">2.</span>
                <p>
                  <strong>Double-Hand Turning:</strong> Use "push-pull" technique for wide corners. Avoid inside-palm wraps or twisting arms as lookovers. This maintains physical grip traction should tires slide on gravel.
                </p>
              </div>
              <div className="flex gap-2">
                <span className="text-emerald-500 font-bold">3.</span>
                <p>
                  <strong>Parking Brake Mandate:</strong> Pull your handbrake completely up <em>before</em> putting the gear selector to P. This avoids resting the entire vehicle load on the internal metal gear transmission link.
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
