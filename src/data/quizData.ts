/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { QuizQuestion } from "../types";

export const DRIVING_QUIZ_DATA: QuizQuestion[] = [
  {
    id: "q1",
    question: "When parallel parking on a flat street next to a curb, at what initial distance should you stop your car relative to the vehicle you intend to park behind?",
    options: [
      "About 5 to 6 feet away, and align your front bumper with their rear bumper.",
      "About 2 to 3 feet (an arm's length) away, with your rear bumper aligned with theirs.",
      "As close as 6 inches away to prevent traffic delays.",
      "Directly bumper-to-bumper behind them, touching slightly."
    ],
    correctAnswerIndex: 1,
    explanation: "Starting parallel parking requires stopping parallel with the vehicle already parked ahead of the empty space. You should leave about 2 to 3 feet of sliding room. Having your rear bumpers matched creates the correct pivot point.",
    category: "parking",
    diagramType: "parallel"
  },
  {
    id: "q2",
    question: "You are approaching a standard multi-lane roundabout and want to make a left turn (taking the 3rd exit). Which lane should you enter?",
    options: [
      "The right lane only, and turn on your left indicator throughout the whole maneuver.",
      "The left/inner lane, signaling left on approach, then signaling right after passing the 2nd exit.",
      "Any lane is fine, you can cut across lanes as long as you drive quickly.",
      "The shoulder lane, stopping completely at each exit to check for oncoming traffic."
    ],
    correctAnswerIndex: 1,
    explanation: "For left turns (taking the 3rd exit) in a multi-lane roundabout, you should approach and enter in the left/inner lane. Keep your left signal on during approach to indicate turning intent, then switch to a right signal directly after passing the 2nd exit to tell oncoming drivers you are exiting.",
    category: "right-of-way",
    diagramType: "intersection"
  },
  {
    id: "q3",
    question: "What is the primary danger associated with merging onto a high-speed highway or freeway at a significantly slower speed than the existing traffic traffic?",
    options: [
      "It makes your car's transmission overheat.",
      "It wastes fuel due to poor wind resistance.",
      "It forces high-speed drivers to brake suddenly or make emergency maneuvers, causing potential rear-end collisions.",
      "It is completely safe and actually recommended to merge slowly so you have more time to react."
    ],
    correctAnswerIndex: 2,
    explanation: "Merging slowly is highly dangerous. Highway traffic moves fast (e.g., 60-70 MPH). If you enter at 40 MPH, you force incoming vehicles to slam on their brakes, creating a highly dangerous speed difference and causing severe crashes.",
    category: "hazards",
    diagramType: "general"
  },
  {
    id: "q4",
    question: "Which foot should a driver use to operate the brake pedal in a standard automatic transmission car?",
    options: [
      "The left foot only, leaving the right foot free to rest.",
      "The right foot only, which operates both the accelerator and brake pedals sequentially.",
      "Both feet simultaneously to press the pedal with double force.",
      "Either foot randomly depending on which side of the floor is cleaner."
    ],
    correctAnswerIndex: 1,
    explanation: "In automatic cars, use your RIGHT foot ONLY for both the accelerator (gas) and brake. Never use both feet (one on gas, one on brake) because you risk slamming both pedals together during a panic event, causing severe transmission damage or failing to stop.",
    category: "fundamentals",
    diagramType: "general"
  },
  {
    id: "q5",
    question: "When parked on a steep street pointing downhill, with a high curb, which direction should you turn your steering wheel to secure the vehicle?",
    options: [
      "Turn your front wheels fully TOWARDS the curb (right), so the tire would roll into the curb.",
      "Turn your front wheels fully AWAY from the curb (left) so the car would roll into the road.",
      "Keep the wheels perfectly straight so the brakes hold the load evenly.",
      "Turn the wheel back and forth rapidly until the ignition column locks up."
    ],
    correctAnswerIndex: 0,
    explanation: "When parking downhill with a curb, turn your wheels TOWARDS the curb (to the right). If the parking brake fails, the weight of the rolling car will wedge your front tire safely against the concrete curb, stopping the car from rolling into active traffic.",
    category: "parking",
    diagramType: "general"
  },
  {
    id: "q6",
    question: "What is the correct hand positioning on the steering wheel recommended by modern driving instructors for safe deployment of airbags?",
    options: [
      "At the top of the wheel (12 o'clock) with one relaxed hand.",
      "At the bottom of the wheel (6 o'clock) resting on your thighs.",
      "At 9 o'clock and 3 o'clock (or 10-and-2), with thumbs resting lightly on the outer wheel frame.",
      "Crossed over each other at the center horn plate."
    ],
    correctAnswerIndex: 2,
    explanation: "Modern safety agencies recommend placing hands at 9 and 3 o'clock (or 10 and 2 o'clock). This position offers supreme control during rapid maneuvers and prevents your arms from being thrown violently into your face if the steering wheel airbag inflates.",
    category: "fundamentals",
    diagramType: "general"
  },
  {
    id: "q7",
    question: "If you are driving at 60 MPH, about how many seconds of safe following distance should you maintain behind the car directly in front of you?",
    options: [
      "No gap is required if you have rapid reaction speed.",
      "At least 1 second, or enough to see their rear license plate structure.",
      "At least 3 seconds (or more in poor weather or wet road surface conditions).",
      "Exactly 10 seconds, even if it blocks other merging ramp intersections."
    ],
    correctAnswerIndex: 2,
    explanation: "Maintaining a minimum 3-second trailing gap provides a safe cushion of 'thinking time' and 'braking distance' to stop your car securely if the vehicle ahead slams its brakes in an emergency. In wet weather, double this cushion.",
    category: "hazards",
    diagramType: "blindspot"
  },
  {
    id: "q8",
    question: "While backing up in reverse during a three-point turn, what is the safest way to maintain maximum visual awareness of your surroundings?",
    options: [
      "Stare strictly at your center-console dashboard backup camera screens.",
      "Look exclusively in your left and right wing side-view mirrors.",
      "Turn your head and body to look directly out your back window over your shoulders, while glancing at mirrors occasionally.",
      "Roll down your window and shout loudly to clear pedestrians."
    ],
    correctAnswerIndex: 2,
    explanation: "While backup cameras are stellar driver aids, they have blind spots. Safely backing up requires turning your body to look directly out the back glass, checking mirror reflections, and sweeping left-to-right to maintain full panoramic context.",
    category: "fundamentals",
    diagramType: "general"
  },
  {
    id: "q9",
    question: "What is a car's 'blind spot', and how do you check it before changing lanes on a busy road?",
    options: [
      "The window directly behind your driver's seat; you check it by turning on your interior car dome light.",
      "Areas around the rear corners of the vehicle that cannot be seen in standard mirrors; you check them by doing a brief shoulder-check looking out the rear side windows.",
      "The space right under your engine oil pan; you look over the front hood to check.",
      "Any road section with dense fog or low visibility; you check it by tapping your warning horn."
    ],
    correctAnswerIndex: 1,
    explanation: "Blind spots are sections at the left and right rear corners of your car that are completely hidden from regular rearview and side mirrors. To change lanes safely, you MUST look briefly over your shoulder (a quick head check) in the direction you plan to merge.",
    category: "hazards",
    diagramType: "blindspot"
  },
  {
    id: "q10",
    question: "You are stopped facing uphill at a red light in a manual or tight automatic car. Why is pulling the handbrake helpful as a beginner?",
    options: [
      "It adds weight to the rear axle, increasing traction on the road.",
      "It allows you to rest both feet comfortably and lock the engine into eco-mode.",
      "It holds the vehicle securely in place, preventing hazardous backward rolling while you coordinate feet to launch forward.",
      "It overrides the traffic camera system so you aren't marked as stopped."
    ],
    correctAnswerIndex: 2,
    explanation: "Using the handbrake during hill starts is a crucial safety technique. It prevents the car from rolling backward into someone waiting behind you while you transfer your pedal foot to the gas and release the clutch/engine power forward.",
    category: "fundamentals",
    diagramType: "general"
  }
];
