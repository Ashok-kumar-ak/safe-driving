/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { DrivingSkill } from "../types";

export const DRIVING_SKILLS_DATA: DrivingSkill[] = [
  {
    id: "parallel-parking",
    title: "Parallel Parking",
    category: "maneuver",
    difficulty: "Intermediate",
    estimatedTime: "15 min",
    shortDesc: "Master the art of parking smoothly between two cars aligned parallel to the curb.",
    longDesc: "Parallel parking is one of the most feared maneuvers for beginners, but it is purely a game of reference points and steering angles. Once you master the step-by-step visual landmarks, you can reliably park in any tight urban space with absolute confidence.",
    steps: [
      {
        stepNum: 1,
        title: "The Pull-Up & Align",
        text: "Drive forward and position your car parallel to the parked vehicle ahead of the empty space. Stop when your rear bumper is aligned perfectly with their rear bumper. Keep a side distance of roughly 2 to 3 feet (about an arm's length).",
        steeringAngle: 0,
        gear: "R",
        diagramType: "align"
      },
      {
        stepNum: 2,
        title: "The Reverse Cut (Fully Right)",
        text: "Put your car in Reverse. Put on your blinker towards the curb. Turn your steering wheel fully to the RIGHT. Check all mirrors and blind spots. Slowly ease off the brake to back up until your car forms a perfect 45-degree angle with the curb (or when you can see the headlights of the rear car completely in your driver-side door mirror).",
        steeringAngle: 45,
        gear: "R",
        diagramType: "cut-right"
      },
      {
        stepNum: 3,
        title: "The Straight-Back Slide",
        text: "Straighten the steering wheel (1.5 turns back to center). Slowly reverse in a straight line. Stop reversing when your front passenger-side mirror moves past the rear bumper of the vehicle in front of you. At this point, your rear passenger wheel should be near the gutter line.",
        steeringAngle: 0,
        gear: "R",
        diagramType: "neutral-back"
      },
      {
        stepNum: 4,
        title: "The Pivot Cut (Fully Left)",
        text: "Turn your steering wheel fully to the LEFT. Continue reversing slowly. The front of your car will swing cleanly into the space, clearing the front car's rear bumper. Watch your rear mirror to avoid coming too close to the car parked behind you.",
        steeringAngle: -45,
        gear: "R",
        diagramType: "cut-left"
      },
      {
        stepNum: 5,
        title: "The Final Centering",
        text: "Put the car in Drive (or 1st gear). Straighten the steering wheel. Slowly roll forward a little bit to split the distance equally between the car in front of you and the car behind you. Straighten your wheels so you are perfectly aligned with the curb.",
        steeringAngle: 0,
        gear: "D",
        diagramType: "centered"
      }
    ],
    criticalRules: [
      "Always activate your turning signal early to warn vehicles behind you of your parking intention.",
      "Check your blind spot over your shoulder before swinging the front end of your vehicle out into traffic.",
      "Never park within 15 feet of a fire hydrant or too close to intersecting driveways."
    ]
  },
  {
    id: "three-point-turn",
    title: "Three-Point Turn (K-Turn)",
    category: "maneuver",
    difficulty: "Beginner",
    estimatedTime: "10 min",
    shortDesc: "Turn your car around safely on narrow two-way roads with limited turning width.",
    longDesc: "When a street is too narrow for a simple U-turn, the three-point turn (or K-Turn) allows you to reverse directions using three distinct steps. Mastery of this skill relies on checking all directions carefully and moving your steering wheel rapidly.",
    steps: [
      {
        stepNum: 1,
        title: "Stop & Setup",
        text: "Pull over to the extreme right edge of the road. Turn on your left signal, and look carefully in all rearview mirrors, side mirrors, and lock eyes with any potential blind spots. Do not begin until the road is absolutely clear in both directions.",
        steeringAngle: 0,
        gear: "D",
        diagramType: "k-start"
      },
      {
        stepNum: 2,
        title: "Point 1: Cross the Road",
        text: "Turn the steering wheel fully to the LEFT. Let off the brake and press the gas gently to drive forward across the road. Stop just short of the far left curb. Secure the wheel before switching gears.",
        steeringAngle: -45,
        gear: "D",
        diagramType: "k-left-turn"
      },
      {
        stepNum: 3,
        title: "Point 2: Reverse Backwards",
        text: "Shift into Reverse. Turn your steering wheel fully to the RIGHT. Turn your body to look backward over your shoulder. Back up slowly toward the original side of the street where you started. Stop when you have enough room to clear the opposing curb.",
        steeringAngle: 45,
        gear: "R",
        diagramType: "k-reverse"
      },
      {
        stepNum: 4,
        title: "Point 3: Drive Away",
        text: "Shift into Drive. Turn your steering wheel to the LEFT to align with the new lane. Check mirrors one last time, apply gentle gas, and accelerate smoothly forward into the new travel direction.",
        steeringAngle: -45,
        gear: "D",
        diagramType: "k-done"
      }
    ],
    criticalRules: [
      "Keep looking backwards while in reverse. Do not rely entirely on the backup camera! Keep looking over both shoulders.",
      "Ensure you select a stretch of road with high visibility (no blind corners or hill crests nearby).",
      "Keep the car moving very slowly but rotate the steering wheel very quickly to complete the turn efficiently."
    ]
  },
  {
    id: "highway-merging",
    title: "Highway Merging & Lane Changes",
    category: "road",
    difficulty: "Intermediate",
    estimatedTime: "20 min",
    shortDesc: "Safely accelerate and slide into fast highway traffic without blocking other drivers.",
    longDesc: "Highway merging requires a combination of rapid acceleration, sharp hazard perception, and decisive timing. Beginners must learn to use the slip road/acceleration ramp to match speed with existing traffic prior to sliding into the lane.",
    steps: [
      {
        stepNum: 1,
        title: "Build Critical Speed",
        text: "On the entrance ramp, push down on the accelerator. Your target is to accelerate to match the general flow speed of the main highway flow. Merging at 40 MPH when highway traffic flow is at 65 MPH is extremely dangerous.",
        steeringAngle: 0,
        gear: "D",
        diagramType: "merge-accel"
      },
      {
        stepNum: 2,
        title: "Signal & Shoulder Check",
        text: "Turn your left signal on as soon as the ramp opens up to the main road. Search your side mirror for an upcoming gap in the traffic. Turn your chin to your shoulder to verify your blind spot is clear.",
        steeringAngle: -10,
        gear: "D",
        diagramType: "merge-signal"
      },
      {
        stepNum: 3,
        title: "Aim and Match",
        text: "Select a gap between two vehicles. If the car behind you is closing rapidly, ease off slightly to merge behind them. If you have clear space ahead, accelerate slightly to slide comfortably in front of the target vehicle.",
        steeringAngle: -15,
        gear: "D",
        diagramType: "merge-slide"
      },
      {
        stepNum: 4,
        title: "Secure the Lane",
        text: "Once in the highway lane, cancel your indicator signal immediately. Establish a safe 3-second trailing distance (following gap) behind the car in front of you.",
        steeringAngle: 0,
        gear: "D",
        diagramType: "merge-complete"
      }
    ],
    criticalRules: [
      "Never stop on a highway entry ramp unless gridlock forces you. Stopping makes merging safely nearly impossible.",
      "Maintain your speed during your merge; do not brake in the active merging zone unless absolutely necessary.",
      "Avoid merging across solid white lines; wait for the dashed lane lines to appear in the acceleration zone."
    ]
  },
  {
    id: "hill-starts",
    title: "Steep Hill Starts",
    category: "road",
    difficulty: "Beginner",
    estimatedTime: "10 min",
    shortDesc: "Prevent rolling backwards when launching your car from a complete stop on steep standard inclines.",
    longDesc: "Launching from a steep incline requires fine muscle control so that you don't roll backward into vehicles waiting closely behind you. The technique varies slightly depending on whether your car uses automatic or manual gearboxes.",
    steps: [
      {
        stepNum: 1,
        title: "Securing with the Parking Brake",
        text: "While stopped at a red light/stop sign on an incline, pull your handbrake up firmly to hold the weight of the vehicle. This relieves your foot from having to jump frantically from brake to accelerator.",
        steeringAngle: 0,
        gear: "P",
        diagramType: "hill-secured"
      },
      {
        stepNum: 2,
        title: "Finding the Power / Bite Point",
        text: "Apply some power! If Automatic: Shift to Drive, and rest your right hand on the handbrake release button. If Manual: Press clutch, select 1st gear, and slowly release the clutch until you hear the engine RPM drop slightly (the 'bite point').",
        steeringAngle: 0,
        gear: "D",
        diagramType: "hill-power"
      },
      {
        stepNum: 3,
        title: "Controlled Handbrake Release",
        text: "Press down slightly on the gas pedal. As you feel the front of the car lift slightly against the brakes (indicating positive engine torque is pulling forward), smoothly press the release button and slide the handbrake down.",
        steeringAngle: 0,
        gear: "D",
        diagramType: "hill-release"
      },
      {
        stepNum: 4,
        title: "Smooth Climb Off",
        text: "The car will roll cleanly forward uphill without drifting backward even an inch! Gently increase throttle pressure to merge smoothly with uphill traffic.",
        steeringAngle: 0,
        gear: "D",
        diagramType: "hill-climb"
      }
    ],
    criticalRules: [
      "Remember that many modern cars have 'Hill-Start Assist' which automatically holds the brake for 2-3 seconds, but manual handbrake-pull is the most failproof foundation to learn.",
      "Keep a double following distance when stopped behind another vehicle on a hill - they may roll backward!",
      "If you roll backward during learning, instantly stomp your foot brake down fully. Do not try to compensate using only the gas pedal."
    ]
  },
  {
    id: "roundabout-rules",
    title: "Navigating Roundabouts Safely",
    category: "safety",
    difficulty: "Beginner",
    estimatedTime: "12 min",
    shortDesc: "Learn who has the right-of-way, how to enter, and which indicator signaling steps are required.",
    longDesc: "Roundabouts are highly efficient circular intersections that reduce accidents. Yet, many new drivers freeze when approaching them. Once you learn the golden rules of yielding to the left and indicating before exiting, they become remarkably simple.",
    steps: [
      {
        stepNum: 1,
        title: "Yield to All Left Traffic",
        text: "Slow down as you approach the roundabout. Look clearly to your LEFT. Any vehicle already circulating inside the roundabout has absolute right-of-way. Wait for a safe, natural opening.",
        steeringAngle: 0,
        gear: "D",
        diagramType: "round-yield"
      },
      {
        stepNum: 2,
        title: "Choose the Proper Lane",
        text: "If turning first right or going straight: default to the Right Lane. If turning left (3rd exit) or making a U-turn: default to the Inner/Left Lane. Never change lanes inside the roundabout.",
        steeringAngle: 20,
        gear: "D",
        diagramType: "round-lane"
      },
      {
        stepNum: 3,
        title: "Enter and Circulate",
        text: "Steer into the circle following the flow of traffic (counter-clockwise in standard right-hand driving countries). Run smoothly, stay centered in your lane, and do not stop inside for any reason.",
        steeringAngle: 15,
        gear: "D",
        diagramType: "round-circle"
      },
      {
        stepNum: 4,
        title: "Signal Your Intention to Exit",
        text: "Crucial Step: Put your RIGHT turning signal on immediately AFTER passing the exit that comes right before your desired exit. This tells waiting drivers they can pull in, which keeps traffic flowing safely.",
        steeringAngle: -20,
        gear: "D",
        diagramType: "round-exit"
      }
    ],
    criticalRules: [
      "Always yield to pedestrians inside the crosswalks at the entry and exit points.",
      "Never pull directly alongside large semi-trucks inside a roundabout; they have extremely wide turning tracks and require both lanes.",
      "If you miss your target exit, do not stop or try to reverse! Simply drive around the central circle one more time to reach it."
    ]
  }
];
