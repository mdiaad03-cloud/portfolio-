/*
 * =====================================================================
 * Mascot Component — Mini Mohamed living on the bottom edge of the screen
 * He chases the cursor, jumps to grab it, hangs from it, falls, and sits
 * down to code when the mouse rests. On touch screens he chases taps.
 *
 * Decorative only: pointer-events none, aria-hidden, one rAF loop that
 * writes transform/opacity straight to the DOM (no per-frame re-render).
 * =====================================================================
 */

import { useEffect, useRef, useSyncExternalStore } from "react";
import { createTextReaction } from "./textReaction";
import { createGuide } from "./mascotGuide";
import "./mascot.css";

const GRAVITY = 2400;
const RUN_SPEED = 460;
const WALK_SPEED = 140;
const ACCEL = 1500;
const HANDS = 84; // px from the feet up to the raised hands, at scale 1
const GRIP = 8; // hands sit this far under the cursor hotspot
const INTERACTIVE = "a,button,input,textarea,select,label,[role=button]";
const MODAL = ".fixed.inset-0.z-50";
const TAP_MOVE = 16; // px a finger may drift and still count as a tap
const TAP_TIME = 650; // ms

const FAST_SCROLL = 1200; // px/s
const GLYPHS = ["</>", "{ }", "=>"];

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
const ease = (current, target, rate, dt) => current + (target - current) * (1 - Math.exp(-rate * dt));

/* ---------- Drawing (viewBox 128 x 168, feet at y=162) ---------- */

const SKIN = "#e0a878";
const HAIR = "#35211a";
const HOODIE = "#1b2230";
const SEAM = "#46546e";
const JEANS = "#2b4a78";
const JEANS_EDGE = "#172b4a";

const origin = (x, y) => ({ transformOrigin: `${x}px ${y}px` });

function Arm({ side, x }) {
  return (
    <g data-j={`arm${side}`} style={origin(x, 92)}>
      <g data-j={`upper${side}`} style={origin(x, 92)}>
        <rect x={x - 6} y="92" width="12" height="17" fill={HOODIE} />
        <path d={`M${x - 6} 92v17M${x + 6} 92v17`} stroke={SEAM} strokeWidth="1.2" fill="none" />
      </g>
      <circle cx={x} cy="92" r="6" fill={HOODIE} />
      <g data-j={`fore${side}`} style={origin(x, 109)}>
        <circle cx={x} cy="109" r="6" fill={HOODIE} />
        <g data-j={`lower${side}`} style={origin(x, 109)}>
          <rect x={x - 5.5} y="109" width="11" height="13" fill={HOODIE} />
          <path d={`M${x - 5.5} 109v13M${x + 5.5} 109v13`} stroke={SEAM} strokeWidth="1.2" fill="none" />
        </g>
        <g data-j={`hand${side}`}>
          <rect x={x - 6} y="119" width="12" height="4" rx="2" fill={SEAM} />
          <circle cx={x} cy="126" r="5.8" fill={SKIN} stroke="#a86f48" strokeWidth="1" />
        </g>
      </g>
    </g>
  );
}

function Leg({ side, x }) {
  return (
    <g data-j={`hip${side}`} style={origin(x, 120)}>
      <path d={`M${x - 7} 120a7 7 0 0 1 14 0v17a7 7 0 0 1-14 0z`} fill={JEANS} stroke={JEANS_EDGE} strokeWidth="1.2" />
      <g data-j={`knee${side}`} style={origin(x, 137)}>
        <path d={`M${x - 6.5} 137a6.5 6.5 0 0 1 13 0v17h-13z`} fill={JEANS} stroke={JEANS_EDGE} strokeWidth="1.2" />
        <g data-j={`foot${side}`} style={origin(x, 154)}>
          <path d={`M${x - 8} 154q0-3 4-3h8q2 4 8 5q4 1 4 4v2h-24z`} fill="#f8fafc" />
          <path d={`M${x - 7} 157.5q9 2 20-.5`} stroke="#00d95a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <path d={`M${x - 8} 161h24`} stroke="#94a3b8" strokeWidth="1.6" />
        </g>
      </g>
    </g>
  );
}

