const sections = {
  hero: "Hi! I’m Mini Mo. I’ll show you around.",
  about: "That’s the full-size version of me!",
  services: "Need a store or an API? Take a peek.",
  skills: "Pick a filter. I like Backend!",
  education: "You can open the certificates here.",
  experience: "Here’s where I got my hands dirty.",
  projects: "Try the arrows to see what I built.",
  contact: "Got an idea? Let’s talk!"
};

const actions = [
  ['a[data-cv]', "My CV! Want a copy?", "Wait! You forgot my CV!", "Thanks for taking a look!"],
  ['a[href="#projects"]', "Let me show you my work!", "One project? Just one?", "Here we go!"],
  ['a[href="#contact"],a[href^="mailto:"],a[href*="wa.me"]', "Say hi! I’m all ears.", "Aw, leaving so soon?", "Talk soon!"],
  ['a[href*="github.com"]', "Want to see the code?", "But the code’s right here!", "Happy exploring!"],
  ['#projects button[title$="Project"]', "Ready for another build?", "", "Check this one out!"],
  ['#education a', "Let’s see that certificate.", "", "There it is!"]
];

export function createGuide(layer, touch) {
  const bubble = layer.querySelector(".mascot-speech");
  const thread = layer.querySelector(".mascot-thread");
  const visited = new Set();
  let hovered, entered, invited, lastPull = -Infinity;
  let sectionAt = performance.now() + 1600;
  let cue = null;

  function clear() {
    cue?.element?.classList.remove("mo-invite");
    cue = null;
    bubble.removeAttribute("data-mood");
    thread.style.opacity = "0";
  }

  function speak(text, mood, element, now) {
    clear();
    const rect = element?.getBoundingClientRect();
    cue = { mood, element, start: now, until: now + (mood === "pull" ? 1900 : 2450),
      x: rect && rect.left + rect.width / 2, y: rect && rect.top + rect.height / 2 };
    if (mood === "pull") element.classList.add("mo-invite");
    bubble.textContent = text;
    bubble.dataset.mood = mood;
  }

  function hover(event) {
    if (touch || event.pointerType === "touch") return;
    const el = event.target.closest?.("a,button");
    if (el === hovered) return;
    const now = performance.now();
    if (invited?.[2] && !el && now - entered > 460 && now - lastPull > 9000) {
      speak(invited[2], "pull", hovered, now);
      lastPull = now;
    }
    hovered = el;
    entered = now;
    invited = null;
    if (el && cue?.mood === "pull") {
      if (el === cue.element) {
        speak("You came back!", "happy", el, now);
        invited = [];
      } else clear();
    }
  }

  function activate(event) {
    const el = event.target.closest?.("a,button");
    if (!el) return;
    invited = [];
    const action = actions.find(([selector]) => el.matches(selector));
    const line = el.matches("#skills button") ? (el.textContent === "All" ? "The whole toolbox!" : el.textContent + " it is!") : action?.[3];
    if (line) speak(line, "happy", el, performance.now());
    else clear();
  }

  let lastWord = -Infinity;
  function read(hit, now) {
    if (hit.node.parentElement?.closest("a,button") || cue?.mood === "pull") return;
    if (!touch && now - lastWord < 1600) return;
    const word = hit.word.replace(/^[,;:!?()]+|[,;:!?()]+$/g, "").slice(0, 22);
    const lines = [
      [/React|Angular/i, "That’s the front end!"],
      [/SQL|Mongo|database/i, "Where the data lives!"],
      [/API|backend|server|Node|NET/i, "Behind the scenes!"],
      [/Diaa|Mohamed|Samy/i, "Hey, that’s me!"],
      [/security|OWASP/i, "Lock it down!"],
      [/project|portfolio/i, "Want to see what I built?"]
    ];
    const line = lines.find(([pattern]) => pattern.test(word))?.[1];
    const text = line || (touch ? "Caught “" + hit.letter + "”!" : "“" + (word || hit.letter) + "” — got it!");
    speak(text, "read", null, now);
    cue.until = now + 1300;
    lastWord = now;
  }

  function scroll() {
    hovered = invited = null;
    sectionAt = performance.now() + 540;
    if (cue) clear();
  }

  function update(now, busy) {
    if (cue && now >= cue.until) clear();
    if (hovered && !invited && now - entered > 240) {
      invited = actions.find(([selector]) => hovered.matches(selector)) || [];
      if (invited[1]) speak(invited[1], "point", hovered, now);
    }
    if (now >= sectionAt && !busy) {
      sectionAt = Infinity;
      const middle = innerHeight * 0.49;
      const section = [...document.querySelectorAll("section[id]")].find(el => {
        const box = el.getBoundingClientRect();
        return box.top <= middle && box.bottom > middle;
      });
      if (section && sections[section.id] && !cue) {
        const cv = touch && section.querySelector(actions[0][0]);
        const rect = cv && cv.getBoundingClientRect();
        if (rect && !visited.has("cv") && rect.top > 76 && rect.bottom < innerHeight - 96) {
          visited.add("cv");
          speak("Open my CV to read or save it.", "point", cv, now);
        } else if (!visited.has(section.id)) {
          speak(sections[section.id], "talk", null, now);
        }
        visited.add(section.id);
      }
    }
    return cue;
  }

  function draw(s, mouse, width, scale, now) {
    if (!cue) return;
    const side = s.x < width / 2 ? 1 : -1;
    const x = Math.max(8, Math.min(width - 194, s.x + (side > 0 ? 32 : -218)));
    const narrow = width < 460 && s.x > width - 226 && s.x < 226;
    const y = Math.max(76, s.y - 65 * scale - (narrow ? 82 : 25));
    bubble.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    bubble.dataset.side = side > 0 ? "right" : "left";
    if (cue.mood !== "pull" || !mouse.inside) return;
    const handX = s.x + s.face * 20 * scale;
    const handY = s.y - 47 * scale;
    const bend = 0.26 + 0.12 * Math.sin((now - cue.start) * 0.012);
    const midX = (handX + mouse.x) / 2;
    const midY = (handY + mouse.y) / 2;
    thread.setAttribute("d", "M" + handX + " " + handY + " Q" +
      (midX + (cue.x - midX) * bend) + " " + (midY + (cue.y - midY) * bend) + " " + mouse.x + " " + mouse.y);
    thread.style.opacity = "0.8";
  }

  return { read, hover, activate, scroll, update, draw, clear };
}