function Head() {
  return (
    <g data-j="head" style={origin(64, 86)}>
      {/* curly hair behind the face: overlapping curls give the scalloped top */}
      <g fill={HAIR}>
        <ellipse cx="64" cy="47" rx="30" ry="27" />
        <circle cx="37" cy="47" r="9" />
        <circle cx="38" cy="34" r="10.5" />
        <circle cx="48" cy="23" r="11" />
        <circle cx="62" cy="19" r="11.5" />
        <circle cx="77" cy="21" r="11" />
        <circle cx="88" cy="31" r="10.5" />
        <circle cx="92" cy="45" r="8.5" />
      </g>
      <circle cx="36" cy="58" r="6.5" fill={SKIN} />
      <circle cx="93" cy="58" r="5.5" fill={SKIN} />
      <path d="M36 55q-3 3 0 6M93 55q3 3 0 6" stroke="#b97a50" strokeWidth="1.5" fill="none" />
      <path d="M37 52C37 34 49 28 65 28S93 34 93 52C93 72 81 85 65 85S37 72 37 52Z" fill={SKIN} />
      {/* short trimmed beard */}
      <path d="M37.3 55C38 76 51 87 66 87S92 75 92.7 55L89 56C88 66 84 68 79 68Q72 66 66 67Q59 66 52 68C46 68 42 65 41 56Z" fill="#3b261d" />
      {/* fringe */}
      <path d="M36 52C32 30 46 19 64 19S97 30 93 52C90 49 89 44 88 40q-5 5-11 0q-5 6-12 1q-6 5-12 0q-6 5-11-1q-3 3-4 5q-1 4-2 7Z" fill={HAIR} />
      <g stroke="#62402e" strokeWidth="1.8" fill="none" strokeLinecap="round">
        <path d="M44 27q4-5 9-2M59 22q5-3 9 1M76 26q5-2 7 3M50 35q4 2 7-2M68 35q4 2 7-2M39 38q1-4 5-4" />
      </g>
      <g data-j="browL" style={origin(53, 46)}>
        <path d="M45.5 47.5q6-5 14.5-2" stroke="#24140e" strokeWidth="4.2" strokeLinecap="round" fill="none" />
      </g>
      <g data-j="browR" style={origin(78, 46)}>
        <path d="M71 45.5q8.500-3 14.500 2" stroke="#24140e" strokeWidth="4.2" strokeLinecap="round" fill="none" />
      </g>
      <g data-j="eyes" style={origin(65.5, 56)}>
        <ellipse cx="53" cy="56" rx="6.2" ry="6.6" fill="#fff" />
        <ellipse cx="78" cy="56" rx="6.2" ry="6.6" fill="#fff" />
        <g data-j="pupils">
          <circle cx="53.5" cy="56.5" r="4" fill="#2a170f" />
          <circle cx="78.5" cy="56.5" r="4" fill="#2a170f" />
          <circle cx="55" cy="54.8" r="1.5" fill="#fff" />
          <circle cx="80" cy="54.8" r="1.5" fill="#fff" />
        </g>
      </g>
      <g data-j="dizzy" stroke="#2a170f" strokeWidth="2.8" strokeLinecap="round" opacity="0">
        <path d="M49 52l8 8M57 52l-8 8M74 52l8 8M82 52l-8 8" />
      </g>
      <ellipse cx="44.500" cy="64" rx="4.500" ry="2.600" fill="#e8776a" opacity="0.450" />
      <ellipse cx="86.500" cy="64" rx="4" ry="2.600" fill="#e8776a" opacity="0.450" />
      <path d="M66.500 58q5 7-2 8" stroke="#b5754b" strokeWidth="2" fill="none" strokeLinecap="round" />
      <g data-j="smile">
        <path d="M55 72q11 3 22 0q-2 10-11 10t-11-10Z" fill="#6b2323" />
        <path d="M56.500 72.800q9.500 2.400 19 0l-1.800 3.400q-7.700 2-15.400 0Z" fill="#fff" />
      </g>
      <g data-j="grin" opacity="0">
        <path d="M52 71q14 4 28 0q-2 14-14 14t-14-14Z" fill="#6b2323" />
        <path d="M54 72q12 3 24 0l-2 4q-10 2.500-20 0Z" fill="#fff" />
        <path d="M59 82q7-5 14 0q-7 5-14 0Z" fill="#e8776a" />
      </g>
      <g data-j="oh" opacity="0">
        <ellipse cx="66" cy="76.500" rx="5.500" ry="6.500" fill="#4a1717" stroke="#c9806a" strokeWidth="1.600" />
      </g>
      <g data-j="worry" opacity="0">
        <path d="M57 78q4.500-5 9-2t9 0" stroke="#e39a85" strokeWidth="2.800" fill="none" strokeLinecap="round" />
      </g>
      <path d="M51 71q5-7 15-3q10-4 15 3q-8 2-15-.5q-7 2.500-15 .5Z" fill="#24140e" />
    </g>
  );
}

function Figure() {
  return (
    <>
      <Leg side="L" x={55} />
      <Leg side="R" x={74} />
      <g data-j="torso">
        <path d="M42 87q22-13 45 0l-5 11H47Z" fill="#141a25" />
        <path d="M47 83q17-4 35 0q8 3 8 15l-1 21q0 5-6 5H46q-6 0-6-5l-1-21q0-12 8-15Z" fill={HOODIE} stroke={SEAM} strokeWidth="1.400" />
        <path d="M51 124l4-10h19l4 10" stroke="#2f3b52" strokeWidth="1.600" fill="none" />
        <path d="M57 86l-1 10M72 86l1 10" stroke="#cbd5e1" strokeWidth="1.600" strokeLinecap="round" />
        <g data-j="logo" style={origin(64.5, 103)}>
          <path d="M57 98.500l-6 5l6 5M68 96l-7 15M72 98.500l6 5l-6 5" stroke="#00ff87" strokeWidth="2.800" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      <Arm side="L" x={45} />
      <Arm side="R" x={83} />
      <g data-j="laptop" opacity="0">
        <path d="M46 130q0-3 3-3h31q3 0 3 3l-1 22H47Z" fill="#94a3b8" stroke="#475569" strokeWidth="1.400" />
        <path d="M41 152h47l-2 5q-1 2-3 2H46q-2 0-3-2Z" fill="#cbd5e1" stroke="#475569" strokeWidth="1.400" />
        <g data-j="logo" style={origin(64.5, 140)}>
          <path d="M60 136.500l-4 3.500l4 3.500M66.500 135l-4 10M69 136.500l4 3.500l-4 3.500" stroke="#0f5132" strokeWidth="2" fill="none" strokeLinecap="round" />
        </g>
      </g>
      <Head />
    </>
  );
}

/* ---------- Behaviour ---------- */

const BASE_POSE = {
  armL: 14, elbL: -6, armR: -14, elbR: 6, upper: 1, lower: 1,
  hipL: 3, kneeL: 0, hipR: -3, kneeR: 0,
  drop: 0, headY: 0, tilt: 0, lean: 0, brow: 0, browTilt: 0,
};

// Arms stretched overhead (cartoon rubber arms), hands meeting above the hair
const REACH = { armL: 148, elbL: 57, armR: -148, elbR: -57, upper: 2.6, lower: 3.9 };

function startMascot(layer) {
  const body = layer.querySelector(".mascot");
  const joints = {};
  body.querySelectorAll("[data-j]").forEach((node) => {
    (joints[node.dataset.j] ||= []).push(node);
  });
  const glyphs = [...layer.querySelectorAll(".mascot-glyph")];
  const dust = [...layer.querySelectorAll(".mascot-dust")];
  const stars = body.querySelector(".mascot-stars");
  const ring = layer.querySelector(".mascot-ring");
  const pulse = layer.querySelector(".mascot-pulse");
  const safeArea = layer.querySelector(".mascot-safe");

  // Write only when a value changes
  const cache = new Map();
  const write = (node, prop, value) => {
    let seen = cache.get(node);
    if (!seen) cache.set(node, (seen = {}));
    if (seen[prop] === value) return;
    seen[prop] = value;
    node.style[prop] = value;
  };
  const move = (name, value) => joints[name].forEach((n) => write(n, "transform", value));
  const show = (name, value) => joints[name].forEach((n) => write(n, "opacity", value));

  const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");
  let touch = false;
  let scale = 1;
  let width = 0;
  let height = 0;
  let ground = 0;
  let groundTarget = 0;

  const measure = () => {
    touch = touchQuery.matches;
    width = document.documentElement.clientWidth;
    height = window.innerHeight;
    scale = !touch ? 1 : width >= 768 && height >= 600 ? 0.9 : 0.75;
    if (!touch) {
      ground = groundTarget = height - 3;
      return;
    }
    // Stand on the visible bottom (mobile toolbars move it); ignore pinch zoom
    const view = window.visualViewport;
    if (view && Math.abs(view.scale - 1) > 0.01 && groundTarget) return;
    groundTarget = (view ? view.offsetTop + view.height : height) - 3 - safeArea.offsetHeight;
  };
  measure();
  ground = groundTarget;

  const mouse = { x: 0, y: 0, px: 0, py: 0, vx: 0, vy: 0, seen: false, inside: false, down: false, dirty: false, interactive: false };
  const pose = { ...BASE_POSE };
  const s = {
    state: "idle", t: 0, x: width - 70, y: ground, vx: 0, vy: 0, face: -1, flip: -1,
    rest: 0, settled: 0, cooldown: 1, clock: 0, phase: 0, rot: 0, spin: 0, squash: 0, squashV: 0,
    gripX: 0, gripY: 0, blink: 3, antic: 2, anticT: 0, wave: false,
    glyphT: 0, dustT: 1, dustX: 0,
    // touch only
    goal: null, ring: null, ringT: 0, ringA: 0, cheer: 0, lookUp: 0, brace: 0,
  };
  // Touch: run in from the right edge and wave, so people notice him
  if (touch) {
    s.x = width + 36;
    s.t = -0.9;
    s.goal = { type: "hello", x: Math.round(width * 0.62) };
  }

  const setState = (name) => {
    if (s.state === name) return;
    s.state = name;
    s.t = 0;
    layer.dataset.state = name;
  };
  layer.dataset.state = s.state;

  /* Release from the cursor, keeping the swing angle around the body centre */
  const release = () => {
    const half = (HANDS / 2) * scale;
    const pivotX = s.x;
    const pivotY = s.y - HANDS * scale;
    s.x = pivotX - half * Math.sin(s.rot);
    s.y = pivotY + half * Math.cos(s.rot) + half;
    s.vx = touch ? clamp(-s.spin * 25, -200, 200) : clamp(mouse.vx, -650, 650);
    s.vy = touch ? 0 : clamp(mouse.vy, -700, 700);
    setState("fall");
  };

  const land = () => {
    s.y = ground;
    if (s.vy > 250) {
      s.squash = clamp(s.vy / 4200, 0.1, 0.3);
      s.squashV = 0;
      s.dustT = 0;
      s.dustX = s.x;
    }
    s.vx = 0;
    s.vy = 0;
    s.cooldown = 2.5;
    setState("land");
  };

  const guide = createGuide(layer, touch);
  const textReaction = createTextReaction(layer);
  const lasso = layer.querySelector(".mascot-lasso");
  let cue;
  const canJump = () => cue?.mood !== "pull" && (
    !touch && mouse.seen && mouse.inside && !mouse.down && !mouse.interactive &&
    s.cooldown <= 0 && s.rest < 5 && mouse.y > height * 0.4 &&
    mouse.y < ground - HANDS * scale - GRIP && Math.abs(mouse.x - s.x) <= 40);

  /* Touch: what happens once he reaches the tapped x */
  const arrive = () => {
    s.wave = true;
    s.anticT = 1.3;
    s.goal = null;
    s.settled = 0;
  };

  const grounded = (dt) => {
    // A fast scroll makes him stop and brace until it ends
    if (s.brace > 0) {
      s.vx = 0;
      s.settled = 0;
      setState("idle");
      return;
    }
    const entering = s.goal?.type === "hello";
    const target = cue?.mood === "pull" ? cue.x : touch ? (s.goal?.x ?? null) : mouse.seen && mouse.inside ? mouse.x : null;
    const dx = target === null ? 0 : clamp(target, 26, width - 26) - s.x;

    if (s.state === "sit") {
      const wake = cue || (touch ? !!s.goal : mouse.seen && s.rest < 0.1);
      if (!wake) return;
      s.settled = 0;
      setState("idle");
    }
    // Short pause while standing up
    if (s.state === "idle" && Math.abs(dx) > (touch ? 6 : 40) && s.t > 0.18) setState("run");

    if (s.state === "run") {
      const gap = Math.max(0, Math.abs(dx) - (touch ? 2 : 14));
      // The entrance is slower so it can be seen
      const wanted = Math.sign(dx) * Math.min(entering ? 190 : RUN_SPEED * scale, Math.sqrt(2 * ACCEL * 0.7 * gap));
      s.vx += clamp(wanted - s.vx, -ACCEL * dt, ACCEL * dt);
      s.x = entering ? s.x + s.vx * dt : clamp(s.x + s.vx * dt, 26, width - 26);
      if (Math.abs(s.vx) > 12) s.face = Math.sign(s.vx);
      s.phase += (Math.abs(s.vx) * dt * Math.PI) / ((Math.abs(s.vx) < WALK_SPEED ? 20 : 46) * scale);
      if (Math.abs(dx) <= (touch ? 6 : 40) && Math.abs(s.vx) < 40) {
        s.vx = 0;
        setState("idle");
      }
    } else if (Math.abs(dx) > 8) {
      s.face = Math.sign(dx);
    }

    if (Math.abs(s.vx) < 220 && canJump()) {
      s.vx = 0;
      setState("crouch");
      return;
    }
    if (s.state !== "idle") return;

    if (s.goal && Math.abs(dx) <= 6) arrive();
    s.settled += dt;
    const bored = touch
      ? s.settled > 1.5 && s.rest > 1.5 && !s.goal && s.anticT <= 0 && s.cheer <= 0
      : s.rest > 5;
    if (bored && !cue) {
      setState("sit");
      return;
    }
    // Cursor out of reach up high: look up, hop or wave now and then
    s.antic -= dt;
    if (!touch && mouse.seen && mouse.inside && mouse.y < height * 0.4 && s.antic <= 0) {
      s.wave = Math.random() < 0.5;
      s.anticT = s.wave ? 1.3 : 0.4;
      s.antic = 2.5 + Math.random() * 2;
    }
  };

  const update = (dt) => {
    s.clock += dt;
    s.t += dt;
    s.rest += dt;
    s.cooldown -= dt;
    s.anticT = Math.max(0, s.anticT - dt);
    s.cheer = Math.max(0, s.cheer - dt);
    s.lookUp = Math.max(0, s.lookUp - dt);
    s.brace = Math.max(0, s.brace - dt);
    if (touch) ground = ease(ground, groundTarget, 16, dt);

    // Smoothed cursor velocity and acceleration
    const lastVx = mouse.vx;
    mouse.vx = ease(mouse.vx, (mouse.x - mouse.px) / dt, 18, dt);
    mouse.vy = ease(mouse.vy, (mouse.y - mouse.py) / dt, 18, dt);
    mouse.px = mouse.x;
    mouse.py = mouse.y;
    if (mouse.dirty && mouse.seen && !touch) {
      mouse.dirty = false;
      mouse.interactive = !!document.elementFromPoint(mouse.x, mouse.y)?.closest(INTERACTIVE);
    }

    const { state } = s;
    if (state === "idle" || state === "run" || state === "sit") {
      s.y = ground;
      grounded(dt);
    } else if (state === "crouch") {
      if (!mouse.inside || mouse.interactive || mouse.down) setState("idle");
      else if (s.t >= 0.12) {
        const rise = Math.max(12, ground - (mouse.y + GRIP + HANDS * scale));
        s.vy = -Math.sqrt(2 * GRAVITY * (rise + 6));
        s.vx = clamp((mouse.x - s.x) / (-s.vy / GRAVITY), -500, 500);

        setState("jump");
      }
    } else if (state === "jump" && s.flight) {
      // A fresh tap can redirect him in mid-air, even before the last landing.
      const f = s.flight;
      const u = Math.min(1, s.t / f.duration);
      const travel = u * (2 - u);
      s.x = f.x + (mouse.x - f.x) * travel;
      const targetY = mouse.y + GRIP + HANDS * scale;
      s.y = f.y + (targetY - f.y) * travel - 4 * f.arc * u * (1 - u);
      if (u === 1) {
        s.flight = null;
        s.goal = null;
        s.gripX = s.gripY = s.vx = s.vy = 0;
        s.spin = -s.face * 5;
        setState("hang");
      }
    } else if (state === "jump" || state === "fall") {
      s.vy += GRAVITY * dt;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      if (s.x < 26 || s.x > width - 26) {
        s.x = clamp(s.x, 26, width - 26);
        s.vx *= -0.55;
      }
      if (state === "jump") {
        const missX = s.x - mouse.x;
        const missY = s.y - HANDS * scale - (mouse.y + GRIP);
        if (mouse.inside && !mouse.interactive && !mouse.down && Math.abs(missX) < 28 && Math.abs(missY) < 26) {
          s.gripX = missX;
          s.gripY = missY;
          s.rot = 0;
          s.spin = clamp(-s.vx / 90, -3, 3);
          mouse.vx = mouse.vy = 0;
          setState("hang");
        } else if (s.vy > 120) setState("fall");
      }
      if (s.state !== "hang" && s.y >= ground && s.vy > 0) land();
    } else if (state === "hang" || state === "slip") {
      s.gripX = ease(s.gripX, 0, 22, dt);
      s.gripY = ease(s.gripY, 0, 22, dt);
      s.x = mouse.x + s.gripX;
      s.y = mouse.y + GRIP + s.gripY + HANDS * scale;
      // Stretch the line and pull back twice before letting go.
      if (s.ring && state === "hang") {
        const slack = Math.min(58 * scale, Math.max(0, ground - s.y - 3));
        s.y += slack * Math.sin(s.t * Math.PI / 0.65) ** 2;
      }
      // Damped pendulum driven by the cursor's acceleration
      const length = HANDS * 0.7 * scale;
      const ax = clamp((mouse.vx - lastVx) / dt, -9000, 9000);
      const damping = touch ? 1.1 : 2.4;
      s.spin += (-(GRAVITY / length) * Math.sin(s.rot) - damping * s.spin + (ax / length) * 0.45 * Math.cos(s.rot)) * dt;
      s.rot = clamp(s.rot + s.spin * dt, -1.2, 1.2);

      const shaken = Math.hypot(mouse.vx, mouse.vy) > 2200;
      if (shaken || mouse.down || mouse.interactive || !mouse.inside || s.y > ground + 16) release();
      else if (state === "hang" && s.t > (touch ? 1.3 : 4)) setState("slip");
      else if (state === "slip" && s.t > 0.3) {
        release();
        s.vx = s.vy = 0;
      }
    } else if (state === "land") {
      if (touch) s.y = ground;
      if (s.t > 0.3) setState("idle");
    }
  };

  /* Target joint angles for the current state */
  const targetPose = () => {
    const p = { ...BASE_POSE };
    const t = s.clock;
    const { state } = s;
    if (state === "idle") {
      const breath = Math.sin(t * 2.4);
      p.armL += breath * 2;
      p.armR -= breath * 2;
      p.headY = breath * 0.9;
      if (!touch && mouse.seen && mouse.inside && mouse.y < height * 0.4) {
        p.headY -= 2.5;
        p.tilt = clamp((mouse.x - s.x) / 30, -9, 9);
        p.brow = -2;
      }
      if (s.lookUp > 0) {
        p.headY -= 3;
        p.tilt = -5;
        p.brow = -2;
      }
      if (s.anticT > 0 && s.wave) {
        p.armR = -122;
        p.elbR = -42 + Math.sin(t * 14) * 26;
        p.upper = 1.35;
        p.lower = 1.4;
      }
    } else if (state === "run") {
      const fast = clamp((Math.abs(s.vx) - 60) / 240, 0, 1);
      const swing = Math.sin(s.phase);
      const lift = Math.cos(s.phase);
      const stride = 24 + fast * 26;
      // Angles are authored facing right; the flip group mirrors them
      p.hipL = -swing * stride;
      p.hipR = swing * stride;
      p.kneeL = Math.max(0, lift) * (32 + fast * 55);
      p.kneeR = Math.max(0, -lift) * (32 + fast * 55);
      p.armL = 8 + swing * (26 + fast * 34);
      p.armR = -8 - swing * (26 + fast * 34);
      p.elbL = -12 - fast * 55;
      p.elbR = -12 - fast * 55;
      p.drop = -Math.abs(swing) * (2 + fast * 6) + 2;
      p.lean = 3 + fast * 8;
    } else if (state === "crouch") {
      Object.assign(p, { drop: 12, hipL: 42, kneeL: -78, hipR: -42, kneeR: 78, armL: 42, armR: -42, elbL: -10, elbR: 10 });
    } else if (state === "jump") {
      Object.assign(p, REACH, { hipL: 14, kneeL: -8, hipR: -22, kneeR: 44, brow: -2 });
    } else if (state === "hang" || state === "slip") {
      const kick = Math.sin(t * 7.5);
      Object.assign(p, REACH, { hipL: 10 + kick * 20, kneeL: kick * 14, hipR: -10 + kick * 20, kneeR: 20 - kick * 14 });
      if (state === "slip") Object.assign(p, { upper: 2.9, lower: 4.2, brow: -1, browTilt: -16 });
    } else if (state === "fall") {
      const flail = Math.sin(t * 22);
      Object.assign(p, {
        armL: 122 + flail * 34, armR: -122 + flail * 34, elbL: 12 - flail * 25, elbR: -12 - flail * 25,
        upper: 1.35, lower: 1.35, hipL: 30 + flail * 16, hipR: -30 + flail * 16, kneeL: -30, kneeR: 34, brow: -5,
      });
    } else if (state === "land") {
      Object.assign(p, { drop: 9, hipL: 38, kneeL: -62, hipR: -38, kneeR: 62, armL: 48, armR: -48, tilt: Math.sin(t * 16) * 7 });
    } else if (state === "sit") {
      const keys = Math.sin(t * 17);
      Object.assign(p, {
        drop: 28, hipL: 76, kneeL: 8, hipR: -76, kneeR: -8,
        armL: 26, armR: -26, elbL: -44 + Math.max(0, keys) * 14, elbR: 44 + Math.min(0, keys) * 14,
        headY: 2 + Math.sin(t * 2.2) * 0.8, tilt: Math.sin(t * 0.9) * 3,
      });
    }
    if (s.brace > 0 && state === "idle") {
      const shake = Math.sin(t * 26);
      Object.assign(p, {
        armL: 80 + shake * 24, armR: -80 + shake * 24, elbL: -18, elbR: 18,
        hipL: 26, kneeL: -30, hipR: -26, kneeR: 30, drop: 5, brow: -4, tilt: shake * 6,
      });
    }
    if (s.cheer > 0 && state === "idle") {
      const swing = Math.sin(t * 16);
      Object.assign(p, {
        armL: 126 - swing * 12, armR: -124 + swing * 24, elbL: 30, elbR: -36 + swing * 20,
        upper: 1.35, lower: 1.4, brow: -3,
      });
    }
    if (cue && state === "idle" && !s.brace && !s.cheer) {
      const tug = cue.mood === "pull";
      const focus = tug ? mouse.x : cue.x;
      if (focus != null && Math.abs(focus - s.x) > 6) s.face = Math.sign(focus - s.x);
      const beat = Math.sin(t * 12);
      if (tug) {
        Object.assign(p, { drop: 6, headY: 3, tilt: 12, browTilt: -20, brow: -3,
          armR: -70 + beat * 18, elbR: -42 - beat * 25, armL: -40, elbL: -48,
          hipL: 30, hipR: -24, kneeR: 28, lean: -11 + beat * 5 });
      } else {
        Object.assign(p, { armR: -119, elbR: -30 + beat * 23, upper: 1.25, lower: 1.28,
          headY: -2 + beat, tilt: -6, brow: -3, lean: 0 });
      }
    }
    return p;
  };

  const render = (dt) => {
    const { state } = s;
    const target = targetPose();
    const rate = state === "run" ? 30 : state === "crouch" || state === "jump" ? 26 : 14;
    for (const key in pose) pose[key] = ease(pose[key], target[key], rate, dt);

    // Squash & stretch spring
    const stretch = state === "jump" ? -0.07 : 0;
    s.squashV += (-420 * (s.squash - stretch) - 24 * s.squashV) * dt;
    s.squash += s.squashV * dt;
    if (state === "sit") s.squash = s.squashV = 0;

    if (state !== "hang" && state !== "slip") {
      s.rot = ease(s.rot, 0, 9, dt);
      s.spin = 0;
    }

    let hop = state === "idle" && s.anticT > 0 && !s.wave ? Math.sin((s.anticT / 0.4) * Math.PI) * 16 * scale : 0;
    if (s.cheer > 0) hop = Math.abs(Math.sin((s.cheer / 0.55) * Math.PI)) * 18 * scale;
    write(body, "transform", `translate3d(${(s.x - 32).toFixed(2)}px, ${(s.y - 81 - hop).toFixed(2)}px, 0) scale(${scale})`);

    const hanging = state === "hang" || state === "slip";
    const swingNode = joints.swing[0];
    write(swingNode, "transformOrigin", hanging ? "64px -6px" : "64px 78px");
    write(swingNode, "transform", `rotate(${((s.rot * 180) / Math.PI).toFixed(2)}deg)`);
    s.flip = ease(s.flip, s.face, 28, dt);
    const wobble = s.brace > 0 && state === "idle" ? Math.sin(s.clock * 22) * 7 : 0;
    const lean = state === "run" || (state === "idle" && cue?.mood === "pull") ? pose.lean * s.face : wobble;
    move("squash", `rotate(${lean.toFixed(2)}deg) scale(${(1 + s.squash).toFixed(3)}, ${(1 - s.squash).toFixed(3)})`);
    move("flip", `scaleX(${s.flip.toFixed(3)})`);
    move("logo", `scaleX(${s.face})`);

    const deg = (v) => `rotate(${v.toFixed(1)}deg)`;
    const drop = `translateY(${pose.drop.toFixed(2)}px)`;
    for (const side of ["L", "R"]) {
      const hip = pose[`hip${side}`];
      const knee = pose[`knee${side}`];
      move(`hip${side}`, `${drop} ${deg(hip)}`);
      move(`knee${side}`, deg(knee));
      // Feet stay roughly level with the floor
      move(`foot${side}`, deg(-(hip + knee) * 0.8));
      move(`arm${side}`, `${drop} ${deg(pose[`arm${side}`])}`);
      move(`upper${side}`, `scaleY(${pose.upper.toFixed(3)})`);
      move(`fore${side}`, `translateY(${((pose.upper - 1) * 17).toFixed(2)}px) ${deg(pose[`elb${side}`])}`);
      move(`lower${side}`, `scaleY(${pose.lower.toFixed(3)})`);
      move(`hand${side}`, `translateY(${((pose.lower - 1) * 13).toFixed(2)}px)`);
    }
    move("torso", drop);
    move("head", `translateY(${(pose.drop + pose.headY).toFixed(2)}px) ${deg(pose.tilt)}`);
    move("browL", `translateY(${pose.brow.toFixed(2)}px) ${deg(pose.browTilt)}`);
    move("browR", `translateY(${pose.brow.toFixed(2)}px) ${deg(-pose.browTilt)}`);
    show("laptop", state === "sit" && s.t > 0.15 ? "1" : "0");

    // Eyes follow the cursor (screen space, corrected for the flip)
    let lookX = 0;
    let lookY = 0;
    if (state === "sit") {
      lookY = 2.2;
    } else if (mouse.seen || touch) {
      const tx = touch ? (s.goal?.x ?? s.x) : mouse.x;
      const ty = touch ? (s.lookUp > 0 ? 0 : (s.goal?.y ?? s.y - 55 * scale)) : mouse.y;
      lookX = clamp((tx - s.x) / 90, -1, 1) * 2.4 * s.face;
      lookY = clamp((ty - (s.y - 55 * scale)) / 90, -1, 1) * 2.2;
    }
    move("pupils", `translate(${lookX.toFixed(2)}px, ${lookY.toFixed(2)}px)`);

    s.blink -= dt;
    if (s.blink < -0.12) s.blink = 3 + Math.random() * 2;
    move("eyes", s.blink < 0 ? "scaleY(0.1)" : "scaleY(1)");
    show("eyes", state === "land" ? "0" : "1");
    show("dizzy", state === "land" ? "1" : "0");

    let mouth = state === "jump" || state === "hang" ? "grin" : state === "fall" || state === "land" ? "oh" : state === "slip" ? "worry" : "smile";
    if (state === "idle" && s.brace > 0) mouth = "oh";
    else if (state === "idle" && s.cheer > 0) mouth = "grin";
    if (cue && (state === "idle" || state === "run")) {
      mouth = cue.mood === "pull" ? "worry" : Math.sin(s.clock * 21) > 0.25 ? "oh" : "grin";
    }
    for (const name of ["smile", "grin", "oh", "worry"]) show(name, mouth === name ? "1" : "0");

    write(stars, "opacity", state === "land" ? "1" : "0");
    if (state === "land") {
      [...stars.children].forEach((star, i) => {
        const a = s.clock * 9 + (i * Math.PI * 2) / 3;
        write(star, "transform", `translate(${(Math.cos(a) * 30).toFixed(1)}px, ${(Math.sin(a) * 8).toFixed(1)}px)`);
      });
    }

    // Code glyphs floating up while he types
    s.glyphT = state === "sit" ? s.glyphT + dt : 0;
    glyphs.forEach((glyph, i) => {
      const age = s.glyphT - 0.8 - i * 1.3;
      const life = age < 0 ? 1 : (age % 3.9) / 1.6;
      if (life >= 1) return write(glyph, "opacity", "0");
      const gx = s.x + ([-32, 30, -24][i] + Math.sin(life * 5 + i) * 4) * scale;
      const gy = s.y - (38 + life * 36) * scale;
      write(glyph, "transform", `translate3d(${(gx - 8).toFixed(1)}px, ${gy.toFixed(1)}px, 0)`);
      write(glyph, "opacity", (Math.sin(life * Math.PI) * 0.9).toFixed(2));
    });

    // Tap ring: one pulse, then it stays until he lets go of it
    if (s.ring) {
      const wanted = s.goal?.type === "ring" || state === "jump" || state === "hang" || state === "slip";
      s.ringT += dt;
      s.ringA = ease(s.ringA, wanted ? 1 : 0, 14, dt);
      const at = `translate3d(${s.ring.x.toFixed(1)}px, ${s.ring.y.toFixed(1)}px, 0)`;
      const life = Math.min(1, s.ringT / 0.5);
      write(ring, "transform", at);
      write(ring, "opacity", s.ringA.toFixed(2));
      write(pulse, "transform", `${at} scale(${(0.5 + life * 2).toFixed(2)})`);
      write(pulse, "opacity", (1 - life).toFixed(2));
      if (!wanted && s.ringA < 0.02) {
        s.ring = null;
        write(ring, "opacity", "0");
      }
    }
    if (s.ring && (state === "jump" || state === "hang" || state === "slip")) {
      const x = s.x, y = s.y - HANDS * scale;
      const tx = s.ring.tapX, ty = s.ring.tapY;
      const pull = Math.sin(s.ringT * 14) * 13;
      lasso.setAttribute("d", `M${x} ${y} Q${(x+tx)/2+pull} ${(y+ty)/2+12} ${tx} ${ty}`);
      write(lasso, "opacity", "1");
      write(lasso, "strokeDashoffset", String(s.ringT * 65));
    } else write(lasso, "opacity", "0");
    if (touch) layer.dataset.brace = s.brace > 0 ? "1" : "0";

    // Landing dust
    s.dustT += dt;
    dust.forEach((puff, i) => {
      const life = s.dustT / 0.45;
      if (life >= 1) return write(puff, "opacity", "0");
      const dir = i - (dust.length - 1) / 2;
      const dxp = s.dustX + dir * (12 + life * 18) * scale;
      const dyp = ground - 3 - life * (8 + (i % 2) * 8);
      write(puff, "transform", `translate3d(${dxp.toFixed(1)}px, ${dyp.toFixed(1)}px, 0) scale(${((0.5 + life) * scale).toFixed(2)})`);
      write(puff, "opacity", ((1 - life) * 0.6).toFixed(2));
    });
  };

  /* ---------- Loop & listeners ---------- */

  let frame = 0;
  let last = 0;
  let modalOpen = false;

  const tick = (now) => {
    frame = requestAnimationFrame(tick);
    // Settled with the laptop: half rate is enough and saves battery.
    // Phones repaint far more slowly, so they drop to about 12 fps.
    const settled = s.state === "sit" && s.t > 1 && Math.abs(ground - groundTarget) < 0.5;
    if (settled && now - last < (touch ? 80 : 30)) return;
    const dt = clamp((now - last) / 1000, 0.001, settled && touch ? 0.1 : 0.032);
    last = now;
    const hit = textReaction.update(now);
    if (hit) guide.read(hit, now);
    const previous = cue;
    cue = guide.update(now, !!s.goal || !["sit", "idle", "run"].includes(s.state));
    if (cue && cue !== previous) {
      s.rest = s.anticT = 0;
      if (cue.mood === "happy") s.cheer = 1.1;
    }
    update(dt);
    guide.draw(s, mouse, width, scale, now);
    render(dt);
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  const sync = () => {
    if (document.hidden || modalOpen) stop();
    else if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  const onMouseMove = (e) => {
    if (touch) return;
    textReaction.point(e);
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    if (!mouse.inside) {
      mouse.px = mouse.x;
      mouse.py = mouse.y;
    }
    mouse.seen = mouse.inside = mouse.dirty = true;
    mouse.down = e.buttons !== 0;
    s.rest = 0;
  };
  // Touch screens replay a tap as mouse events; those are ignored
  const onMouseDown = () => {
    if (touch) return;
    mouse.down = true;
    s.rest = 0;
  };
  const onMouseUp = () => (mouse.down = false);
  const onMouseOut = (e) => {
    if (!touch && !e.relatedTarget) {
      mouse.inside = false;
      guide.scroll();
    }
  };

  /* ---------- Touch ---------- */

  const tap = (e) => {
    if (modalOpen || e.target.closest?.(MODAL)) return;
    guide.clear();
    const interactive = !!e.target.closest?.(INTERACTIVE);
    const x = e.clientX;
    const y = e.clientY;
    const onHim = Math.abs(x - s.x) < 30 * scale + 4 && y > s.y - 84 * scale - 6 && y < s.y + 8;
    // A link or button under him wins over petting him
    textReaction.point(e);
    if (onHim && !interactive && ["idle", "run", "sit", "land"].includes(s.state)) {
      s.cheer = 1.1;
      s.goal = null;
      s.anticT = s.vx = 0;
      setState("idle");
      return;
    }
    const goalX = clamp(x, 26, width - 26);
    const goalY = clamp(y, 74, Math.max(74, ground - HANDS * scale - GRIP - 16));
    const distance = Math.hypot(goalX - s.x, goalY - s.y);
    s.cheer = s.lookUp = s.anticT = s.settled = s.brace = 0;
    s.vx = s.vy = s.rot = s.spin = s.ringT = 0;
    s.face = goalX >= s.x ? 1 : -1;
    s.goal = { type: "ring", x: goalX, y: goalY };
    s.ring = { x: goalX, y: goalY, tapX: x, tapY: y };
    s.flight = { x: s.x, y: s.y, duration: clamp(distance / 1200, 0.28, 0.6),
      arc: Math.min(44, Math.max(0, Math.min(s.y - HANDS * scale, goalY) - 74)) };
    mouse.x = mouse.px = goalX;
    mouse.y = mouse.py = goalY;
    mouse.vx = mouse.vy = 0;
    mouse.inside = true;
    mouse.interactive = mouse.down = false;
    setState("jump");
    s.t = 0;
  };

  let press = null;
  const onPointerDown = (e) => {
    if (!touch && e.pointerType !== "touch") return;
    s.rest = 0;
    // A second finger means pinch, not tap
    press = e.isPrimary ? { id: e.pointerId, x: e.clientX, y: e.clientY, at: e.timeStamp } : null;
  };
  // Fired when the browser takes the gesture over for scrolling or zoom
  const onPointerCancel = () => (press = null);
  const onPointerUp = (e) => {
    if (!touch && e.pointerType !== "touch") return;
    s.rest = 0;
    const start = press;
    press = null;
    if (!start || e.pointerId !== start.id) return;
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) >= TAP_MOVE) return;
    if (e.timeStamp - start.at >= TAP_TIME) return;
    tap(e);
  };

  let scrollY = window.scrollY;
  let scrollAt = 0;
  const onScroll = (e) => {
    mouse.dirty = true;
    guide.scroll();
    textReaction.reset();
    if (!touch) return;
    const moved = Math.abs(window.scrollY - scrollY);
    const elapsed = Math.max(16, e.timeStamp - scrollAt);
    scrollY = window.scrollY;
    scrollAt = e.timeStamp;
    // Once braced, any further scrolling keeps him braced
    if (moved > 2 && !s.flight && !s.ring && s.brace <= 0 && ["sit", "idle", "run"].includes(s.state)) {
      s.cheer = 0.55;
      s.rest = 0;
      if (s.state === "sit") setState("idle");
    }
    if ((moved / elapsed) * 1000 > FAST_SCROLL || (s.brace > 0 && moved > 2)) s.brace = 0.2;
  };

  const onResize = () => {
    const wasWidth = width;
    measure();
    if (touch && width !== wasWidth) {
      // Rotated: forget the old target and drop him onto the new floor
      ground = groundTarget;
      s.goal = s.ring = s.flight = null;
      write(ring, "opacity", "0");
      write(pulse, "opacity", "0");
      if (["hang", "slip", "jump", "crouch"].includes(s.state)) setState("fall");
    }
    s.x = clamp(s.x, 26, Math.max(26, width - 26));
    if (!touch && ["idle", "run", "sit", "crouch", "land"].includes(s.state)) s.y = ground;
  };

  // Step aside while a full-screen modal is open
  const observer = new MutationObserver(() => {
    const open = !!document.querySelector(MODAL);
    if (open === modalOpen) return;
    modalOpen = open;
    guide.scroll();
    layer.style.visibility = open ? "hidden" : "";
    sync();
  });
  observer.observe(document.body, { childList: true, subtree: true });

  const listeners = [
    [window, "pointerover", guide.hover],
    [window, "click", guide.activate],
    [window, "resize", guide.scroll],
    [window, "mousemove", onMouseMove],
    [window, "mousedown", onMouseDown],
    [window, "mouseup", onMouseUp],
    [window, "pointerdown", onPointerDown],
    [window, "pointerup", onPointerUp],
    [window, "pointercancel", onPointerCancel],
    [window, "scroll", onScroll],
    [window, "resize", onResize],
    [document, "mouseout", onMouseOut],
    [document, "visibilitychange", sync],
  ];
  if (window.visualViewport) listeners.push([window.visualViewport, "resize", onResize]);
  listeners.forEach(([node, type, fn]) => node.addEventListener(type, fn, { passive: true }));
  sync();

  return () => {
    stop();
    observer.disconnect();
    guide.clear();
    listeners.forEach(([node, type, fn]) => node.removeEventListener(type, fn));
  };
}

const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (onChange) => {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

export default function Mascot() {
  const layerRef = useRef(null);
  const reduced = useSyncExternalStore(subscribeMotion, () => window.matchMedia(motionQuery).matches);

  useEffect(() => {
    if (reduced || !layerRef.current) return undefined;
    return startMascot(layerRef.current);
  }, [reduced]);

  if (reduced) return null;

  return (
    <div ref={layerRef} className="mascot-layer" aria-hidden="true">
      <svg className="mascot-cord" focusable="false"><path className="mascot-thread" /><path className="mascot-lasso" /></svg>
      <span className="mo-word" /><span className="mo-letter" />
      <span className="mascot-speech" />
      <div className="mascot">
        <svg width="64" height="84" viewBox="0 0 128 168" focusable="false">
          <g data-j="swing">
            <g data-j="squash" style={origin(64, 162)}>
              <g data-j="flip" style={origin(64, 0)}>
                <g className="mascot-outline">
                  <Figure />
                </g>
                <g>
                  <Figure />
                </g>
              </g>
            </g>
          </g>
          <g className="mascot-stars" fill="#facc15" style={{ opacity: 0 }}>
            {[0, 1, 2].map((i) => (
              <path key={i} d="M64 8l2.2 4.6l5 .7l-3.6 3.5l.9 5l-4.5-2.4l-4.5 2.4l.9-5l-3.6-3.5l5-.7Z" />
            ))}
          </g>
        </svg>
      </div>
      {GLYPHS.map((glyph) => (
        <span key={glyph} className="mascot-glyph">
          {glyph}
        </span>
      ))}
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="mascot-dust" />
      ))}
      <span className="mascot-ring" />
      <span className="mascot-pulse" />
      <span className="mascot-safe" />
    </div>
  );
}
