// CHANNEL 17 — Yellow Brick Rebuild 1
// CPR active. Ground Zero continuation. No redesign. Surgical timing + heart asset wiring.

const fill = document.getElementById("fill");
const percent = document.getElementById("percent");
const turtle = document.getElementById("turtle");

const virusLayer = document.getElementById("virusLayer");
const loader = document.getElementById("loader");
const loaderScene = document.getElementById("loaderScene");
const signalNode = document.getElementById("signalNode");
const outerSymbol = document.getElementById("outerSymbol");
const innerSymbol = document.getElementById("innerSymbol");
const maze = document.getElementById("maze");
const home = document.getElementById("home");
const idleMaze = document.getElementById("idleMaze");
const signalGhost = document.getElementById("signalGhost");
const motionField = document.getElementById("motionField");
const engagementField = document.getElementById("engagementField");
const profileField = document.getElementById("profileField");
const impactField = document.getElementById("impactField");
const checkGenerals = document.getElementById("checkGenerals");
const carlProfile = document.getElementById("carlProfile");
const carlCard = document.getElementById("carlCard");
const carlClose = document.getElementById("carlClose");
const carlPhotosButton = document.getElementById("carlPhotosButton");
const carlPhotoModal = document.getElementById("carlPhotoModal");
const carlPhotoClose = document.getElementById("carlPhotoClose");
const carlPhotoLarge = document.getElementById("carlPhotoLarge");
const carlPhotoCaption = document.getElementById("carlPhotoCaption");
const hiveWound = document.getElementById("hiveWound");
const carlProfilePortal = document.getElementById("carlProfilePortal");
const hiveCarlFile = document.getElementById("hiveCarlFile");
const hiveClose = document.getElementById("hiveClose");
const survivorChalk = document.getElementById("survivorChalk");
const takeCampTest = document.getElementById("takeCampTest");
const campTestModal = document.getElementById("campTestModal");
const campTestClose = document.getElementById("campTestClose");
const campResult = document.getElementById("campResult");
const expandTestimonials = document.getElementById("expandTestimonials");
const jinxShadowFrequency = document.getElementById("jinxShadowFrequency");
const jinxCardOverlay = document.getElementById("jinxCardOverlay");
const jinxCardClose = document.getElementById("jinxCardClose");
let poemNoteOverlay = null;
let frequencyBleedActive = false;
let frequencyBleedAnimations = [];
let frequencyBleedRunToken = 0;
let frequencyBleedScar = null;

let progress = 0;
let state = "normal";
let completed = false;
let noticed = false;
let hidden = false;
let breached = false;
let ghosted = false;
let burning = false;
let generals = false;
let loaderCoverageDone = false;
let symbolBattleStarted = false;

let frankSeen = false;
let wrenSeen = false;
let carlSeen = false;
let carlTriggered = false;
let carlOpened = false;
let carlRrodActiveUntil = 0;
let hiveWaveStarted = false;
let deadHeartReleased = false;
let heartSmokeStarted = false;
let heartSmokeSpawnCount = 0;
let frankDutyStarted = false;
let frankDutyFramesPlayed = false;
let secretFlameReleased = false;
let snowflakeReleased = false;
let woundPulseTimer = null;
let hiveWoundUsed = false;
let jinxFrequencyTimer = null;
let jinxFrequencyClearTimer = null;
let jinxFrequencyArmed = false;
let jinxFrequencyUsed = false;
let founderWindowClosed = false;

let profileTimer = null;
let engageTimer = null;
let slashTimer = null;
let profileCount = 0;
let engageCount = 0;
const AVATAR_SIZE = 72;
const HEART_GREY = "heart.grey.PNG";

// FOREMAN MODE — LOADER FADE-IN ONLY.
// Screen starts black/quiet, then the loader scene fades in before progress begins.
const LOADER_BOOT_DELAY_MS = 780;
const LOADER_FADE_IN_MS = 1680;
let loaderBootComplete = false;

const homieFrame = document.getElementById("homieFrame");
const homieFx = document.getElementById("homieFx");
const homieDoor = document.getElementById("homieDoor");

let homieWalkTimer = null;
let homieWalkPhase = 0;
let homieFxTimer = null;
let homieShiverUntil = 0;
let homieFxStep = 0;

function setHomieFrame(src) {
  if (homieFrame && homieFrame.getAttribute("src") !== src) homieFrame.setAttribute("src", src);
}

function setHomieFx(src = "") {
  if (!homieFx) return;
  if (!src) {
    homieFx.removeAttribute("src");
    homieFx.classList.remove("active");
    return;
  }
  if (homieFx.getAttribute("src") !== src) homieFx.setAttribute("src", src);
  homieFx.classList.add("active");
}

function stopHomieFx() {
  if (homieFxTimer) clearTimeout(homieFxTimer);
  homieFxTimer = null;
  homieFxStep = 0;
  setHomieFx("");
}

function startHomieShiver() {
  stopHomieFx();
  if (!homieFx) return;

  const shiver = ["LH.PixelShiver.A.png", "LH.PixelShiver.B.png"];

  const tick = () => {
    setHomieFx(shiver[homieFxStep % shiver.length]);
    homieFx.classList.add("shiver");
    homieFxStep += 1;
    homieFxTimer = setTimeout(tick, 82);
  };

  tick();
}

function startPanicStrips() {
  stopHomieFx();

  // ABRACADABRA, MOTHERFUCKER:
  // authored digital crisis — deliberately NOT alphabetical and NOT random.
  const panic = [
    "A","B","C","A","D","B","C","D","A","D","B","C","A","A","B","A",
    "D","C","B","D","A","C","A","B","D","B","C","A"
  ];
  const holds = [58,44,67,39,52,43,61,37,48,64,41,55,36,72,45,38];

  const tick = () => {
    const letter = panic[homieFxStep % panic.length];
    setHomieFx(`LH.SpeedLines.${letter}.png`);
    const hold = holds[homieFxStep % holds.length];
    homieFxStep += 1;
    homieFxTimer = setTimeout(tick, hold);
  };
  tick();
}

function startHomieWalk() {
  if (homieWalkTimer) clearInterval(homieWalkTimer);
  homieWalkPhase = 0;
  setHomieFrame("LH.Walk.A.png");
  homieWalkTimer = setInterval(() => {
    if (!turtle?.classList.contains("walk")) {
      clearInterval(homieWalkTimer);
      homieWalkTimer = null;
      return;
    }
    homieWalkPhase ^= 1;
    setHomieFrame(homieWalkPhase ? "LH.Walk.B.png" : "LH.Walk.A.png");
  }, 430);
}

if (loaderScene) {
  loaderScene.classList.add("booting-in");
  setHomieFrame("LH.Shell.png");
  setTimeout(() => loaderScene.classList.add("boot-visible"), LOADER_BOOT_DELAY_MS);

  const shellBreathAt = LOADER_BOOT_DELAY_MS + LOADER_FADE_IN_MS + 520;

  // Head alone: wake up, look, realize.
  setTimeout(() => setHomieFrame("LH.Shell.Head.png"), shellBreathAt);

  // Appendages appear. Do not walk yet.
  setTimeout(() => setHomieFrame("LH.Walk.A.png"), shellBreathAt + 720);

  // Bearings found: mechanical walk begins.
  setTimeout(() => {
    turtle?.classList.add("walk");
    startHomieWalk();
  }, shellBreathAt + 1320);

  // Let the walk exist before 1% and progression wake up.
  setTimeout(() => {
    loaderScene.classList.add("homie-awake");
    setProgress(1);
    loaderBootComplete = true;
  }, shellBreathAt + 2050);
} else {
  loaderBootComplete = true;
}
const AVATAR_HALF = AVATAR_SIZE / 2;
const frankFrames = [
  "blue.frank0.PNG",
  "blue.frank1.PNG",
  "blue.frank2.PNG",
  "blue.frank3.PNG",
  "blue.frank4.PNG",
  "blue.frank5.PNG",
  "blue.frank6.PNG"
];
let activeFrankStack = [];


const RED_POEM_STANZAS = [
  ["Walked into your office,", "saw the fire in your hair.", "Bright red like a warning", "but I didn’t even care."],
  ["You sat at that desk,", "whole room shifted tone.", "Like I stepped into a palace", "that was never my own."],
  ["You looked up for a second.", "I was caught in the frame.", "Started callin’ you Jasmine...", "just didn’t say it by name."],
  ["It was a joke in my head.", "Started feeling surreal.", "Like there was a crown in my future...", "I might not have to steal."],
  ["Every visit turned a moment...", "into somethin’ more deep.", "I was buildin’ whole worlds...", "while you were talkin’ to me."],
  ["I had a carpet in my mind...", "Had a plan. Had a pace.", "I had a version of forever...", "each time I saw your face."],
  ["Never crossed any lines.", "I kept it cool. Kept it tight.", "But I felt somethin’ shift", "with you in my sight."],
  ["Thought the door might be open", "just a crack, just enough...", "Thought maybe. Just maybe,", "this was fairytale kind of stuff."],
  ["The silence got louder.", "You were driftin’ away.", "Conversations got shorter...", "A different look in your gaze."],
  ["Didn’t see it all happen.", "Never watched you choose him.", "Just held it inside", "while my walls were caving in..."],
  ["He was part of your story.", "I'm not even a page.", "Just a thought scribbled down,", "then quickly erased."],
  ["That’s the part I can’t get over...", "Missing this win.", "I never lost you to him.", "I just never got to begin."],
  ["Now I’m stuck with this palace...", "that I built in my head.", "Walkin’ down empty hallways,", "where the words went unsaid."],
  ["Scrabbling for a genie.", "My wish was never spoke.", "I feel like a punchline with no setup...", "just a half-finished joke."],
  ["I still picture your hair", "& how the light shaded those strands.", "When you smiled at me", "I thought fate had a plan."],
  ["Now it flickers like a memory", "that burns when I sleep.", "The crown I had imagined.", "The one I never could keep."]
];

const FREQUENCY_LINE_INDENTS = [0, 5, 2, 8, 1, 6, 3, 9, 2, 7, 4, 0, 6, 2, 8, 4];

const FREQUENCY_LINE_COMPOSITION = new Map([
  ["Walked into your office,", { size: 31.0, shift: 4 }],
  ["saw the fire in your hair.", { size: 27.0, shift: 34 }],
  ["Bright red like a warning", { size: 29.5, shift: 12 }],
  ["but I didn’t even care.", { size: 26.0, shift: 46 }],

  ["You sat at that desk,", { size: 31.0, shift: 20 }],
  ["whole room shifted tone.", { size: 27.5, shift: 2 }],
  ["Like I stepped into a palace", { size: 22.8, shift: 30 }],
  ["that was never my own.", { size: 25.5, shift: 6 }],

  ["You looked up for a second.", { size: 22.0, shift: 3 }],
  ["I was caught in the frame.", { size: 25.0, shift: 26 }],
  ["Started callin’ you Jasmine...", { size: 20.6, shift: 7 }],
  ["just didn’t say it by name.", { size: 22.0, shift: 38 }],

  ["It was a joke in my head.", { size: 25.5, shift: 8 }],
  ["Started feeling surreal.", { size: 27.0, shift: 42 }],
  ["Like there was a crown in my future...", { size: 18.3, shift: 1 }],
  ["I might not have to steal.", { size: 24.0, shift: 28 }],

  ["Every visit turned a moment...", { size: 21.0, shift: 13 }],
  ["into somethin’ more deep.", { size: 25.5, shift: 43 }],
  ["I was buildin’ whole worlds...", { size: 22.5, shift: 5 }],
  ["while you were talkin’ to me.", { size: 21.8, shift: 31 }],

  ["I had a carpet in my mind...", { size: 22.0, shift: 2 }],
  ["Had a plan. Had a pace.", { size: 27.5, shift: 48 }],
  ["I had a version of forever...", { size: 21.8, shift: 14 }],
  ["each time I saw your face.", { size: 24.5, shift: 37 }],

  ["Never crossed any lines.", { size: 27.5, shift: 3 }],
  ["I kept it cool. Kept it tight.", { size: 23.0, shift: 33 }],
  ["But I felt somethin’ shift", { size: 26.0, shift: 15 }],
  ["with you in my sight.", { size: 29.5, shift: 49 }],

  ["Thought the door might be open", { size: 19.2, shift: 1 }],
  ["just a crack, just enough...", { size: 22.5, shift: 28 }],
  ["Thought maybe. Just maybe,", { size: 24.0, shift: 7 }],
  ["this was fairytale kind of stuff.", { size: 18.2, shift: 35 }],

  ["The silence got louder.", { size: 28.0, shift: 10 }],
  ["You were driftin’ away.", { size: 24.5, shift: 45 }],
  ["Conversations got shorter...", { size: 21.5, shift: 3 }],
  ["A different look in your gaze.", { size: 20.5, shift: 29 }],

  ["Didn’t see it all happen.", { size: 25.5, shift: 22 }],
  ["Never watched you choose him.", { size: 21.5, shift: 1 }],
  ["Just held it inside", { size: 31.0, shift: 52 }],
  ["while my walls were caving in...", { size: 19.0, shift: 13 }],

  ["He was part of your story.", { size: 24.0, shift: 4 }],
  ["I'm not even a page.", { size: 28.0, shift: 41 }],
  ["Just a thought scribbled down,", { size: 21.5, shift: 16 }],
  ["then quickly erased.", { size: 29.0, shift: 50 }],

  ["That’s the part I can’t get over...", { size: 18.5, shift: 5 }],
  ["Missing this win.", { size: 32.0, shift: 36 }],
  ["I never lost you to him.", { size: 23.5, shift: 11 }],
  ["I just never got to begin.", { size: 22.0, shift: 44 }],

  ["Now I’m stuck with this palace...", { size: 18.2, shift: 2 }],
  ["that I built in my head.", { size: 25.0, shift: 34 }],
  ["Walkin’ down empty hallways,", { size: 20.5, shift: 8 }],
  ["where the words went unsaid.", { size: 19.3, shift: 42 }],

  ["Scrabbling for a genie.", { size: 25.0, shift: 18 }],
  ["My wish was never spoke.", { size: 24.5, shift: 3 }],
  ["I feel like a punchline with no setup...", { size: 17.6, shift: 26 }],
  ["just a half-finished joke.", { size: 24.5, shift: 47 }],

  ["I still picture your hair", { size: 27.5, shift: 5 }],
  ["& how the light shaded those strands.", { size: 18.4, shift: 31 }],
  ["When you smiled at me", { size: 29.0, shift: 17 }],
  ["I thought fate had a plan.", { size: 23.0, shift: 46 }],

  ["Now it flickers like a memory", { size: 20.0, shift: 3 }],
  ["that burns when I sleep.", { size: 27.0, shift: 38 }],
  ["The crown I had imagined.", { size: 22.5, shift: 11 }],
  ["The one I never could keep.", { size: 21.0, shift: 43 }]
]);

function ensurePoemNoteOverlay() {
  document.getElementById("poemNoteOverlay")?.remove();

  poemNoteOverlay = document.createElement("aside");
  poemNoteOverlay.className = "frequency-bleed-overlay";
  poemNoteOverlay.id = "poemNoteOverlay";
  poemNoteOverlay.setAttribute("aria-hidden", "true");
  poemNoteOverlay.innerHTML = `
    <div class="frequency-impact" aria-hidden="true"></div>
    <div class="frequency-takeover" aria-hidden="true">
      <div class="frequency-static frequency-static-a"></div>
      <div class="frequency-static frequency-static-b"></div>
      <div class="frequency-rip frequency-rip-one"></div>
      <div class="frequency-rip frequency-rip-two"></div>
      <div class="frequency-flash"></div>
      <div class="frequency-warning"><strong>DANGER</strong><span>SIGNAL HIJACK IN PROGRESS</span></div>
    </div>
    <section class="frequency-journal" role="dialog" aria-modal="true" aria-label="Red poem">
      <button class="frequency-close" type="button" aria-label="close private signal">×</button>
      <div class="frequency-scroll-journal">
        <div class="frequency-page">
          <div class="frequency-title" aria-label="Red"></div>
          <div class="frequency-poem" aria-live="off"></div>
        </div>
      </div>
    </section>
  `;

  poemNoteOverlay.querySelector(".frequency-close")?.addEventListener("click", closePoemNote);
  document.body.appendChild(poemNoteOverlay);
  return poemNoteOverlay;
}

function sleepFrequency(ms, token) {
  return new Promise(resolve => window.setTimeout(() => resolve(token === frequencyBleedRunToken), ms));
}

function pauseWorldForFrequencyBleed() {
  frequencyBleedAnimations = [];
  try {
    const animations = typeof document.getAnimations === "function" ? document.getAnimations() : [];
    frequencyBleedAnimations = animations.filter(animation => {
      if (!animation || animation.playState !== "running") return false;
      const target = animation.effect && animation.effect.target;
      return !(target && target.closest && target.closest("#poemNoteOverlay"));
    });
    frequencyBleedAnimations.forEach(animation => {
      try { animation.pause(); } catch (error) { /* Safari safety. */ }
    });
  } catch (error) {
    frequencyBleedAnimations = [];
  }
  document.documentElement.classList.add("frequency-bleed-active");
}

function resumeWorldAfterFrequencyBleed() {
  document.documentElement.classList.remove("frequency-bleed-active");
  frequencyBleedAnimations.forEach(animation => {
    try { animation.play(); } catch (error) { /* Safari safety. */ }
  });
  frequencyBleedAnimations = [];
}

function placeFrequencyBleedScar(rect) {
  const stainField = document.getElementById("engagementField");
  if (!rect || !stainField) return;

  frequencyBleedScar?.remove();

  const fieldRect = stainField.getBoundingClientRect();
  frequencyBleedScar = document.createElement("span");
  frequencyBleedScar.className = "frequency-bleed-scar";
  frequencyBleedScar.setAttribute("aria-hidden", "true");
  frequencyBleedScar.innerHTML = `
    <i class="frequency-scar-core"></i>
    <i class="frequency-scar-fleck frequency-scar-fleck-a"></i>
    <i class="frequency-scar-fleck frequency-scar-fleck-b"></i>
  `;
  frequencyBleedScar.style.left = `${rect.left + rect.width / 2 - fieldRect.left}px`;
  frequencyBleedScar.style.top = `${rect.top + rect.height / 2 - fieldRect.top}px`;

  // First child keeps the permanent heat stain behind every current and future floater.
  stainField.insertBefore(frequencyBleedScar, stainField.firstChild);
}

function createSpellLine(text, className = "frequency-spell-line") {
  const line = document.createElement("div");
  line.className = className;
  line.setAttribute("aria-label", text);

  const characters = [...text];
  const wordStarts = [];

  characters.forEach((character, index) => {
    const glyph = document.createElement("span");
    const isSpace = character === " ";
    glyph.className = isSpace ? "frequency-spell-space" : "frequency-spell-glyph";
    glyph.textContent = isSpace ? "\u00a0" : character;
    if (!isSpace) glyph.dataset.glyph = character;

    const seed = character.charCodeAt(0) + index * 37;
    glyph.style.setProperty("--glyph-tilt", `${((seed % 11) - 5) * 0.24}deg`);
    glyph.style.setProperty("--glyph-lift", `${((seed % 7) - 3) * 0.38}px`);
    glyph.style.setProperty("--glyph-scale-x", `${0.94 + (seed % 9) * 0.012}`);
    glyph.style.setProperty("--glyph-scale-y", `${0.96 + (seed % 7) * 0.012}`);
    glyph.style.setProperty("--glyph-size-factor", "1");
    glyph.style.setProperty("--glyph-scorch", `${0.72 + (seed % 5) * 0.07}`);
    glyph.style.setProperty("--fissure-x", `${28 + (seed % 44)}%`);
    glyph.style.setProperty("--fissure-width", `${8 + (seed % 13)}%`);
    glyph.style.setProperty("--ember-delay", `${(seed % 7) * 22}ms`);
    glyph.style.setProperty("--ember-drift", `${((seed % 9) - 4) * 0.34}px`);

    if (!isSpace && (index === 0 || characters[index - 1] === " ")) {
      wordStarts.push(index);
    }

    line.appendChild(glyph);
  });

  if (className === "frequency-spell-line") {
    const glyphs = [...line.children];
    const signature = [...text].reduce(
      (total, character, index) => total + character.charCodeAt(0) * (index + 11),
      text.length * 97
    );

    /*
      Organic journal emphasis: occasional word openings swell because of the
      line's own deterministic rhythm. No specific poem word is hard-coded.
      Reopening the journal produces the same handwriting every time.
    */
    const candidates = wordStarts.filter((index, candidateIndex) => {
      if (text.length >= 38 && candidateIndex > 0) return false;
      return /[A-Za-zÀ-ÿ&]/.test(characters[index] || "");
    });

    let emphasisCount = 0;
    if (candidates.length && signature % 5 <= 1) emphasisCount = 1;
    if (candidates.length >= 4 && text.length <= 31 && signature % 19 === 0) emphasisCount = 2;

    const chosen = [];
    for (let pick = 0; pick < emphasisCount; pick += 1) {
      const candidateIndex = (signature + pick * 7) % candidates.length;
      const characterIndex = candidates[candidateIndex];
      if (!chosen.includes(characterIndex)) chosen.push(characterIndex);
    }

    chosen.forEach((characterIndex, emphasisIndex) => {
      const glyph = glyphs[characterIndex];
      if (!glyph) return;

      const longLinePenalty = text.length >= 34 ? 0.16 : text.length >= 28 ? 0.08 : 0;
      const composition = FREQUENCY_LINE_COMPOSITION.get(text);
      const manualSmallPenalty = composition && composition.size <= 20.5 ? 0.18 : 0;
      const factor = Math.max(
        1.16,
        1.43 + ((signature + characterIndex * 13 + emphasisIndex * 17) % 25) / 100 - longLinePenalty - manualSmallPenalty
      );

      glyph.style.setProperty("--glyph-size-factor", factor.toFixed(2));
      glyph.style.setProperty("--glyph-lift", `${-1.4 - ((signature + characterIndex) % 6) * 0.34}px`);
      glyph.classList.add("frequency-emphasis-glyph", "frequency-organic-initial");
    });

    line.dataset.rhythm = String(signature % 9);
  }

  return line;
}

async function writeSpellLine(line, token, options = {}) {
  if (token !== frequencyBleedRunToken || !line?.isConnected) return false;

  const glyphs = [...line.querySelectorAll(".frequency-spell-glyph")];
  const baseDelay = options.msPerCharacter || 135;

  for (let index = 0; index < glyphs.length; index += 1) {
    if (token !== frequencyBleedRunToken || !line.isConnected) return false;

    const glyph = glyphs[index];
    const character = glyph.textContent || "";
    const duration = Math.max(150, baseDelay + ((index * 29 + character.charCodeAt(0) * 7) % 90));

    glyph.style.setProperty("--glyph-duration", `${duration}ms`);
    glyph.classList.add("spell-writing");

    if (!await sleepFrequency(Math.max(68, duration * 0.52), token)) return false;
    glyph.classList.add("spell-written");

    const punctuationPause = /[.!?…,]/.test(character) ? 120 : 0;
    if (!await sleepFrequency(34 + ((index * 17) % 42) + punctuationPause, token)) return false;
  }

  return true;
}

function fitFrequencyLineToScreen(line, stanzaIndex, lineIndex) {
  if (!line?.isConnected) return;

  const page = line.closest(".frequency-page");
  const pageRect = page?.getBoundingClientRect();
  const pageStyle = page ? getComputedStyle(page) : null;
  const pagePaddingLeft = Number.parseFloat(pageStyle?.paddingLeft || "0") || 0;
  const pagePaddingRight = Number.parseFloat(pageStyle?.paddingRight || "0") || 0;
  const breathingRoom = 7;
  const safeLeft = (pageRect?.left || 0) + pagePaddingLeft + breathingRoom;
  const safeRight = (pageRect?.right || window.innerWidth) - pagePaddingRight - breathingRoom;
  const availableWidth = Math.max(180, safeRight - safeLeft);
  const text = line.getAttribute("aria-label") || line.textContent || "";
  const characterCount = [...text].length;
  const rhythm = Number.parseInt(line.dataset.rhythm || "0", 10);
  const isSignature = Boolean(line.closest(".frequency-signature"));
  const composition = FREQUENCY_LINE_COMPOSITION.get(text) || null;

  let fontSize;
  if (characterCount <= 15) fontSize = 35.5;
  else if (characterCount <= 20) fontSize = 31.5;
  else if (characterCount <= 25) fontSize = 28;
  else if (characterCount <= 30) fontSize = 25;
  else if (characterCount <= 35) fontSize = 22;
  else if (characterCount <= 40) fontSize = 19.5;
  else fontSize = 17.75;

  if (isSignature) {
    fontSize = 27;
  } else if (composition) {
    fontSize = composition.size;
  } else {
    const sizePulse = [1.08, .94, 1.01, .90, 1.05, .96, 1.11, .92, 1.00];
    fontSize *= sizePulse[(rhythm + stanzaIndex + lineIndex) % sizePulse.length];
  }

  line.style.setProperty("--line-font-size", `${fontSize.toFixed(2)}px`);

  line.dataset.fontTier =
    characterCount <= 15 ? "xxl" :
    characterCount <= 20 ? "xl" :
    characterCount <= 25 ? "lg" :
    characterCount <= 30 ? "md" :
    characterCount <= 35 ? "sm" :
    characterCount <= 40 ? "xs" : "xxs";

  if (isSignature) {
    line.style.marginLeft = "auto";
    line.style.marginRight = "0px";
  } else {
    const lineShiftPattern = [
      2, 36, 13, 50,
      24, 6, 43, 17,
      31, 9, 54, 21,
      14, 40, 1, 28
    ];
    const patternIndex = (stanzaIndex * 4 + lineIndex + rhythm) % lineShiftPattern.length;
    let desiredShift = composition ? composition.shift : lineShiftPattern[patternIndex];

    if (!composition) {
      if (characterCount >= 41) desiredShift *= .04;
      else if (characterCount >= 36) desiredShift *= .14;
      else if (characterCount >= 31) desiredShift *= .32;
      else if (characterCount >= 27) desiredShift *= .58;
    }

    line.style.marginLeft = `${Math.round(desiredShift)}px`;
    line.style.marginRight = "0px";
  }

  const getVisibleBounds = () => {
    const glyphs = [...line.querySelectorAll(".frequency-spell-glyph, .frequency-spell-space")];
    if (!glyphs.length) return line.getBoundingClientRect();

    const rects = glyphs
      .map(glyph => glyph.getBoundingClientRect())
      .filter(rect => rect.width > 0 || rect.height > 0);

    if (!rects.length) return line.getBoundingClientRect();

    return {
      left: Math.min(...rects.map(rect => rect.left)),
      right: Math.max(...rects.map(rect => rect.right)),
      top: Math.min(...rects.map(rect => rect.top)),
      bottom: Math.max(...rects.map(rect => rect.bottom)),
      width: Math.max(...rects.map(rect => rect.right)) - Math.min(...rects.map(rect => rect.left)),
      height: Math.max(...rects.map(rect => rect.bottom)) - Math.min(...rects.map(rect => rect.top))
    };
  };

  const measureAndFit = () => {
    if (!line.isConnected) return;

    let currentSize = Number.parseFloat(getComputedStyle(line).fontSize) || fontSize;

    for (let pass = 0; pass < 12; pass += 1) {
      let bounds = getVisibleBounds();
      const leftOverflow = safeLeft - bounds.left;
      const rightOverflow = bounds.right - safeRight;
      const tooWide = bounds.width > availableWidth;

      if (leftOverflow <= 0 && rightOverflow <= 0 && !tooWide) break;

      if (isSignature) {
        if (rightOverflow > 0) {
          const marginRight = Number.parseFloat(line.style.marginRight) || 0;
          line.style.marginRight = `${marginRight + rightOverflow + 3}px`;
        }
      } else {
        if (rightOverflow > 0) {
          const marginLeft = Number.parseFloat(line.style.marginLeft) || 0;
          const removableShift = Math.min(marginLeft, rightOverflow + 4);
          line.style.marginLeft = `${Math.max(0, marginLeft - removableShift)}px`;
        }

        bounds = getVisibleBounds();
        if (bounds.left < safeLeft) {
          const marginLeft = Number.parseFloat(line.style.marginLeft) || 0;
          line.style.marginLeft = `${marginLeft + (safeLeft - bounds.left) + 3}px`;
        }
      }

      bounds = getVisibleBounds();
      const stillOutside = bounds.left < safeLeft || bounds.right > safeRight || bounds.width > availableWidth;

      if (stillOutside) {
        const widthRatio = availableWidth / Math.max(bounds.width, 1);
        const nextSize = Math.max(13.75, currentSize * Math.min(.96, widthRatio * .965));
        if (Math.abs(nextSize - currentSize) < .08) break;
        currentSize = nextSize;
        line.style.setProperty("--line-font-size", `${nextSize.toFixed(2)}px`);
      }
    }
  };

  measureAndFit();
  requestAnimationFrame(measureAndFit);
  window.setTimeout(measureAndFit, 90);
  window.setTimeout(measureAndFit, 260);
  window.setTimeout(measureAndFit, 520);
}

async function appendFrequencyStanza(poem, lines, stanzaIndex, token) {
  const stanza = document.createElement("section");
  stanza.className = "frequency-stanza";
  stanza.style.marginLeft = "0";
  const stanzaTilts = [-.42, .18, -.12, .36, -.28, .08, .31, -.20];
  const stanzaGaps = [0, 7, -2, 11, 3, 14, -1, 8];
  stanza.style.setProperty("--stanza-tilt", `${stanzaTilts[stanzaIndex % stanzaTilts.length]}deg`);
  stanza.style.setProperty("--stanza-extra-gap", `${stanzaGaps[stanzaIndex % stanzaGaps.length]}px`);
  poem.appendChild(stanza);

  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
    const text = lines[lineIndex];
    const line = createSpellLine(text);
    stanza.appendChild(line);

    fitFrequencyLineToScreen(line, stanzaIndex, lineIndex);
    requestAnimationFrame(() => fitFrequencyLineToScreen(line, stanzaIndex, lineIndex));

    if (!await writeSpellLine(line, token, { msPerCharacter: 128 })) return false;

    // Re-measure after the glyph transforms become visible. This is the real
    // rendered width on iPhone and prevents late right-edge clipping.
    fitFrequencyLineToScreen(line, stanzaIndex, lineIndex);

    if (!await sleepFrequency(145 + ((stanzaIndex + lineIndex) % 3) * 52, token)) return false;
  }

  return true;
}

async function runFrequencyBleedWriting(token) {
  const overlay = poemNoteOverlay;
  if (!overlay) return;

  const titleHost = overlay.querySelector(".frequency-title");
  const poem = overlay.querySelector(".frequency-poem");
  if (!titleHost || !poem) return;

  // Let the hacked signal die completely before Jinx answers from inside the dark.
  if (!await sleepFrequency(2050, token)) return;
  overlay.classList.add("journal-live", "journal-breathing");

  // The title is its own ritual: darkness, RED, then one held breath before the poem.
  const title = createSpellLine("Red", "frequency-spell-title");
  titleHost.appendChild(title);
  if (!await sleepFrequency(520, token)) return;
  title.classList.add("title-awake");
  if (!await writeSpellLine(title, token, { msPerCharacter: 360 })) return;
  title.classList.add("title-sealed");
  if (!await sleepFrequency(1250, token)) return;
  overlay.classList.add("poem-awake");

  for (let stanzaIndex = 0; stanzaIndex < RED_POEM_STANZAS.length; stanzaIndex += 1) {
    if (!await appendFrequencyStanza(poem, RED_POEM_STANZAS[stanzaIndex], stanzaIndex, token)) return;
    if (!await sleepFrequency(430 + (stanzaIndex % 4) * 90, token)) return;
  }

  const signatureWrap = document.createElement("section");
  signatureWrap.className = "frequency-signature";
  const signature = createSpellLine("-Jinx");
  signatureWrap.appendChild(signature);
  poem.appendChild(signatureWrap);
  if (!await writeSpellLine(signature, token, { msPerCharacter: 148 })) return;
  fitFrequencyLineToScreen(signature, RED_POEM_STANZAS.length, 0);

  overlay.classList.add("frequency-message-sent");
  if (!await sleepFrequency(7000, token)) return;
  if (token === frequencyBleedRunToken) closePoemNote();
}

function openPoemNote(flameNode) {
  if (frequencyBleedActive) return;

  frequencyBleedActive = true;
  frequencyBleedRunToken += 1;
  const token = frequencyBleedRunToken;
  const flameRect = flameNode?.isConnected ? flameNode.getBoundingClientRect() : null;
  const overlay = ensurePoemNoteOverlay();

  pauseWorldForFrequencyBleed();
  if (flameNode?.isConnected) flameNode.classList.add("frequency-overlap-hit");

  overlay.setAttribute("aria-hidden", "false");
  overlay.classList.add("open", "impact-live");

  window.setTimeout(() => {
    if (token !== frequencyBleedRunToken || !poemNoteOverlay) return;
    poemNoteOverlay.classList.add("takeover-live");
  }, 300);

  window.setTimeout(() => {
    if (token !== frequencyBleedRunToken || !poemNoteOverlay) return;
    poemNoteOverlay.classList.add("warning-live");
  }, 610);

  window.setTimeout(() => {
    if (token !== frequencyBleedRunToken || !poemNoteOverlay) return;
    poemNoteOverlay.classList.add("black-takeover");
  }, 1180);

  window.setTimeout(() => {
    if (flameNode?.isConnected) flameNode.remove();
    placeFrequencyBleedScar(flameRect);
  }, 1850);

  requestAnimationFrame(() => runFrequencyBleedWriting(token));
}

function closePoemNote() {
  if (!frequencyBleedActive) return;

  frequencyBleedRunToken += 1;
  frequencyBleedActive = false;

  if (poemNoteOverlay) {
    poemNoteOverlay.classList.add("frequency-closing");
    poemNoteOverlay.setAttribute("aria-hidden", "true");
    const closingOverlay = poemNoteOverlay;
    poemNoteOverlay = null;
    window.setTimeout(() => closingOverlay.remove(), 180);
  }

  resumeWorldAfterFrequencyBleed();
}


function openJinxCard() {
  if (!jinxCardOverlay) return;
  jinxCardOverlay.hidden = false;
  jinxCardOverlay.classList.add("open");
  jinxCardOverlay.setAttribute("aria-hidden", "false");
}

function closeJinxCard() {
  if (!jinxCardOverlay) return;
  jinxCardOverlay.classList.remove("open");
  jinxCardOverlay.setAttribute("aria-hidden", "true");
  window.setTimeout(() => {
    if (!jinxCardOverlay.classList.contains("open")) {
      jinxCardOverlay.hidden = true;
    }
  }, 190);
}

function hideJinxShadowFrequency() {
  if (!jinxShadowFrequency) return;
  jinxShadowFrequency.classList.remove("armed", "pulse-live");
  jinxShadowFrequency.setAttribute("aria-hidden", "true");
  jinxShadowFrequency.tabIndex = -1;
}

function consumeJinxShadowFrequency() {
  jinxFrequencyUsed = true;
  jinxFrequencyArmed = false;
  founderWindowClosed = true;

  if (jinxFrequencyTimer) {
    window.clearTimeout(jinxFrequencyTimer);
    jinxFrequencyTimer = null;
  }

  if (jinxFrequencyClearTimer) {
    window.clearTimeout(jinxFrequencyClearTimer);
    jinxFrequencyClearTimer = null;
  }

  hideJinxShadowFrequency();
}

function pulseJinxShadowFrequency() {
  if (!jinxShadowFrequency || !jinxFrequencyArmed || founderWindowClosed || jinxFrequencyUsed) return;

  jinxShadowFrequency.classList.add("pulse-live");
  jinxShadowFrequency.setAttribute("aria-hidden", "false");
  jinxShadowFrequency.tabIndex = 0;

  jinxFrequencyClearTimer = window.setTimeout(() => {
    consumeJinxShadowFrequency();
  }, 6800);
}

function armJinxShadowFrequency() {
  if (!jinxShadowFrequency || jinxFrequencyArmed || founderWindowClosed || jinxFrequencyUsed) return;

  jinxFrequencyArmed = true;
  jinxShadowFrequency.classList.add("armed");
  jinxShadowFrequency.setAttribute("aria-hidden", "true");
  jinxShadowFrequency.tabIndex = -1;

  jinxFrequencyTimer = window.setTimeout(() => {
    pulseJinxShadowFrequency();
  }, 520);
}

function closeFounderWindow() {
  consumeJinxShadowFrequency();
}

if (jinxShadowFrequency) {
  jinxShadowFrequency.addEventListener("click", () => {
    if (!jinxShadowFrequency.classList.contains("pulse-live")) return;
    consumeJinxShadowFrequency();
    openJinxCard();
  });

  jinxShadowFrequency.addEventListener("touchend", event => {
    if (!jinxShadowFrequency.classList.contains("pulse-live")) return;
    event.preventDefault();
    consumeJinxShadowFrequency();
    openJinxCard();
  }, { passive: false });
}

if (jinxCardClose) jinxCardClose.addEventListener("click", closeJinxCard);
if (jinxCardOverlay) {
  jinxCardOverlay.hidden = true;
  jinxCardOverlay.setAttribute("aria-hidden", "true");
  jinxCardOverlay.addEventListener("click", event => {
    if (event.target === jinxCardOverlay) closeJinxCard();
  });
}

document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeJinxCard();
});


const hiveAssets = [
  "Bot.Male.V1.PNG",
  "Bot.Male.V2.PNG",
  "Bot.Female.V1.PNG",
  "Bot.Female.V2.PNG",
  "Bot.Female.V3.PNG"
];

const normalAssets = [
  "Asset1.PNG",
  "Asset2.PNG",
  "Asset3.png",
  "Asset4.PNG",
  "Asset5.PNG",
  "Asset6.PNG",
  "Asset7.PNG",
  "Asset8.PNG",
  "Asset9.PNG",
  "Asset10.PNG",
  "Asset11.PNG",
  "Asset12.PNG",
  "Asset13.PNG",
  "Asset14.PNG",
  "Asset15.PNG",
  "Asset16.PNG",
  "Asset17.PNG",
  "Asset18.PNG",
  "Asset19.PNG",
  "Asset20.PNG",
  "Asset21.PNG",
  "Asset22.PNG",
  "Asset23.PNG",
  "Asset24.PNG"
];

const loaderTargets = [
  // Nine regular profiles bury the loader. Carl is the tenth and final far-left hit.
  { x: 44.2, y: 34.02, zone: "loader", cluster: "loader-mid-left" },
  { x: 73.4, y: 34.20, zone: "loader", cluster: "loader-far-right" },
  { x: 56.0, y: 34.08, zone: "loader", cluster: "loader-center" },
  { x: 66.2, y: 34.26, zone: "loader", cluster: "loader-right-mid" },
  { x: 36.8, y: 34.18, zone: "loader", cluster: "loader-left-safe" },
  { x: 61.4, y: 34.00, zone: "loader", cluster: "loader-center-right" },
  { x: 49.8, y: 34.30, zone: "loader", cluster: "loader-mid-low" },
  { x: 78.1, y: 34.06, zone: "loader", cluster: "loader-right-cap" },
  { x: 29.6, y: 34.12, zone: "loader", cluster: "loader-carl-old-position" }
];

const symbolTargets = [
  // C.17 SYMBOL: intentional blue contact points only. Bam... bam... bam. No end-swarm chaos.
  { x: 44.0, y: 21.2, zone: "symbol" },
  { x: 51.0, y: 18.8, zone: "symbol" },
  { x: 57.2, y: 22.2, zone: "symbol" },
  { x: 47.0, y: 27.0, zone: "symbol" },
  { x: 54.5, y: 26.2, zone: "symbol" }
];

const missTargets = [
  // Reserved drift/miss references. Loader/symbol zone logic should not lean on this during the current brick.
  { x: 22.0, y: 32.55, zone: "miss" },
  { x: 78.0, y: 32.35, zone: "miss" }
];


// CARL ZONE — maintenance accident canon.
// Carl is just another avatar on the left side of the loader.
// Hearts begin at 17% as sparse field-smoke, not a wall and not a lane.
// One pink heart rises like the others, gets flicked by the top-right system/fan, visibly breaks on-screen,
// then overcorrects through a fast wind curl and completes an electric edge-contact with Carl.
const CARL_ZONE = { x: 21.4, y: 34.18 };
const CARL_HEART_CONTACT = { x: CARL_ZONE.x + 3.6, y: CARL_ZONE.y + 0.04 };
const CARL_HEART_PATH = [
  /*
    Actor Two begins at the bottom-left round-robin point.
    Existing left-side coordinates and timing proportions are preserved.
  */
  {
    left: "12%",
    top: "103%",
    transform: "translate(-50%,-50%) scale(1)",
    opacity: 0,
    offset: 0
  },
  {
    left: "14%",
    top: "96%",
    transform: "translate(-50%,-50%) scale(1)",
    opacity: 1,
    offset: .028
  },
  {
    left: "15%",
    top: "87%",
    transform: "translate(-50%,-50%) scale(1)",
    opacity: 1,
    offset: .158
  },
  {
    left: "16%",
    top: "76%",
    transform: "translate(-50%,-50%) scale(1)",
    opacity: 1,
    offset: .299
  },
  {
    left: "18%",
    top: "64%",
    transform: "translate(-50%,-50%) scale(1)",
    opacity: 1,
    offset: .439
  },
  {
    left: "20%",
    top: "53%",
    transform: "translate(-50%,-50%) scale(1)",
    opacity: 1,
    offset: .579
  },
  {
    left: "23%",
    top: "44%",
    transform: "translate(-50%,-50%) scale(1)",
    opacity: 1,
    offset: .719
  },
  {
    left: "26%",
    top: "38%",
    transform: "translate(-50%,-50%) scale(1)",
    opacity: 1,
    offset: .860
  },
  {
    left: `${CARL_HEART_CONTACT.x}%`,
    top: `${CARL_HEART_CONTACT.y}%`,
    transform: "translate(-50%,-50%) scale(1)",
    opacity: 1,
    offset: 1
  }
];

  function setProgress(value) {
  progress = Math.max(0, Math.min(100, value));
  fill.style.width = progress <= 0 ? "0%" : `${progress}%`;
  percent.textContent = `${Math.round(progress)}%`;
}

const loading = setInterval(() => {
  if (frequencyBleedActive || frostHolding || frostLocked) {
    return;
  }

  if (!loaderBootComplete) {
    setProgress(0);
    return;
  }

  if (state === "normal") progress += 0.16;
  if (state === "notice") progress += 0.072;
  if (state === "hide") progress += 0.18;

  if (progress >= 17 && !noticed) {
    noticed = true;
    state = "notice";
    turtle.classList.remove("walk");
    turtle.classList.add("notice");
    loader.classList.add("offcourse");

    if (!heartSmokeStarted) {
      heartSmokeStarted = true;
      startHeartSmoke();
    }
  }

  if (progress >= 18.4 && !hidden) {
    hidden = true;
    state = "hide";
    turtle.classList.remove("notice");
    turtle.classList.add("hide");

    // Panic beat: full retreat to shell; pixel-shiver belongs to Homie's world.
    setHomieFrame("LH.Shell.png");
    startHomieShiver();
    homieShiverUntil = performance.now() + 1150;
  }

  // Hold the world at the edge of 19% long enough for the pixel panic to READ.
  if (hidden && !breached && performance.now() < homieShiverUntil) {
    progress = Math.min(progress, 18.65);
    setProgress(progress);
    return;
  }

  if (hidden && !breached && performance.now() >= homieShiverUntil) {
    breached = true;
    virusLayer.classList.add("active");
    startAttack();
  }

  if (progress >= 40 && !ghosted) {
    ghosted = true;
    signalGhost.classList.add("waking");
  }

  if (progress >= 88 && !hiveWaveStarted) {
    hiveWaveStarted = true;
    beginHiveWave();
  }

  if (progress >= 76 && !burning) {
    burning = true;
    signalGhost.classList.add("burning");
    // Heat is confined to the landed paper avatars.
  }
    if (progress >= 80 && !generals) {
    generals = true;
    deployGenerals();
  }
  if (progress >= 52 && !symbolBattleStarted) {
    startSymbolBattle();
  }

  if (progress >= 86 && !wrenSeen) {
    wrenSeen = true;
    spawnWren();
  }

  if (progress >= 24 && !frankSeen) {
    frankSeen = true;
    spawnFrank();
  }

  if (progress >= 100 && !completed) {
    completed = true;
    progress = 100;
    clearInterval(loading);
    completeSequence();
  }

  setProgress(progress);
}, 45);

function startHeartSmoke() {
  // FOREMAN MODE — HEART FIELD ONLY.
  // Start with one validation heart, then let the field grow naturally: and then another... and another.
  // Pink/red only. No Carl heart. No broken-heart event. No zones.
  if (engageTimer) return;
  heartSmokeSpawnCount = 0;
  spawnEngagement({ guaranteed: true });

  // Let the normal stream establish itself first.
  // Actor One is then injected as one ordinary broken-heart emoji.
  setTimeout(() => {
    if (completed || deadHeartReleased) return;

    deadHeartReleased = true;

    spawnEngagement({
      guaranteed: true,
      carlBroken: true
    });
  }, 1700);

  engageTimer = setInterval(() => {
    if (completed) return;

    heartSmokeSpawnCount++;
    spawnEngagement({ guaranteed: true });

    // As the infestation grows, occasional extra hearts appear with human-feeling delay.
    if (heartSmokeSpawnCount > 3 && Math.random() < 0.34) {
      setTimeout(() => { if (!completed) spawnEngagement({ guaranteed: true }); }, 360 + Math.random() * 520);
    }
    if (heartSmokeSpawnCount > 8 && Math.random() < 0.22) {
      setTimeout(() => { if (!completed) spawnEngagement({ guaranteed: true }); }, 760 + Math.random() * 620);
    }
  }, 1320);
}

function startAttack() {
  // Tight, irregular magnetic hits. Nine regular profiles, then Carl seals the far-left.
  if (profileTimer) return;

  const slamDelays = [
    260,
    540,
    850,
    1180,
    1510,
    1870,
    2240,
    2660,
    3090
  ];

  loaderTargets.forEach((target, index) => {
    setTimeout(() => {
      spawnProfile("top", 0, {
        force: target,
        noAutoRemove: true,
        loaderBurial: true
      });
    }, slamDelays[index]);
  });

  setTimeout(() => {
    if (!carlSeen) {
      carlSeen = true;
      spawnCarl();
    }

    loaderCoverageDone = true;
  }, 3520);

  slashTimer = setInterval(() => {
    if (completed) return;
    spawnSlash(randomSide());
  }, 4200);
}

function startSymbolBattle() {
  if (symbolBattleStarted) return;
  symbolBattleStarted = true;
  // The first burn establishes the scene; connected reinforcements accelerate.
  const hits = [0, 3100, 4200, 5050, 5700];
  const contacts = [[.30,.55], [.70,.72], [.48,.22], [.25,.84], [.74,.48]];
  hits.forEach((delay, i) => {
    setTimeout(() => {
      if (completed || frostHolding || frostLocked) return;
      let target = symbolTargets[i % symbolTargets.length];
      // Keep the approved opening. Spread later hits over the rendered symbol.
      if (i > 0) {
        const symbol = document.querySelector("#signalGhost .ghost-inner-symbol");
        const sr = symbol?.getBoundingClientRect();
        const fr = profileField.getBoundingClientRect();
        if (sr?.width && sr.height && fr.width && fr.height && symbol.naturalWidth) {
          const fit = Math.min(sr.width / symbol.naturalWidth, sr.height / symbol.naturalHeight);
          const width = symbol.naturalWidth * fit, height = symbol.naturalHeight * fit;
          const [cx, cy] = contacts[i];
          target = {
            x: 100 * (sr.left + (sr.width-width)/2 + cx*width - fr.left) / fr.width,
            y: 100 * (sr.top + (sr.height-height)/2 + cy*height - fr.top) / fr.height,
            zone: "symbol"
          };
        }
      }
      spawnProfile(["top", "left", "right", "bottom"][i % 4], 0,
        { force: target, symbolProbe: true });
      if (i === hits.length - 1) {
        // Retreat follows the last consumed cover, instead of a long idle tail.
        const finishBattle = () => {
          if (frostHolding || frostLocked || profileField.querySelector(".profile.symbol-touch")) {
            setTimeout(finishBattle, 100);
            return;
          }
          stopAttack();
        };
        setTimeout(finishBattle, 700);
      }
    }, delay);
  });
}

function randomSide() {
  return ["top", "left", "right", "bottom"][Math.floor(Math.random() * 4)];
}

function jitter(value, amount) {
  return value + (-amount + Math.random() * amount * 2);
}

function spawnSlash(side) {
  const slash = document.createElement("div");
  slash.className = "slash";

  slash.style.left = Math.random() * 100 + "%";
  slash.style.top = Math.random() * 100 + "%";

  let sx = "0px";
  let sy = "0px";
  let r = "0deg";

  if (side === "top") {
    sy = "-120px";
    r = "90deg";
  }

  if (side === "bottom") {
    sy = "120px";
    r = "-90deg";
  }

  if (side === "left") {
    sx = "-160px";
    r = "0deg";
  }

  if (side === "right") {
    sx = "160px";
    r = "180deg";
  }

  slash.style.setProperty("--sx", sx);
  slash.style.setProperty("--sy", sy);
  slash.style.setProperty("--r", r);

  motionField.appendChild(slash);

  setTimeout(() => slash.remove(), 700);
}

function spawnEngagement(options = {}) {
  if (frequencyBleedActive || frostHolding || frostLocked) return;
  // FOREMAN HEART PASS 4: keep the approved right-lane heart motion, add rare social-noise icons only.
  // Hearts stay dominant. Icons are seasoning: likes / reposts / subscribe-play / gold bell. No center-screen drift.
  if (!options.guaranteed && engageCount > 0 && Math.random() < 0.30) return;

  const item = document.createElement("div");

  let symbol = Math.random() < 0.58 ? "🩷" : "❤️";
  let iconClass = "heart";

  // Faces are now a real part of the social noise.
  // Hearts still dominate, but faces appear frequently and randomly.
  if (heartSmokeSpawnCount > 2) {
    const faceSymbols = [
      "😊", "🤯", "😍", "😃", "😜",
      "😘", "😙", "😆", "😀", "🥰",
      "😂", "😝"
    ];

    const platformSymbols = [
      { symbol: "👍", className: "like" },
      { symbol: "🔔", className: "bell" },
      { symbol: "💯", className: "agree" },
      { symbol: "▶️", className: "subscribe" }
    ];

    const guaranteedFace =
      ((heartSmokeSpawnCount - 3) % 3) === 0;

    const randomFace =
      !guaranteedFace && Math.random() < 0.50;

    const randomPlatformIcon =
      !guaranteedFace &&
      !randomFace &&
      Math.random() < 0.10;

    if (guaranteedFace || randomFace) {
      symbol =
        faceSymbols[
          Math.floor(Math.random() * faceSymbols.length)
        ];

      iconClass = "social-face";
    } else if (randomPlatformIcon) {
      const platformIcon =
        platformSymbols[
          Math.floor(Math.random() * platformSymbols.length)
        ];

      symbol = platformIcon.symbol;
      iconClass = platformIcon.className;
    }
  }

  // Exactly one snowflake per intro.
  if (
    !snowflakeReleased &&
    heartSmokeSpawnCount >= 7
  ) {
    snowflakeReleased = true;
    symbol = "❄️";
    iconClass = "snowflake";
  }

    if (!secretFlameReleased && heartSmokeSpawnCount > 9) {
    secretFlameReleased = true;
    symbol = "🔥";
    iconClass = "secret-flame";
  }

  /*
    Actor One: a completely ordinary right-lane heart.
    Same class, timing system, drift and CSS animation as every other heart.
    The crack is its only visible difference.
  */
  if (options.carlBroken) {
    symbol = "💔";
    iconClass = "heart";
  }

    item.className = `engage heart-story social-smoke ${iconClass}`;
    item.textContent = symbol;

  if (iconClass === "snowflake") {
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", "hold");
    item.style.pointerEvents = "auto";
    item.style.touchAction = "none";

    item.addEventListener("pointerdown", event => {
      event.preventDefault();
      event.stopPropagation();

      const pointX = event.clientX;
      const pointY = event.clientY;

      beginFrostHold(item, pointX, pointY);
    });
  }
  if (iconClass === "secret-flame") {
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", "secret poem note");
    item.tabIndex = 0;
    item.style.pointerEvents = "auto";
    item.style.touchAction = "manipulation";
    item.style.cursor = "pointer";
    item.addEventListener("click", (event) => {
      event.stopPropagation();
      openPoemNote(item);
    });
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openPoemNote(item);
      }
    });
  }

  // Keep the field in the approved right-side lane. Variation is vertical timing/spacing, not wandering across the phone.
  let laneX = 72 + Math.random() * 18;
  let startY = 96 + Math.random() * 8;
  let dur = 8.6 + Math.random() * 1.8;
  let laneDrift = -10 + Math.random() * 20;
  let softSwayA = -5 + Math.random() * 10;
  let softSwayB = -4 + Math.random() * 8;
  let heartScale = 0.96 + Math.random() * 0.16;

  // FIRE BRICK 42: the secret flame is not a spring/slinky.
  // It rides the same right-side social-chaos lane as the hearts, but floats like one helium balloon:
  // steady lift, tiny drift, no aggressive bob, no bounce language.
  if (iconClass === "secret-flame") {
    laneX = 78 + Math.random() * 6;
    startY = 98 + Math.random() * 4;
    dur = 9.35 + Math.random() * 0.75;
    laneDrift = -4 + Math.random() * 8;
    softSwayA = -1 + Math.random() * 2;
    softSwayB = -1 + Math.random() * 2;
    heartScale = 1.02;
  }

  item.style.left = laneX + "%";
  item.style.top = startY + "%";
  item.style.setProperty("--dur", dur.toFixed(2) + "s");
  item.style.setProperty("--drift", Math.round(laneDrift) + "px");
  item.style.setProperty("--bob-a", Math.round(softSwayA) + "px");
  item.style.setProperty("--bob-b", Math.round(softSwayB) + "px");
  item.style.setProperty("--heart-scale", heartScale.toFixed(2));

  engagementField.appendChild(item);
  engageCount++;

    const fadeAt = Math.max(6500, (dur * 1000) - 1000);

  setTimeout(() => {
    if (item.parentNode) {
      item.classList.add("heart-fade-black");
    }
  }, fadeAt);

  /*
    When Actor One naturally disappears above the screen,
    immediately begin Actor Two at the bottom-left round robin.
  */
    if (options.carlBroken) {
    setTimeout(() => {
      releaseDeadHeartTowardCarl();
    }, Math.max(0, (dur * 1000) - 650));
  }

  setTimeout(() => {
    if (item.parentNode) item.remove();
  }, (dur * 1000) + 900);
}

function pickTarget() {
  const count = profileCount;
  if (!loaderCoverageDone) return loaderTargets[count % loaderTargets.length];
  if (symbolBattleStarted) return symbolTargets[count % symbolTargets.length];
  return loaderTargets[count % loaderTargets.length];
}

function spawnProfile(side, delay = 0, opts = {}) {
  setTimeout(() => {
    if (frostHolding || frostLocked) return;
    const old = profileField.querySelectorAll(".profile:not(.carl):not(.frank):not(.wren)");
    if (old.length > 110) old[0].remove();

    const target = opts.force || pickTarget();

    const profile = document.createElement("div");
    profile.className = "profile";

    const asset = opts.asset || (
  target.zone === "symbol"
    ? hiveAssets[profileCount % hiveAssets.length]
    : normalAssets[profileCount % normalAssets.length]
);
    const jitterX = target.zone === "symbol" ? 0.88 : target.zone === "miss" ? 1.45 : 0.18;
    const jitterY = target.zone === "symbol" ? 0.72 : target.zone === "miss" ? 0.18 : 0.06;
    const x = jitter(target.x, jitterX);
    const y = jitter(target.y, jitterY);

    profile.style.left = `calc(${x}% - ${AVATAR_HALF}px)`;
    profile.style.top = `calc(${y}% - ${AVATAR_HALF}px)`;
    profile.dataset.zone = target.zone;
    if (target.zone === "symbol") profile.classList.add("symbol-touch");
    if (target.zone === "loader") profile.classList.add("loader-cover");
    if (opts.symbolProbe) profile.classList.add("symbol-probe");

    let sx = "0px";
    let sy = "0px";

    if (side === "top") sy = "-115vh";
    if (side === "bottom") sy = "115vh";
    if (side === "left") sx = "-115vw";
    if (side === "right") sx = "115vw";

    if (opts.loaderBurial) {
      // Loader avatars drop like heavy system stamps, not coins sliding in from the side.
      const loaderSmash = [
        { sx: "-10px", sy: "-170px", rot: "-7deg" },
        { sx: "18px", sy: "-188px", rot: "5deg" },
        { sx: "4px", sy: "-158px", rot: "-2deg" },
        { sx: "-16px", sy: "-196px", rot: "8deg" },
        { sx: "10px", sy: "-176px", rot: "3deg" }
      ][profileCount % 5];
      sx = loaderSmash.sx;
      sy = loaderSmash.sy;
      profile.style.setProperty("--rot", loaderSmash.rot);
      profile.classList.add("loader-slam");
    }

    profile.style.setProperty("--sx", sx);
    profile.style.setProperty("--sy", sy);
    if (!profile.style.getPropertyValue("--rot")) profile.style.setProperty("--rot", "0deg");
    profile.innerHTML = `<img src="${asset}" alt="">`;

    profileField.appendChild(profile);
    profileCount++;

    spawnSlash(side);

    if (target.zone === "symbol") {
      setTimeout(() => revealHive(profile), 650);
    }

    if (!opts.noAutoRemove) {
      setTimeout(() => {
        if (profile && profile.parentNode && !profile.classList.contains("carl") && !profile.classList.contains("frank")) {
          profile.remove();
        }
      }, target.zone === "symbol" ? 14000 : 5200);
    }
  }, delay);
}

function revealHive(profile) {
  if (!profile?.isConnected || profile.dataset.zone !== "symbol" ||
      profile.classList.contains("wren") || profile.classList.contains("frank") ||
      profile.dataset.paperBurnStarted) return;
  profile.dataset.paperBurnStarted = "true";
  // Preserve the landed position before removing the entrance animation.
  profile.style.setProperty("transform", getComputedStyle(profile).transform, "important");
  profile.classList.add("c17-paper-bot");
  const image = profile.querySelector("img");
  if (!image) return;
  const size = 112;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  canvas.className = "c17-paper-burn-canvas";
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d", {willReadFrequently:true});
  if (!ctx) return;
  const art = document.createElement("canvas");
  art.width = art.height = size;
  const ac = art.getContext("2d", {willReadFrequently:true});
  let pixels, field, elapsed = 0, last = 0;
  const prepare = () => {
    if (!profile.isConnected || !image.naturalWidth) return;
    // Match the arrival image exactly: full-size artwork and its own rim.
    // The enclosing profile supplies the same circular clipping in both phases.
    ac.drawImage(image,0,0,size,size);
    try { pixels=ac.getImageData(0,0,size,size); } catch (_) { return; }
    // Project actual metal artwork into the landed bot's coordinate space.
    // Include nearby strokes outside its rim so edge contacts have a real origin.
    const sample=document.createElement("canvas");
    sample.width=sample.height=size*3;
    const sc=sample.getContext("2d",{willReadFrequently:true});
    const rect=profile.getBoundingClientRect();
    const seeds=[];
    document.querySelectorAll("#signalGhost .ghost-inner-symbol, #signalGhost .ghost-outer-symbol").forEach(symbol=>{
      if(!symbol.complete || !symbol.naturalWidth)return;
      const sr=symbol.getBoundingClientRect();
      const fit=Math.min(sr.width/symbol.naturalWidth,sr.height/symbol.naturalHeight);
      const w=symbol.naturalWidth*fit,h=symbol.naturalHeight*fit;
      const left=sr.left+(sr.width-w)/2,top=sr.top+(sr.height-h)/2;
      sc.drawImage(symbol,size+(left-rect.left)*size/rect.width,
        size+(top-rect.top)*size/rect.height,w*size/rect.width,h*size/rect.height);
    });
    try{
      const metal=sc.getImageData(0,0,size*3,size*3).data;
      for(let y=0;y<size*3;y+=3)for(let x=0;x<size*3;x+=3){
        const k=(y*size*3+x)*4;
        if(metal[k+3]>100 && Math.max(metal[k],metal[k+1],metal[k+2])>55)
          seeds.push([x-size,y-size]);
      }
    }catch(_){profile.classList.remove("c17-paper-bot");return;}
    if(!seeds.length){profile.classList.remove("c17-paper-bot");return;}
    field=new Float32Array(size*size);
    let maxDistance=0;
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      let distance=Infinity;
      for(const [sx,sy] of seeds)distance=Math.min(distance,Math.hypot(x-sx,y-sy));
      const noise=1.7*Math.sin(x*.47+y*.31)+1.1*Math.sin(x*.91-y*.68);
      field[y*size+x]=Math.max(0,distance+noise);
      maxDistance=Math.max(maxDistance,field[y*size+x]);
    }
    profile.dataset.burnExtent=String(maxDistance+5);
    profile.appendChild(canvas);profile.classList.add("c17-paper-ready");
    ctx.putImageData(pixels,0,0);
    requestAnimationFrame(frame);
  };
  const frame = now => {
    if(!profile.isConnected)return;
    const dt=last?Math.min(64,now-last):0;last=now;
    if(frostHolding || frostLocked){requestAnimationFrame(frame);return;}
    elapsed+=dt;
    // One intact beat, one warm beat, then a visible outward burn.
    const heat=Math.max(0,Math.min(1,(elapsed-1200)/1200));
    const progress=Math.max(0,Math.min(1,(elapsed-2400)/3400));
    const threshold=progress*Number(profile.dataset.burnExtent);
    const out=new ImageData(new Uint8ClampedArray(pixels.data),size,size);
    for(let i=0;i<field.length;i++){
      const k=i*4;if(!out.data[k+3])continue;
      const edge=field[i]-threshold;
      if(progress>0 && edge<0){out.data[k+3]=0;continue;}
      if(progress>0 && edge<4.5){
        const hot=Math.max(0,1-edge/4.5);
        out.data[k]=Math.round(95+160*hot);
        out.data[k+1]=Math.round(24+135*hot);
        out.data[k+2]=Math.round(8+25*hot);
      }else if(heat>0){
        const contactDistance=field[i];
        const warmth=heat*Math.exp(-contactDistance*contactDistance/130);
        const mix=warmth*.88;
        out.data[k]=out.data[k]*(1-mix)+255*mix;
        out.data[k+1]=out.data[k+1]*(1-mix)+116*mix;
        out.data[k+2]=out.data[k+2]*(1-mix)+22*mix;
      }
    }
    canvas.dataset.hasHeat = heat > 0 ? "true" : "false";
    ctx.putImageData(out,0,0);
    if(progress>=1){profile.remove();return;}
    requestAnimationFrame(frame);
  };
  if(image.complete && image.naturalWidth)prepare();
  else image.addEventListener("load",prepare,{once:true});
}

function beginHiveWave() {
  const nearSignal = [...profileField.querySelectorAll(".profile.symbol-touch")].slice(0, 5);

  nearSignal.forEach((profile, index) => {
    setTimeout(() => revealHive(profile), index * 180);
  });
}

function startBurnPulse() {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      const ring = document.createElement("div");
      ring.className = "burn-ring";
      impactField.appendChild(ring);
      setTimeout(() => ring.remove(), 950);
    }, i * 650);
  }
}

function deployGenerals() {
  const cards = [...checkGenerals.querySelectorAll(".general")];

  checkGenerals.classList.add("active");

  cards.forEach(card => {
    card.classList.remove("verify", "target");
  });

  /*
    VERIFIED...
    APPROVED...
    AUTHORIZED...
  */
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add("verify");
    }, 260 + index * 280);
  });

  /*
    The approval cards become targeting commands,
    then discharge individually.
  */
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.remove("verify");
      card.classList.add("target");
      fireBlast(index);
    }, 1650 + index * 320);
  });
}

function fireBlast(index) {
  const blast = document.createElement("div");
  blast.className = "blast";

  const angles = ["-18deg", "0deg", "18deg"];
  blast.style.setProperty("--a", angles[index] || "0deg");

  impactField.appendChild(blast);

  setTimeout(() => {
    if (blast.parentNode) blast.remove();
  }, 500);
}

function spawnCarl() {
  const existingCarl = profileField.querySelector(".profile.carl");
  if (existingCarl) return existingCarl;

  const carl = document.createElement("button");
  carl.className = "profile carl carl-zone-anchor carl-wrong-place loader-cover";
  carl.type = "button";
  carl.setAttribute("aria-label", "Carl Gates");

  carl.style.left = `calc(${CARL_ZONE.x}% - ${AVATAR_HALF}px)`;
  carl.style.top = `calc(${CARL_ZONE.y}% - ${AVATAR_HALF}px)`;
  carl.style.setProperty("--sx", "-6px");
  carl.style.setProperty("--sy", "-210px");
  carl.style.setProperty("--rot", "-4deg");
  carl.classList.add("loader-slam", "loader-final-slam");
  carl.innerHTML = `<img src="AssetCARL.PNG" alt="">`;

  profileField.appendChild(carl);

  /*
    Carl becomes accessible after the heart contact triggers his RROD.
    The three red flashes remain the visual discovery cue, but the user
    no longer has to land a millisecond-perfect tap during a flash.
  */
  carl.addEventListener("click", () => {
    if (carlOpened) return;
    if (!carl.classList.contains("carl-access-open")) return;

    openCarlProfile();
  });

  // Carl stays as the final left-side loader avatar. He is left alone until the Carl-heart brick is unlocked.

  return carl;
}

function c17HeartFlightFrames(width, height) {
  const points = CARL_HEART_PATH.map(p => ({
    x: parseFloat(p.left) * width / 100,
    y: parseFloat(p.top) * height / 100,
    t: p.offset, opacity: p.opacity
  }));
  const sample = (time, key) => {
    let index = points.findIndex(p => p.t >= time);
    if (index <= 0) return points[0][key];
    const a = points[index - 1], b = points[index];
    const previous = points[Math.max(0,index - 2)];
    const next = points[Math.min(points.length - 1,index + 1)];
    const duration = b.t - a.t, u = (time - a.t) / duration;
    const m0 = (b[key] - previous[key]) / (b.t - previous.t);
    const m1 = (next[key] - a[key]) / (next.t - a.t);
    return (2*u*u*u-3*u*u+1)*a[key] + (u*u*u-2*u*u+u)*duration*m0
      + (-2*u*u*u+3*u*u)*b[key] + (u*u*u-u*u)*duration*m1;
  };
  return Array.from({length:181}, (_, index) => {
    const time = index / 180;
    return {offset:time, transform:`translate3d(${sample(time,"x")}px,${sample(time,"y")}px,0) translate(-50%,-50%)`,
      opacity:Math.min(1,time/.028)};
  });
}

function releaseDeadHeartTowardCarl() {
  let carl = null;
  let contactHandled = false;
  let collisionFrame = 0;

  const heart = document.createElement("div");
  heart.className = "engage carl-trigger-heart asset-heart pink-stage matrix-error-heart";
  heart.style.left = "12%";
  heart.style.top = "103%";
  heart.style.opacity = "0";
  heart.style.setProperty("animation", "none", "important");
  heart.style.setProperty("width", "34px", "important");
  heart.style.setProperty("height", "34px", "important");
  heart.innerHTML = `
    <span class="carl-heart-layer carl-heart-red" aria-hidden="true">💔</span>
    <img class="carl-heart-layer carl-heart-grey" src="${HEART_GREY}" alt="">
  `;

  engagementField.appendChild(heart);

  const flightDuration = 9000;
  const flightRect = engagementField.getBoundingClientRect();
  heart.style.left = "0px";
  heart.style.top = "0px";
  heart.style.willChange = "transform, opacity";
  const flight = heart.animate(c17HeartFlightFrames(flightRect.width, flightRect.height), {
    duration: flightDuration,
    easing: "linear",
    fill: "forwards"
  });

  setTimeout(() => {
    if (!heart.parentNode) return;
    carl = profileField.querySelector(".profile.carl") || spawnCarl();
    carlSeen = true;
  }, 11200);

  let returnClimbStarted = false;
  let greyFadeComplete = false;

  const redLayer = heart.querySelector(".carl-heart-red");
  const greyLayer = heart.querySelector(".carl-heart-grey");
  if (redLayer) {
    redLayer.style.setProperty("opacity", "1", "important");
    redLayer.style.setProperty("visibility", "visible", "important");
    redLayer.style.setProperty("transition", "none", "important");
  }

  if (greyLayer) {
    greyLayer.style.setProperty("display", "block", "important");
    greyLayer.style.setProperty("visibility", "visible", "important");
    greyLayer.style.setProperty("opacity", "0", "important");
    greyLayer.style.setProperty("transform", "scale(2.28)", "important");
    greyLayer.style.setProperty("transition", "none", "important");
  }

    const syncGreyHeartToPosition = () => {
    if (!heart.isConnected || contactHandled) return;

    const rect = heart.getBoundingClientRect();
    const viewportHeight =
      window.innerHeight ||
      document.documentElement.clientHeight;

    const viewportWidth =
      window.innerWidth ||
      document.documentElement.clientWidth;

    const heartCenterY = rect.top + rect.height / 2;
    const heartCenterX = rect.left + rect.width / 2;

    const yRatio = heartCenterY / viewportHeight;
    const xRatio = heartCenterX / viewportWidth;

    /*
      The fade is allowed to begin only after Little Miss Grey
      has completed the invisible reset and re-entered on the left.
    */
    if (
      !returnClimbStarted &&
      xRatio <= 0.35 &&
      yRatio <= 0.96 &&
      yRatio >= 0.86
    ) {
      returnClimbStarted = true;
    }

    if (returnClimbStarted && !greyFadeComplete) {
      const FADE_START_Y = 0.89;
      const FADE_FULL_Y = 0.61;

      const rawProgress = Math.max(
        0,
        Math.min(
          1,
          (FADE_START_Y - yRatio) /
            (FADE_START_Y - FADE_FULL_Y)
        )
      );

      /*
        Smootherstep removes the visible halfway hitch while
        preserving the two approved fade lines.
      */
      const easedFade =
        rawProgress *
        rawProgress *
        rawProgress *
        (
          rawProgress *
          (rawProgress * 6 - 15) +
          10
        );

      if (redLayer) {
        redLayer.style.setProperty(
          "opacity",
          String(1 - easedFade),
          "important"
        );

        redLayer.style.setProperty(
          "visibility",
          easedFade >= 0.995 ? "hidden" : "visible",
          "important"
        );
      }

      if (greyLayer) {
        greyLayer.style.setProperty(
          "opacity",
          String(easedFade),
          "important"
        );

        greyLayer.style.setProperty(
          "visibility",
          "visible",
          "important"
        );

        /*
          Keep the gray asset from visibly jumping in size
          while it takes over from the emoji.
        */
        greyLayer.style.setProperty(
          "transform",
          `scale(${2.28 - easedFade * 0.18})`,
          "important"
        );
      }

      if (rawProgress >= 1) {
        greyFadeComplete = true;

        heart.classList.remove(
          "pink-stage",
          "grey-taking-over",
          "grey-return-visible"
        );

        heart.classList.add("dead-stage");

        if (redLayer) {
          redLayer.style.setProperty(
            "opacity",
            "0",
            "important"
          );

          redLayer.style.setProperty(
            "visibility",
            "hidden",
            "important"
          );
        }

        if (greyLayer) {
          greyLayer.style.setProperty(
            "opacity",
            "1",
            "important"
          );

          greyLayer.style.setProperty(
            "visibility",
            "visible",
            "important"
          );

          greyLayer.style.setProperty(
            "transform",
            "scale(2.10)",
            "important"
          );
        }
      }
    }

    requestAnimationFrame(syncGreyHeartToPosition);
  };

  requestAnimationFrame(syncGreyHeartToPosition);

  const popOnPixelContact = () => {
    if (contactHandled || !heart.isConnected) return;

    carl =
      carl ||
      profileField.querySelector(".profile.carl");

    if (carl && carl.isConnected) {
      const heartRect = heart.getBoundingClientRect();
      const carlRect = carl.getBoundingClientRect();

      /*
        Ignore the transparent padding around the gray PNG.
        These inner rectangles represent the visible heart and
        visible Carl profile instead of their oversized boxes.
      */
      const heartInsetX = heartRect.width * 0.34;
      const heartInsetY = heartRect.height * 0.28;

      const visibleHeart = {
        left: heartRect.left + heartInsetX,
        right: heartRect.right - heartInsetX,
        top: heartRect.top + heartInsetY,
        bottom: heartRect.bottom - heartInsetY
      };

      const carlInset = 2;

      const visibleCarl = {
        left: carlRect.left + carlInset,
        right: carlRect.right - carlInset,
        top: carlRect.top + carlInset,
        bottom: carlRect.bottom - carlInset
      };

      const touching =
        visibleHeart.right >= visibleCarl.left &&
        visibleHeart.left <= visibleCarl.right &&
        visibleHeart.bottom >= visibleCarl.top &&
        visibleHeart.top <= visibleCarl.bottom;

      if (touching) {
        contactHandled = true;
        cancelAnimationFrame(collisionFrame);

        /*
          Freeze on the exact first-contact frame.
          No landing, hovering or sliding across Carl.
        */
        flight.pause();

        try {
          flight.commitStyles();
        } catch (error) {
          // Safari may not expose commitStyles; pause still freezes it.
        }

        heart.classList.remove(
          "pink-stage",
          "grey-taking-over",
          "grey-return-visible"
        );

        heart.classList.add(
          "dead-stage",
          "carl-heart-pop"
        );

        if (redLayer) {
          redLayer.style.setProperty(
            "opacity",
            "0",
            "important"
          );

          redLayer.style.setProperty(
            "visibility",
            "hidden",
            "important"
          );
        }

        if (greyLayer) {
          greyLayer.style.setProperty(
            "opacity",
            "1",
            "important"
          );

          greyLayer.style.setProperty(
            "visibility",
            "visible",
            "important"
          );
        }

        const contactX = Math.max(
          visibleHeart.left,
          Math.min(
            visibleHeart.right,
            visibleCarl.left
          )
        );

        const contactY = Math.max(
          visibleHeart.top,
          Math.min(
            visibleHeart.bottom,
            visibleCarl.top +
              (visibleCarl.bottom - visibleCarl.top) / 2
          )
        );

                /*
          Love at first pixel:
          contact creates the visible pop first.
          Carl's triple RROD begins only after the pop registers.
        */
        spawnCarlZap(contactX, contactY);

        triggerCarl(carl);

        setTimeout(() => {
          if (heart.isConnected) {
            heart.remove();
          }
        }, 150);

        return;
      }
    }

    collisionFrame =
      requestAnimationFrame(popOnPixelContact);
  };

  collisionFrame =
    requestAnimationFrame(popOnPixelContact);

  flight.onfinish = () => {
    cancelAnimationFrame(collisionFrame);

    if (!contactHandled) {
      carl =
        carl ||
        profileField.querySelector(".profile.carl") ||
        spawnCarl();

      contactHandled = true;

      heart.classList.add("heart-pop");
      heart.classList.remove("grey-taking-over");
      heart.classList.add(
        "dead-stage",
        "carl-heart-pop"
      );

            if (carl && carl.isConnected) {
        const c = carl.getBoundingClientRect();

        spawnCarlZap(
          c.left,
          c.top + c.height / 2
        );

        triggerCarl(carl);
      }

      setTimeout(() => {
        if (heart.isConnected) heart.remove();
      }, 300);
    }
  };

  setTimeout(() => {
    cancelAnimationFrame(collisionFrame);

    if (heart.isConnected) heart.remove();
  }, flightDuration + 1200);
}

function spawnCarlZap(viewportX, viewportY) {
  const zap = document.createElement("div");
  zap.className = "carl-zap-spark carl-contact-pop";
  zap.innerHTML = `<span class="carl-zap-core"></span><span class="carl-zap-arc"></span>`;

  const fieldRect = impactField.getBoundingClientRect();
  const x = Number.isFinite(viewportX) ? viewportX - fieldRect.left : fieldRect.width * ((CARL_ZONE.x - 6.2) / 100);
  const y = Number.isFinite(viewportY) ? viewportY - fieldRect.top : fieldRect.height * (CARL_ZONE.y / 100);

  zap.style.left = `${x}px`;
  zap.style.top = `${y}px`;
  impactField.appendChild(zap);
  setTimeout(() => zap.remove(), 520);
}

function triggerCarl(carl) {
  if (!carl || !carl.parentNode || carlTriggered) return;

  carlTriggered = true;

  /*
    Heart contact permanently unlocks Carl for this run.
    The RROD still flashes exactly three times as the visual clue.
  */
  carl.classList.add(
    "carl-impact-visible",
    "carl-access-open"
  );
  carl.classList.remove("carl-ready");

  const oldRing = carl.querySelector(".carl-rrod-ring");
  if (oldRing) oldRing.remove();

  const ring = document.createElement("span");
  ring.className = "carl-rrod-ring";
  ring.setAttribute("aria-hidden", "true");
  carl.appendChild(ring);

  const flashWindows = [
    { start: 30, end: 120 },
    { start: 200, end: 290 },
    { start: 370, end: 470 }
  ];

  const scheduledTimers = [];

  flashWindows.forEach(({ start, end }) => {
    scheduledTimers.push(
      setTimeout(() => {
        if (
          carlOpened ||
          !carl ||
          !carl.isConnected ||
          !ring.isConnected
        ) {
          return;
        }

        ring.style.opacity = "1";
        ring.style.transform = "scale(1)";
        carl.classList.add("carl-ready");
      }, start)
    );

    scheduledTimers.push(
      setTimeout(() => {
        if (!carl || !carl.isConnected) return;

        ring.style.opacity = "0";
        ring.style.transform = "scale(.985)";
        carl.classList.remove("carl-ready");
      }, end)
    );
  });

  carl.animate(
    [
      { filter: "none", offset: 0 },
      {
        filter: "brightness(1.35) saturate(1.4)",
        offset: .08
      },
      { filter: "none", offset: .24 },
      {
        filter: "brightness(1.35) saturate(1.4)",
        offset: .39
      },
      { filter: "none", offset: .55 },
      {
        filter: "brightness(1.35) saturate(1.4)",
        offset: .71
      },
      { filter: "none", offset: 1 }
    ],
    {
      duration: 520,
      easing: "steps(1, end)",
      fill: "forwards"
    }
  );

  scheduledTimers.push(
    setTimeout(() => {
      if (!carl || !carl.isConnected) return;

      carl.classList.remove(
        "carl-ready",
        "carl-impact-visible",
        "carl-dead-profile"
      );

      if (ring.isConnected) ring.remove();
    }, 520)
  );
}

function openCarlProfile() {
  closeFounderWindow();
  carlOpened = true;
  carlProfile.classList.add("open");
  carlProfile.setAttribute("aria-hidden", "false");
  startWoundPulse();
}

function closeCarlProfile() {
  carlProfile.classList.remove("open");
  carlProfile.setAttribute("aria-hidden", "true");
  closeCarlPhotos();
  closeHiveFile();
  stopWoundPulse();

  // Closing Carl cannot bypass Little Homie's finale.
  if (signalNode.dataset.finaleComplete === "true") signalNode.classList.add("ready");
  signalNode.classList.remove("fade-out");
  signalNode.style.pointerEvents = "auto";
}

function startWoundPulse() {
  if (!carlProfilePortal || hiveWoundUsed) return;
  stopWoundPulse();

  const pulse = () => {
    if (!carlProfile.classList.contains("open") || hiveWoundUsed) return;
    if (carlCard) carlCard.classList.add("dating-page-glitch");
    if (hiveWound) hiveWound.classList.add("pulse-open");
    carlProfilePortal.classList.add("portal-open");
    setTimeout(() => {
      if (carlCard) carlCard.classList.remove("dating-page-glitch");
      if (hiveWound) hiveWound.classList.remove("pulse-open");
      if (carlProfilePortal) carlProfilePortal.classList.remove("portal-open");
    }, 920);
  };

  woundPulseTimer = setInterval(pulse, 17000);
}

function stopWoundPulse() {
  clearInterval(woundPulseTimer);
  woundPulseTimer = null;
  if (hiveWound) hiveWound.classList.remove("pulse-open");
  if (carlProfilePortal) carlProfilePortal.classList.remove("portal-open");
  if (carlCard) carlCard.classList.remove("dating-page-glitch");
}

function openCarlPhotos() {
  if (!carlPhotoModal) return;
  carlPhotoModal.classList.add("open");
  carlPhotoModal.setAttribute("aria-hidden", "false");
}

function closeCarlPhotos() {
  if (!carlPhotoModal) return;
  carlPhotoModal.classList.remove("open");
  carlPhotoModal.setAttribute("aria-hidden", "true");
}

function openHiveMindCarlFile() {
  closeFounderWindow();
  if (!carlProfilePortal || !carlProfilePortal.classList.contains("portal-open") || hiveWoundUsed) return;
  hiveCarlFile.classList.add("open");
  hiveCarlFile.setAttribute("aria-hidden", "false");
  hiveWoundUsed = true;
  if (hiveWound) hiveWound.classList.add("used");
  stopWoundPulse();
}


function closeHiveFile() {
  if (!hiveCarlFile) return;
  hiveCarlFile.classList.remove("open");
  hiveCarlFile.setAttribute("aria-hidden", "true");
}

carlClose.addEventListener("click", closeCarlProfile);
if (carlPhotosButton) carlPhotosButton.addEventListener("click", openCarlPhotos);
if (carlPhotoClose) carlPhotoClose.addEventListener("click", closeCarlPhotos);
if (hiveWound) hiveWound.addEventListener("click", openHiveMindCarlFile);
if (carlProfilePortal) carlProfilePortal.addEventListener("click", openHiveMindCarlFile);
if (hiveClose) hiveClose.addEventListener("click", closeCarlProfile);
function c17OpenDrawingWall() {
  let wall = document.getElementById('c17DrawingWall');
  if (!wall) {
    const W = 15360, H = 10240, NS = 'http://www.w3.org/2000/svg';
    wall = document.createElement('section');
    wall.id = 'c17DrawingWall'; wall.hidden = true;
    wall.setAttribute('role', 'dialog'); wall.setAttribute('aria-modal', 'true');
    wall.setAttribute('aria-label', 'The marker wall');
    const marker = (color) => `<span class="c17-marker-art"><img src="Wall.Main.Maker.PNG" alt="" draggable="false">${color === 'black' ? '' : `<span class="c17-marker-cap c17-marker-cap-${color}"><img src="Wall.Main.Maker.PNG" alt="" draggable="false"></span>`}</span>`;
    wall.innerHTML = `<div class="c17-drawing-viewport" tabindex="0" aria-label="Marker wall. Drag to explore; pinch or use plus and minus to zoom."><div class="c17-drawing-world"><svg width="0" height="0" aria-hidden="true" style="position:absolute"><defs><filter id="c17InkExtraction" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -1.333 -1.333 -1.333 0 1.9"/><feComposite in2="SourceAlpha" operator="in"/></filter></defs></svg><div class="c17-wall-panel" style="left:880px;top:750px;width:1120px;height:2100px"></div><div class="c17-wall-panel" style="left:2180px;top:760px;width:3400px;height:2800px"></div><div class="c17-wall-panel" style="left:5730px;top:780px;width:2550px;height:980px"></div><div class="c17-wall-panel" style="left:5720px;top:1870px;width:2570px;height:1770px"></div><div class="c17-wall-panel" style="left:8430px;top:760px;width:3470px;height:1850px"></div><div class="c17-wall-panel" style="left:12340px;top:750px;width:3000px;height:1850px"></div><div class="c17-wall-panel" style="left:1400px;top:3830px;width:3260px;height:1500px"></div><div class="c17-wall-panel" style="left:870px;top:5400px;width:2320px;height:1640px"></div><div class="c17-wall-panel" style="left:3370px;top:5480px;width:1390px;height:1280px"></div><div class="c17-wall-panel" style="left:4900px;top:3800px;width:5240px;height:2900px"></div><div class="c17-wall-panel" style="left:8440px;top:2910px;width:1750px;height:870px"></div><div class="c17-wall-panel" style="left:10300px;top:2910px;width:3250px;height:2200px"></div><div class="c17-wall-panel" style="left:13700px;top:2900px;width:1640px;height:1200px"></div><div class="c17-wall-panel" style="left:13650px;top:4200px;width:1700px;height:900px"></div><div class="c17-wall-panel" style="left:10310px;top:5310px;width:1700px;height:1470px"></div><div class="c17-wall-panel" style="left:12130px;top:5560px;width:3210px;height:2820px"></div><div class="c17-wall-panel" style="left:900px;top:7260px;width:740px;height:2800px"></div><div class="c17-wall-panel" style="left:1780px;top:7260px;width:1460px;height:2800px"></div><div class="c17-wall-panel" style="left:3370px;top:6920px;width:4510px;height:1600px"></div><div class="c17-wall-panel" style="left:8050px;top:6930px;width:820px;height:1570px"></div><div class="c17-wall-panel" style="left:8990px;top:6930px;width:3160px;height:3160px"></div><div class="c17-wall-panel" style="left:3450px;top:8710px;width:2160px;height:1390px"></div><div class="c17-wall-panel" style="left:5850px;top:8590px;width:2920px;height:1490px"></div><div class="c17-wall-panel" style="left:12340px;top:8570px;width:2100px;height:1500px"></div><div class="c17-wall-panel" style="left:14570px;top:8840px;width:780px;height:1230px"></div><div class="c17-wall-vent" style="left:980px"><div class="c17-vent-mouth"><i></i><i></i><i></i></div><div class="c17-vent-mouth"><i></i><i></i><i></i></div></div><div class="c17-wall-vent" style="left:3710px"><div class="c17-vent-mouth"><i></i><i></i><i></i></div><div class="c17-vent-mouth"><i></i><i></i><i></i></div></div><div class="c17-wall-vent" style="left:6510px"><div class="c17-vent-mouth"><i></i><i></i><i></i></div><div class="c17-vent-mouth"><i></i><i></i><i></i></div></div><div class="c17-wall-vent" style="left:10280px"><div class="c17-vent-mouth"><i></i><i></i><i></i></div><div class="c17-vent-mouth"><i></i><i></i><i></i></div></div><div class="c17-wall-vent" style="left:12840px"><div class="c17-vent-mouth"><i></i><i></i><i></i></div><div class="c17-vent-mouth"><i></i><i></i><i></i></div></div><div class="c17-wall-pipe"></div><img class="c17-drawing-art c17-drawing-center" src="Wall.Main.Chicken.PNG" alt="Don't choke your chicken" draggable="false"><img class="c17-drawing-art c17-drawing-coke" src="Wall.Main.Coke.PNG" alt="Boss bottle looming over a nervous paper worker" draggable="false"><img class="c17-drawing-art c17-drawing-dcsp" src="Wall.Main.DCSP.PNG" alt="Miserable square peg beside a round hole" draggable="false"><img class="c17-drawing-art c17-drawing-snowball" src="Wall.Main.Snowball.PNG" alt="Scared melting snowball with helmet, paper shield and extinguisher" draggable="false"><img class="c17-drawing-art c17-drawing-human" src="Wall.Main.Human.png" alt="HUMAN in Vesh" draggable="false"><img class="c17-drawing-art c17-drawing-tp" src="Wall.Main.TP.PNG" alt="Three miserable toilet rolls" draggable="false"><img class="c17-drawing-art c17-drawing-poop" src="Wall.Main.Shit.PNG" alt="Blue marker pile with three flies" draggable="false"><img class="c17-drawing-art c17-drawing-rabbit" src="Wall.Main.RabbitHole.PNG" alt="Rabbit beside a burrow" draggable="false"><img class="c17-drawing-art c17-drawing-umoja" src="Wall.Umoja.PNG" alt="UMOJA! 2026" draggable="false" style="left:8740px;top:1060px;width:2800px;height:1194px;transform:rotate(-3deg);mix-blend-mode:multiply;opacity:.94"><p class="c17-wall-note">stop throwing butts in the urinal…<br>They harder to re-light</p><svg class="c17-visitor-ink" viewBox="0 0 ${W} ${H}" aria-hidden="true"></svg></div></div><div class="c17-wall-controls"><button type="button" data-wall-action="home" aria-label="Return to the chicken">⌂</button><button type="button" data-wall-action="out" aria-label="Zoom out">−</button><button type="button" data-wall-action="in" aria-label="Zoom in">+</button></div><button class="c17-wall-close" type="button" data-wall-action="close" aria-label="Return to the webpage">×</button><div class="c17-ink-actions" hidden><button type="button" data-wall-action="undo">Undo</button><button type="button" data-wall-action="cancel">Cancel</button><button type="button" data-wall-action="save">Save mark</button></div><div class="c17-marker-tools"><div class="c17-marker-palette" hidden role="group" aria-label="Choose marker ink"><button class="c17-ink-choice c17-ink-red" type="button" data-wall-color="red" aria-label="Red marker" aria-pressed="false">${marker('red')}</button><button class="c17-ink-choice c17-ink-blue" type="button" data-wall-color="blue" aria-label="Blue marker" aria-pressed="false">${marker('blue')}</button></div><button class="c17-marker-toggle" type="button" data-wall-action="marker" aria-label="Open markers and draw here" aria-expanded="false" aria-pressed="false">${marker('black')}</button></div><p class="c17-wall-status" role="status" aria-live="polite"></p>`;
    const poopArt = wall.querySelector('.c17-drawing-poop');
    if (poopArt) {
      const hideMissingArt = () => { poopArt.style.display = 'none'; };
      poopArt.addEventListener('error', hideMissingArt, {once:true});
      if (poopArt.complete && !poopArt.naturalWidth) hideMissingArt();
    }
    document.body.appendChild(wall);
    const view = wall.querySelector('.c17-drawing-viewport'), world = wall.querySelector('.c17-drawing-world');
    const ink = wall.querySelector('.c17-visitor-ink'), palette = wall.querySelector('.c17-marker-palette');
    const toggle = wall.querySelector('.c17-marker-toggle'), actions = wall.querySelector('.c17-ink-actions');
    const status = wall.querySelector('.c17-wall-status');
    // Shithouse resident: screen-space flight, no interference with marker input.
    const fly = document.createElement('div');
    fly.className = 'c17-wall-fly'; fly.hidden = true;
    fly.setAttribute('aria-hidden','true');
    // Explicit raster surface: no inherited SVG sizing or world-scale transforms.
    const flyCanvas=document.createElement('canvas');
    flyCanvas.width=40;flyCanvas.height=40;
    flyCanvas.style.cssText='width:10px;height:10px;display:block';
    fly.style.cssText='width:10px;height:10px;overflow:hidden';
    const fc=flyCanvas.getContext('2d');
    if(fc){
      fc.scale(4,4);
      const oval=(x,y,rx,ry,angle,color)=>{fc.beginPath();fc.ellipse(x,y,rx,ry,angle,0,Math.PI*2);fc.fillStyle=color;fc.fill();};
      oval(3.1,5.4,1.5,3.2,-.48,'rgba(218,223,221,.45)');
      oval(6.9,5.4,1.5,3.2,.48,'rgba(218,223,221,.45)');
      fc.strokeStyle='#292522';fc.lineWidth=.35;
      for(const y of [3.8,5,6.2]){fc.beginPath();fc.moveTo(4.3,y);fc.lineTo(2.1,y+.8);fc.moveTo(5.7,y);fc.lineTo(7.9,y+.8);fc.stroke();}
      oval(5,5.9,1.25,2.35,0,'#201f1c');oval(5,3.9,1.45,1.5,0,'#30302c');oval(5,2.6,1.15,.85,0,'#211d1b');
    }
    fly.appendChild(flyCanvas);
    view.appendChild(fly);
    // Flyswatter: fixed visual size, wall-relative position, deliberate taps only.
    const score=document.createElement('span');score.className='c17-fly-score';score.hidden=true;wall.appendChild(score);
    const scoreKey='c17-flyswatter-count-v1';let kills=0;
    try{kills=Math.max(0,Math.floor(Number(localStorage.getItem(scoreKey))||0));}catch(_){}
    // Missing Marker: permanent translation, visit-only marker loss.
    const blueMarker=wall.querySelector('[data-wall-color="blue"]');
    const translation=document.createElement('img');translation.className='c17-drawing-art c17-human-translation';translation.alt='';translation.draggable=false;translation.src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAwIDMxMy4zIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiMwMDUwZmYiIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIgb3BhY2l0eT0iLjc1Ij48Zz48cGF0aCBmaWxsPSIjMDA1MGZmIiBzdHJva2U9Im5vbmUiIGQ9Ik0xMjIuOTkwIDEwNC41NDIgTDEyMi4wMzIgMTA0LjU0MiBMMTIxLjA3NCAxMDUuNTA4IEwxMjEuMDc0IDExNi42MTUgTDExOC4yMDIgMTMyLjMxMCBMMTE3LjcyMyAxMzkuNTU0IEwxMTUuMzI5IDE1NC4wNDEgTDExNC44NTAgMTYwLjA3OCBMMTE0LjM3MiAxNjEuMjg1IEwxMTMuODkzIDE2Ny4zMjIgTDExMS40OTkgMTgzLjI1OCBMMTExLjQ5OSAxODYuMTU1IEwxMTAuNTQxIDE5Mi40MzMgTDExMC4wNjMgMjA2LjE5NyBMMTA5LjU4NCAyMDcuODg3IEwxMDguNjI2IDIyNS43NTUgTDczLjE5NyAyNDcuMjQ1IEw2NS4wNTcgMjUxLjEwOCBMNjAuNzQ4IDI1Mi41NTcgTDU5LjU1MSAyNTIuMzE1IEw1Ny42MzYgMjI0LjMwNiBMNTMuODA2IDE5MC41MDIgTDUzLjgwNiAxODcuMTIxIEw1MS40MTIgMTcwLjk0NCBMNDkuOTc2IDE1NC43NjYgTDQ3LjEwMyAxNDEuOTY4IEw0NC4yMzAgMTMzLjI3NiBMNDEuMzU4IDEyNi41MTUgTDQwLjY0MCAxMTIuMDI3IEwzOS45MjEgMTExLjA2MiBMMzguNzI0IDExMS4wNjIgTDM3Ljc2NyAxMTIuMDI3IEwzOC4yNDYgMTI0LjgyNSBMNDAuMTYxIDE0NC4zODMgTDQwLjE2MSAxNTEuMzg1IEw0MS4xMTggMTYwLjA3OCBMNDEuNTk3IDE3NC4zMjQgTDQyLjA3NiAxNzkuMzk1IEw0Mi41NTUgMTgwLjM2MCBMNDMuMDMzIDE5NS4zMzEgTDQ0Ljk0OSAyMTguNzUyIEw0NS42NjcgMjIyLjg1NyBMNDUuOTA2IDIzMS41NTAgTDQ3LjU4MiAyNTIuMDc0IEw0Ny4xMDMgMjUzLjA0MCBMMzkuOTIxIDI1My4yODEgTDM4LjcyNCAyNTQuMjQ3IEwzOC40ODUgMjU2LjE3OSBMNDAuMTYxIDI1OC4zNTIgTDQ1LjE4OCAyNjAuMjgzIEw0Ni42MjQgMjYxLjk3NCBMNDguMDYxIDI2Mi42OTggTDUwLjIxNSAzMTAuMjY2IEw1MC42OTQgMzQ2LjQ4NCBMNTEuNjUxIDM0OC42NTggTDUzLjA4OCAzNTAuMTA2IEw1NS43MjEgMzUxLjMxNCBMNTkuNTUxIDM1MC44MzEgTDYxLjQ2NiAzNDkuMzgyIEw2Mi45MDMgMzQ2LjcyNiBMNjIuNDI0IDMwMy4yNjMgTDYwLjI2OSAyNjQuNjMwIEw2MC45ODggMjYzLjkwNSBMNjUuMDU3IDI2My40MjIgTDczLjY3NSAyNjAuNTI1IEw4MS4zMzYgMjU2LjY2MiBMMTA2LjQ3MiAyNDIuMTc0IEwxMDcuOTA4IDI0Mi4xNzQgTDEwNy40MjkgMjYyLjIxNSBMMTA3LjY2OSAzMTUuMzM2IEwxMDguNjI2IDMyNC4yNzAgTDExMS40OTkgMzQyLjYyMSBMMTEyLjkzNSAzNDguNDE2IEwxMTQuNjExIDM1MC41ODkgTDExNy40ODQgMzUyLjI4MCBMMTIxLjMxNCAzNTIuNTIxIEwxMjQuNDI2IDM1MS4zMTQgTDEyNy4wNTkgMzQ4LjE3NSBMMTI3Ljc3NyAzNDUuNzYwIEwxMjcuNzc3IDM0My4zNDYgTDEyNC42NjUgMzI3Ljg5MiBMMTIyLjc1MCAzMTQuMTI5IEwxMjEuNzkzIDI3NC41MzAgTDEyMS43OTMgMjQ1LjU1NCBMMTIyLjI3MSAyNDEuOTMzIEwxMjIuMjcxIDIzMy45NjQgTDEyMi45OTAgMjMyLjk5OSBMMTM0LjI0MSAyMjcuMjA0IEwxMzkuNTA3IDIyMy44MjMgTDE0OC4zNjUgMjE4Ljk5NCBMMTUxLjQ3NyAyMTcuNzg3IEwxNTIuOTEzIDIxNi41NzkgTDE1OC4xODAgMjE0LjE2NSBMMTkzLjg0OSAxOTQuNjA3IEwxOTUuNzY0IDE5Mi42NzUgTDE5Ni45NjEgMTkwLjUwMiBMMTk3LjIwMCAxODYuODgwIEwxOTUuNTI1IDE4My4wMTcgTDE5MS45MzQgMTgwLjYwMiBMMTg3LjE0NiAxODAuNjAyIEwxNDkuODAxIDIwMS44NTAgTDE0Ny4xNjggMjAzLjc4MiBMMTMyLjA4NiAyMTIuNDc1IEwxMjcuMDU5IDIxNC44ODkgTDEyNC4xODcgMjE3LjA2MiBMMTIyLjc1MCAyMTcuMDYyIEwxMjMuNzA4IDE5NS44MTQgTDEyNi4xMDIgMTcwLjIxOSBMMTI3LjA1OSAxNTIuMTEwIEwxMjcuMDU5IDEzMi43OTMgTDEyNC42NjUgMTE5LjUxMyBMMTI1LjYyMyAxMTcuODIyIEwxMjMuOTQ3IDEwNS41MDggWiIvPjwvZz48Zz48cGF0aCBmaWxsPSIjMDA1MGZmIiBzdHJva2U9Im5vbmUiIGQ9Ik0zNTUuOTMwIDE3OC4yNzcgTDM1Mi45ODcgMTc4LjI3NyBMMzQ3Ljc1NSAxODAuMjM5IEwzNDQuODEyIDE4My41MDkgTDM0My41MDQgMTg2Ljc3OSBMMzM5LjU4MCAyMzAuMjcxIEwzMzUuNjU2IDI1OS43MDEgTDMzNS42NTYgMjY0LjYwNiBMMzI2LjQ5OSAzMjUuNDI5IEwzMTkuOTU5IDM1NC4yMDYgTDMxMy40MTkgMzc0LjQ4MCBMMzA4Ljg0MSAzODQuOTQ0IEwzMDQuOTE3IDM5MS44MTEgTDMwMS42NDcgMzk1LjczNSBMMjk1LjEwNyAzOTUuNzM1IEwyODYuOTMyIDM4NS45MjUgTDI3OS43MzggMzcxLjIxMCBMMjczLjg1MiAzNTEuNTkwIEwyNjkuOTI4IDMzMS45NjkgTDI2Ni42NTcgMzA2LjEzNiBMMjY1LjM0OSAyODguMTUxIEwyNjQuMDQxIDI1My4xNjEgTDI2Mi43MzMgMjM5Ljc1NCBMMjYwLjc3MSAyMzAuOTI1IEwyNjEuNDI1IDIwOS42NjkgTDI2MC4xMTcgMjA4LjY4OCBMMjU3LjgyOCAyMDkuNjY5IEwyNTYuNTIwIDIyOS45NDQgTDI1My45MDQgMjQ1LjMxMyBMMjUyLjI2OSAyNzAuNDkyIEwyNTIuNTk2IDI5OC4yODggTDI1NS44NjYgMzI5LjAyNiBMMjYxLjc1MiAzNTguNzg0IEwyNjUuMDIyIDM3MC44ODMgTDI3MC4yNTUgMzg1LjI3MSBMMjc1LjQ4NyAzOTUuNzM1IEwyODIuMDI3IDQwNS4yMTggTDI4Ny4yNTkgNDEwLjEyNCBMMjkxLjE4MyA0MTIuMDg2IEwyOTkuNjg1IDQxMy4zOTQgTDMwNy4yMDYgNDEzLjM5NCBMMzExLjEzMCA0MTIuMDg2IEwzMTcuMDE2IDQwNi44NTMgTDMyMi45MDIgMzk3LjY5NyBMMzI4LjEzNCAzODcuMjMzIEwzMzQuMDIwIDM3MS44NjQgTDMzNy45NDUgMzU5LjExMSBMMzQ1Ljc5MyAzMjUuNzU2IEwzNTEuNjc5IDI5Mi4wNzUgTDM1Ni45MTEgMjU3LjczOSBMMzU3LjU2NSAyNDguNTgzIEwzNTguODczIDI0Mi4wNDMgTDM2NS4wODYgMTkxLjY4NCBMMzY0Ljc1OSAxODUuNzk4IEwzNjIuNzk3IDE4Mi4yMDEgTDM1OS41MjcgMTc5LjU4NSBaIi8+PC9nPjxnPjxwYXRoIGZpbGw9IiMwMDUwZmYiIHN0cm9rZT0ibm9uZSIgZD0iTTYwOC44MzcgNzMuNDM3IEw2MDYuODQ1IDc0LjQ1NCBMNjAzLjg1NiA3OS41NDAgTDU5MS41NjggMTExLjA2OCBMNTg1LjkyMiAxMzAuNzMxIEw1NzEuOTczIDE3Mi43NjggTDU2My4zMzggMjAyLjk0MSBMNTYyLjY3NCAyMDcuMDA5IEw1NTcuMzYwIDIyMi42MDMgTDU0OC4zOTMgMjQyLjk0NCBMNTQ2LjA2OSAyNDcuMDEyIEw1NDMuMDgwIDI0OS43MjUgTDU0MS40MTkgMjQ4LjM2OSBMNTM5Ljc1OSAyMzkuODkzIEw1MzkuNzU5IDIzMC4wNjIgTDU0MS4wODcgMjExLjc1NSBMNTQxLjA4NyAxNTMuNzg0IEw1NDAuNDIzIDEzMi40MjYgTDUzOC40MzAgMTE1LjEzNiBMNTM3Ljc2NiA5OS41NDEgTDUzNi43NzAgOTUuODEyIEw1MzQuMTEzIDkzLjc3OCBMNTMwLjc5MiA5NC40NTYgTDUyNy40NzEgOTcuNTA3IEw1MjQuMTQ5IDEwMi41OTIgTDUxOS41MDAgMTEyLjA4NSBMNTEzLjg1NCAxMjcuMDAxIEw1MDcuNTQ0IDE1MC4zOTMgTDUwNC44ODcgMTYyLjkzNyBMNTAzLjU1OSAxNzMuNDQ2IEw1MDAuOTAyIDE4Ni4zMjkgTDUwMC45MDIgMTkwLjA1OCBMNDk1LjU4OCAyMjkuNzIzIEw0OTQuMjYwIDI0NS42NTYgTDQ5Mi4yNjcgMjU5Ljg5NSBMNDkxLjkzNSAyNzQuNDczIEw0OTMuNTk1IDI4NS42NjAgTDQ5NS4yNTYgMjg3LjY5NCBMNDk3LjI0OSAyODcuNjk0IEw0OTguNTc3IDI4Ni42NzcgTDQ5OS45MDUgMjgzLjYyNiBMNTA1LjIxOSAyNjEuOTI5IEw1MDUuODgzIDI1Ni4xNjYgTDUwOC4yMDggMjQ2LjY3MyBMNTIwLjQ5NiAxNTkuMjA4IEw1MjkuMTMxIDExNi40OTIgTDUzMC40NjAgMTE0LjExOSBMNTMwLjc5MiAxMTUuODE0IEw1MjguNzk5IDEzOC41MjggTDUyOC4xMzUgMTU4Ljg2OSBMNTI4LjEzNSAyMDYuNjcwIEw1MjguNzk5IDIyMi4yNjQgTDUzMS40NTYgMjQyLjI2NiBMNTM0LjExMyAyNTAuNzQyIEw1MzYuMTA1IDI1NC4xMzIgTDUzNy43NjYgMjU1LjQ4OCBMNTQxLjA4NyAyNTYuODQ0IEw1NDUuMDcyIDI1Ni44NDQgTDU1MC4zODYgMjU0LjQ3MSBMNTU1LjAzNiAyNDkuMzg2IEw1NjYuMzI3IDIzMS43NTcgTDU3Ny4yODcgMjA1LjY1MyBMNTg1LjI1OCAxODEuMjQ0IEw1ODkuNTc1IDE2NS42NDkgTDU5MC45MDMgMTYyLjkzNyBMNTk0LjIyNSAxNTAuMzkzIEw1OTUuMjIxIDE1MC4zOTMgTDU5Mi41NjQgMTcyLjc2OCBMNTkwLjU3MSAyMDUuNjUzIEw1ODkuOTA3IDIwOC4zNjUgTDU4OS41NzUgMjY3LjAxNCBMNTkwLjU3MSAyODUuMzIxIEw1OTEuOTAwIDI5My4xMTggTDU5Ny44NzggMzEwLjc0NyBMNjAxLjg2MyAzMTkuMjIyIEw2MDcuODQxIDMyOC43MTUgTDYxMS4xNjIgMzMyLjQ0NCBMNjE0LjE1MSAzMzMuODAwIEw2MTYuODA4IDMzNC4xMzkgTDYyMC43OTMgMzMyLjc4MyBMNjIyLjc4NiAzMzAuNzQ5IEw2MjQuNDQ3IDMyNy4zNTkgTDYyNC40NDcgMzIzLjI5MSBMNjE3LjgwNCAzMTIuNDQyIEw2MTIuODIzIDMwMS4yNTUgTDYwOC44MzcgMjg4LjAzMyBMNjA3LjUwOSAyNzguMjAyIEw2MDYuODQ1IDI2NC42NDEgTDYwNy41MDkgMjA4LjM2NSBMNjEwLjE2NiAxNzQuODAyIEw2MTAuODMwIDE1Ni44MzUgTDYxMS44MjYgMTUxLjA3MSBMNjEyLjgyMyAxMzMuNzgyIEw2MTUuODEyIDEwMy45NDkgTDYxNS40ODAgODUuOTgxIEw2MTQuMTUxIDc3LjUwNSBMNjEyLjE1OSA3NC4xMTUgWiIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg3NTMgNjIpIHNjYWxlKDAuMzYyNzc2IDAuMzU5NDc3KSB0cmFuc2xhdGUoLTIzMCAtNDE4KSI+PHBhdGggZD0iTTIwOCAxMDQ1IFEyNjAgNzAwIDM2OSAzNDMgUTQzMCA2MjAgNTE0IDgyNSBRNTkwIDEwMzAgNjY4IDEwOTAgTTI2MSA4MzkgUTQ0NSA3NjcgNjcyIDcwMCIgc3Ryb2tlLXdpZHRoPSIyOCIvPjwvZz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSg5NzcgMTIyKSBzY2FsZSgwLjMwMTU4NyAwLjI4NjY1MikgdHJhbnNsYXRlKC0yMTYgLTQ5MykiPjxwYXRoIGQ9Ik0xOTAgMTA1MyBRMjE1IDEwMDAgMTkwIDQ4MCBMNDkwIDEwMzAgUTQ1NSA3NTAgNTI0IDM4NSIgc3Ryb2tlLXdpZHRoPSIzMSIvPjwvZz48L2c+PC9zdmc+';translation.hidden=kills<17;world.appendChild(translation);
    const missingMessage=document.createElement('div');missingMessage.className='c17-missing-message';missingMessage.hidden=true;missingMessage.setAttribute('role','status');missingMessage.textContent='You left the porta potty unlocked… it looks like one of your markers went missing!';wall.appendChild(missingMessage);
    let missingBlue=false,missingTimer=0;
    function clearMissingMessage(){clearTimeout(missingTimer);missingMessage.hidden=true;}
    function unlockHuman(){translation.hidden=false;missingBlue=true;blueMarker.hidden=true;blueMarker.disabled=true;if(color==='blue')chooseColor('black');missingMessage.hidden=false;missingTimer=setTimeout(clearMissingMessage,4200);}
    function restoreMarker(){clearMissingMessage();missingBlue=false;blueMarker.hidden=false;blueMarker.disabled=false;}
    function showScore(){score.textContent=kills>0&&kills<17?String(kills):'';score.hidden=kills===0||kills>=17;}
    showScore();
    let flyTimer=0,flyMotion=null,fx=0,fy=0,flyAngle=0,flyState='hidden',anchor=null,tap=null,lastCamera=null;
    const flyRandom=(a,b)=>a+Math.random()*(b-a);
    const flyReduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    function stopFly(){clearTimeout(flyTimer);flyMotion?.cancel();flyMotion=null;fly.hidden=true;flyState='hidden';anchor=null;tap=null;lastCamera=null;fly.classList.remove('squashed');}
    function flyLater(fn,ms){clearTimeout(flyTimer);flyTimer=setTimeout(()=>{if(!wall.hidden&&!document.hidden&&!flyReduced.matches)fn();else stopFly();},ms);}
    function flyPose(px,py,angle){return `translate(${px}px,${py}px) rotate(${angle}deg)`;}
    function flyPlace(){if(!anchor)return;fx=x+anchor.x*scale-5;fy=y+anchor.y*scale-5;fly.style.transform=flyPose(fx,fy,flyAngle);}
    function flySpawn(){const w=view.clientWidth,h=view.clientHeight;if(w<50||h<50){flyLater(flySpawn,1000);return;}anchor={x:(flyRandom(w*.12,w*.88)-x)/scale,y:(flyRandom(h*.18,h*.78)-y)/scale};flyAngle=flyRandom(0,360);fly.hidden=false;flyState='rest';flyPlace();flyLater(flyCrawl,flyRandom(1400,3500));}
    function flyCrawl(){if(!anchor)return;const angle=flyRandom(0,Math.PI*2),distance=flyRandom(8,28);flyAngle=angle*180/Math.PI+90;const from={...anchor},to={x:clamp(anchor.x+Math.cos(angle)*distance/scale,0,W),y:clamp(anchor.y+Math.sin(angle)*distance/scale,0,H)};flyState='crawl';const start=performance.now(),duration=flyRandom(250,650);function step(now){if(flyState!=='crawl')return;const t=Math.min(1,(now-start)/duration);anchor={x:from.x+(to.x-from.x)*t,y:from.y+(to.y-from.y)*t};flyPlace();if(t<1)requestAnimationFrame(step);else{flyState='rest';flyLater(flyCrawl,flyRandom(1000,4000));}}requestAnimationFrame(step);}
    function flyEscape(){if(flyState==='hidden'||flyState==='squash')return;tap=null;anchor=null;flyState='escape';clearTimeout(flyTimer);flyMotion?.cancel();const tx=fx<view.clientWidth/2?-20:view.clientWidth+20;flyMotion=fly.animate([{transform:flyPose(fx,fy,flyAngle)},{transform:flyPose(tx,fy+flyRandom(-70,70),flyAngle)}],{duration:220,fill:'forwards'});flyMotion.onfinish=()=>{flyMotion.cancel();flyMotion=null;fly.hidden=true;flyState='hidden';flyLater(flySpawn,flyRandom(2500,6500));};}
    function flyCamera(){const now=performance.now(),old=lastCamera;lastCamera={x,y,scale,now};if(!anchor)return;const beforeX=fx,beforeY=fy;flyPlace();if(flyState==='squash')return;if(fx<-12||fy<-12||fx>view.clientWidth||fy>view.clientHeight){flyEscape();return;}if(old&&scale!==old.scale){const dt=Math.max(16,now-old.now),speed=Math.abs(Math.log(scale/old.scale))/dt;const p=[...pointers.values()];const cx=p.length>=2?(p[0].x+p[1].x)/2:view.clientWidth/2,cy=p.length>=2?(p[0].y+p[1].y)/2:view.clientHeight/2;if(speed>.003&&Math.hypot(beforeX+5-cx,beforeY+5-cy)<95)flyEscape();}}
    // Each kill leaves a separate wall-space decal until the wall is closed.
    const flyRemains=document.createElement('div');flyRemains.className='c17-fly-remains';world.appendChild(flyRemains);
    function leaveFlyRemains(){
      if(!anchor)return;
      const mark=document.createElement('canvas');mark.width=64;mark.height=64;
      const size=16/scale;
      mark.style.cssText=`left:${anchor.x-size/2}px;top:${anchor.y-size/2}px;width:${size}px;height:${size}px;transform:rotate(${flyAngle+flyRandom(-35,35)}deg)`;
      const ctx=mark.getContext('2d');if(!ctx)return;
      ctx.scale(4,4);
      const oval=(a,b,rx,ry,angle,color)=>{ctx.beginPath();ctx.ellipse(a,b,rx,ry,angle,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();};
      oval(8,8,4.7,2.9,.2,'#77752d99');
      for(let i=0;i<9;i++){const a=flyRandom(0,Math.PI*2),r=flyRandom(2,6.6);oval(8+Math.cos(a)*r,8+Math.sin(a)*r,flyRandom(.25,1.1),flyRandom(.2,.65),a,i%2?'#a6a34bb0':'#57532a99');}
      oval(7.9,8,2.8,1.6,.3,'#a4a044');oval(8.8,8.3,1.5,.8,.3,'#c3bd65');
      oval(5.6,7.1,2.8,1.15,-.6,'#c5c8be88');oval(10.4,9.1,2.7,1.1,.7,'#c5c8be88');
      ctx.strokeStyle='#27251e';ctx.lineWidth=.48;ctx.lineCap='round';
      for(let i=0;i<3;i++){for(const side of [-1,1]){const yy=6.5+i*1.15;ctx.beginPath();ctx.moveTo(8+side*.7,yy);ctx.lineTo(8+side*2.4,yy+flyRandom(-1,1));ctx.lineTo(8+side*3.4,yy+flyRandom(-1.5,1.5));ctx.stroke();}}
      oval(8,8,1.65,1.1,.3,'#29271f');oval(7.5,6.9,.95,.65,.3,'#1e1d19');
      flyRemains.appendChild(mark);
    }
    function squashFly(){clearTimeout(flyTimer);flyState='squash';tap=null;leaveFlyRemains();fly.classList.add('squashed');kills++;showScore();if(kills===17)unlockHuman();try{localStorage.setItem(scoreKey,String(kills));}catch(_){}flyLater(()=>{fly.hidden=true;fly.classList.remove('squashed');anchor=null;flyState='hidden';flyLater(flySpawn,kills===17&&missingBlue?4400:flyRandom(1800,4500));},850);}
    function startFly(){stopFly();if(!document.hidden&&!flyReduced.matches)flyLater(flySpawn,flyRandom(1000,3500));}
    function flyDistance(p){return Math.hypot(p.x-fx-5,p.y-fy-5);}
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stopFly();else if(!wall.hidden&&!infinity)startFly();});
    flyReduced.addEventListener?.('change',()=>{if(flyReduced.matches)stopFly();else if(!wall.hidden&&!infinity)startFly();});
    const colors = {black:'#171719', red:'#cd2228', blue:'#174aaf'};
    let x=0, y=0, scale=1, restoreFocus=null, drawMode=false, color='black';
    let gesture=null, active=null, session=[], saved=[], frame=0, noticeTimer=0, saving=false;
    let dbPromise=null, loaded=false, suppressTouch=false;
    const pointers = new Map();
    const clamp = (v,a,b) => Math.max(a,Math.min(b,v));
    const minScale = () => Math.max(view.clientWidth/(W*.46), view.clientHeight/(H*.46));
    const maxScale = () => Math.max(minScale(), 2.4);
    function paint() {
      x=W*scale<view.clientWidth ? (view.clientWidth-W*scale)/2 : clamp(x,view.clientWidth-W*scale,0);
      y=H*scale<view.clientHeight ? (view.clientHeight-H*scale)/2 : clamp(y,view.clientHeight-H*scale,0);
      world.style.transform=`translate(${x}px,${y}px) scale(${scale})`;
      flyCamera();
      // Keep the SVG paint surface bounded to the visible wall, without changing ink coordinates.
      const left=Math.max(0,Math.floor(-x/scale)-32), top=Math.max(0,Math.floor(-y/scale)-32);
      const right=Math.min(W,Math.ceil((view.clientWidth-x)/scale)+32), bottom=Math.min(H,Math.ceil((view.clientHeight-y)/scale)+32);
      const iw=Math.max(1,right-left), ih=Math.max(1,bottom-top);
      ink.style.left=`${left}px`; ink.style.top=`${top}px`;
      ink.style.width=`${iw}px`; ink.style.height=`${ih}px`;
      ink.setAttribute('viewBox',`${left} ${top} ${iw} ${ih}`);
      for(const item of world.querySelectorAll('.c17-wall-panel,.c17-wall-vent,.c17-drawing-art,.c17-wall-note,.c17-wall-pipe')) {
        const visible=item.offsetLeft+item.offsetWidth>=left-160 && item.offsetLeft<=right+160 && item.offsetTop+item.offsetHeight>=top-160 && item.offsetTop<=bottom+160;
        item.style.visibility=visible?'':'hidden';
      }

    }
    function requestPaint() {if(!frame)frame=requestAnimationFrame(()=>{frame=0;paint();});}
    // Infinity Wall R15: living emerald iris and independent, true projected-shadow lock; R14 terrain and all other scenes preserved.
    const rabbit=world.querySelector('.c17-drawing-rabbit');
    let infinity=null, infinityLayer=null, cosmos=null, starCanvas=null, starContext=null, lavaPlanet=null, planetSurface=null, infinityFrame=0, terrainSettle=0;
    const blackDepth=1.45;
    const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
    function rabbitAperture(){
      if(!rabbit.complete||!rabbit.naturalWidth)return null;
      // The center and safe inner ellipse are measured from the approved 2:1 drawing.
      const w=rabbit.offsetWidth,h=rabbit.offsetHeight;
      return {x:rabbit.offsetLeft+w*.685,y:rabbit.offsetTop+h*.825,rx:w*.065,ry:h*.045};
    }
    function atRabbit(cx,cy){
      if(drawMode)return false;
      const a=rabbitAperture();if(!a)return false;
      return Math.hypot((cx-x-a.x*scale)/(a.rx*scale),(cy-y-a.y*scale)/(a.ry*scale))<=1;
    }
    let seed=17017;
    const randomStar=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    const stars=Array.from({length:260},()=>({angle:randomStar()*Math.PI*2,phase:randomStar(),speed:.065+randomStar()*.15,size:.35+randomStar()*1.1,tint:randomStar(),light:.25+randomStar()*.6}));
    function makeInfinityLayer(){
      if(infinityLayer)return;
      infinityLayer=document.createElement('div');infinityLayer.className='c17-infinity-layer';infinityLayer.hidden=true;
      infinityLayer.setAttribute('aria-hidden','true');
      cosmos=document.createElement('img');cosmos.alt='';cosmos.draggable=false;
      starCanvas=document.createElement('canvas');starContext=starCanvas.getContext('2d');
      infinityLayer.append(cosmos,starCanvas);view.appendChild(infinityLayer);
      cosmos.addEventListener('load',requestInfinityPaint);
    }
    function requestInfinityPaint(){
      if(!infinity||infinityFrame)return;
      infinityFrame=requestAnimationFrame(()=>{infinityFrame=0;if(infinity)paintInfinity();});
    }
    // Shared wall-style camera: independent position and magnification, no destination tracking.
    // Coordinates are measured from the galaxy entrance at zoom 1, in viewport-sized units.
    const galaxySites={lava:{x:.69,y:.43,diameter:1.55}};
    function galaxyScale(d=infinity.depth){return Math.exp(Math.max(0,d-blackDepth));}
    function galaxyMaxDepth(w,h){return blackDepth+Math.log(Math.max(1,Math.min(w,h)*1.6/galaxySites.lava.diameter));}
    function galaxyProjection(site,d,w,h){
      const z=galaxyScale(d);
      return {x:w/2+(site.x*w-infinity.gx)*z,y:h/2+(site.y*h-infinity.gy)*z,size:site.diameter*z};
    }
    // INFINITY WALL DISCOVERY MAP — edit these two normalized atlas coordinates to relocate the next hidden gate.
    // This spot is cooled basalt beside a fork in the incandescent fracture, NOT tied to screen pixels.
    const surfaceSite={u:710/1536,v:391/768,reach:.26,maxZoom:42};
    // INFINITY R14 — DISCOVERY MAP (private editor coordinates, normalized 0–1).
    // Four archaeological detail sites; all are inspectable, only the last conceals the emerald.
    // The emerald never appears on the overview. Pinch deep into a particular fractured slab.
    const ritualSite={u:surfaceSite.u,v:surfaceSite.v,spanX:60,spanY:40,gemX:0.8051,gemY:0.7048721,gemRX:0.00105,gemRY:0.00185};
    const ruinDetailPatches=[[0.063151,0.1191406,0.2578125,0.2539062,0,0],[0.6575521,0.1650391,0.15625,0.2138672,1,0],[0.1497396,0.6152344,0.2278646,0.2929688,0,1],[0.7643229,0.671875,0.0800781,0.0976562,1,1]];
    // Each tile is [left,top,width,height,tileColumn,tileRow]; detail is sampled in world UVs.
    const gemCrop={"x":101,"y":12,"w":1052,"h":1231};
    const villageSpec={"w":1672,"h":941,"house":{"x":1000,"y":529,"w":245}};
    const houseBounds={x:198,y:192,w:738,h:1023};
    const houseSpec={w:1152,h:1340,door:[[439,753],[449,741],[563,732],[576,741],[571,769],[563,791],[567,955],[566,991],[555,1000],[540,992],[457,985],[443,979],[451,936],[440,911],[438,875],[435,831],[439,789]],hinge:567,centerY:865,leaf:{x:430,y:725,w:153,h:285}};
    let ritualImage=null,ritualPixels=null,houseImage=null,housePage=null,doorLeaf=null,irisArt=null,villageImage=null,villageReady=false,irisPulse=0,gemDetailImage=null,gemDetailPixels=null,irisFeather=null;
    let charlotte17Image=null,charlotte17Ready=false,shadowPulse=0;
    let ruinsDetailImage=null,ruinsDetailPixels=null;
    function prepareJourneyAssets(){
      prepareIrisTexture();
      if(!charlotte17Image){
        const im=new Image();charlotte17Image=im;im.decoding="async";
        im.onload=()=>{if(charlotte17Image===im&&infinity){charlotte17Ready=true;requestInfinityPaint();}};
        im.onerror=()=>console.warn("Infinity Charlotte17 asset missing: Wall.Infinity.Charlotte17.JPG");
        im.src="Wall.Infinity.Charlotte17.JPG";
      }
      if(!ritualImage){
        const map=new Image();ritualImage=map;map.decoding='async';
        map.onload=()=>{
          if(ritualImage!==map||!infinity)return;
          try{
            const c=document.createElement('canvas');c.width=map.naturalWidth;c.height=map.naturalHeight;
            const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(map,0,0);
            ritualPixels={w:c.width,h:c.height,data:ctx.getImageData(0,0,c.width,c.height).data};
            c.width=c.height=1;requestInfinityPaint();
          }catch(e){console.warn('Infinity ritual texture unavailable',e);}
        };
        map.onerror=()=>console.warn('Infinity ritual asset missing: Wall.Infinity.Ruins.R14.PNG');
        map.src='Wall.Infinity.Ruins.R14.PNG';
      }
      if(!ruinsDetailImage){
        const im=new Image();ruinsDetailImage=im;im.decoding='async';
        im.onload=()=>{
          if(ruinsDetailImage!==im||!infinity)return;
          try{
            const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;
            const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);
            ruinsDetailPixels={w:c.width,h:c.height,data:g.getImageData(0,0,c.width,c.height).data};
            c.width=c.height=1;requestInfinityPaint();
          }catch(e){console.warn('Infinity ruins detail unavailable',e);}
        };
        im.onerror=()=>console.warn('Infinity ruins detail missing: Wall.Infinity.Ruins.Detail.R14.PNG');
        im.src='Wall.Infinity.Ruins.Detail.R14.PNG';
      }
      if(!gemDetailImage){
        const im=new Image();gemDetailImage=im;im.decoding='async';
        im.onload=()=>{
          if(gemDetailImage!==im||!infinity)return;
          try{
            const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;
            const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);
            gemDetailPixels={w:c.width,h:c.height,data:g.getImageData(0,0,c.width,c.height).data};
            c.width=c.height=1;requestInfinityPaint();
          }catch(e){console.warn('Infinity emerald detail unavailable',e);}
        };
        im.onerror=()=>console.warn('Infinity emerald detail asset missing: Wall.Infinity.Emerald.R12.PNG');
        im.src='Wall.Infinity.Emerald.R12.PNG';
      }
      if(!villageImage){
        const im=new Image();villageImage=im;im.decoding='async';
        im.onload=()=>{if(villageImage===im&&infinity){villageReady=true;requestInfinityPaint();}};
        im.onerror=()=>console.warn('Infinity village asset missing: Wall.Infinity.Village.R12.PNG');
        im.src='Wall.Infinity.Village.R12.PNG';
      }
      if(!houseImage){
        const im=new Image();houseImage=im;im.decoding='async';
        im.onload=()=>{if(houseImage===im&&infinity){try{buildHouseLayers(im);requestInfinityPaint();}catch(e){console.warn('Infinity drawing unavailable',e);}}};
        im.onerror=()=>console.warn('Infinity house asset missing: Wall.Infinity.Charlotte.JPG');
        im.src='Wall.Infinity.Charlotte.JPG';
      }
    }
    function disposeJourneyAssets(){
      if(charlotte17Image){charlotte17Image.onload=charlotte17Image.onerror=null;charlotte17Image.removeAttribute("src");}
      charlotte17Image=null;charlotte17Ready=false;clearTimeout(shadowPulse);shadowPulse=0;
      if(irisGrowthMask){irisGrowthMask.width=irisGrowthMask.height=1;}irisGrowthMask=irisGrowthField=irisGrowthPixels=null;
      if(irisTextureImage){irisTextureImage.onload=irisTextureImage.onerror=null;irisTextureImage.removeAttribute('src');}
      irisTextureImage=null;irisTextureReady=false;irisWarpSource=null;irisWarpField=null;
      for(const c of irisWarpCache.values()){c.width=c.height=1;}irisWarpCache.clear();
      if(irisTerrainCache){irisTerrainCache.c.width=irisTerrainCache.c.height=1;irisTerrainCache=null;}
      if(shadowCastCanvas){shadowCastCanvas.width=shadowCastCanvas.height=1;shadowCastCanvas=null;}
      if(shadowMasks){shadowMasks.c.width=shadowMasks.c.height=1;shadowMasks=null;}
      if(ruinsDetailImage){ruinsDetailImage.onload=ruinsDetailImage.onerror=null;ruinsDetailImage.removeAttribute('src');}
      ruinsDetailImage=ruinsDetailPixels=null;
      if(ritualImage){ritualImage.onload=ritualImage.onerror=null;ritualImage.removeAttribute('src');}
      if(houseImage){houseImage.onload=houseImage.onerror=null;houseImage.removeAttribute('src');}
      if(villageImage){villageImage.onload=villageImage.onerror=null;villageImage.removeAttribute('src');}
      if(gemDetailImage){gemDetailImage.onload=gemDetailImage.onerror=null;gemDetailImage.removeAttribute('src');}
      gemDetailImage=gemDetailPixels=null;
      clearTimeout(irisPulse);irisPulse=0;villageReady=false;villageImage=null;
      for(const c of [housePage,doorLeaf,irisArt,irisFeather])if(c){c.width=c.height=1;}
      ritualImage=ritualPixels=houseImage=housePage=doorLeaf=irisArt=irisFeather=null;
    }
    function polygonPath(ctx,points){
      ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);
      for(let i=1;i<points.length;i++)ctx.lineTo(points[i][0],points[i][1]);
      ctx.closePath();
    }
    function buildHouseLayers(im){
      // The original photo is drawn verbatim. Only the photographed background outside
      // the paper is masked. The blue leaf, including her drawn handle, is extracted
      // from the same exact image; nothing is redrawn or reinterpreted.
      const page=document.createElement('canvas');page.width=houseSpec.w;page.height=houseSpec.h;
      const c=page.getContext('2d');
      c.save();c.clip(new Path2D("M 426,412 C 417,390 419,372 425,341 C 429,317 439,296 458,279 C 472,266 483,261 495,267 C 522,277 539,301 541,325 C 546,353 541,376 527,393 L 517,402 C 528,415 536,429 538,444 C 553,444 564,451 565,478 L 565,509 C 587,505 605,518 604,550 C 624,546 634,552 635,566 C 637,579 628,597 621,606 C 639,594 655,602 663,618 C 667,626 655,648 649,650 C 671,646 685,651 694,670 C 700,682 698,694 691,704 C 712,695 727,698 731,710 C 735,718 726,727 722,729 C 743,718 749,730 742,747 C 739,761 726,777 717,788 C 733,778 748,776 767,784 C 786,788 805,803 814,820 C 817,835 806,862 802,866 C 794,871 784,858 781,846 C 780,829 767,824 753,824 C 739,823 723,836 714,845 C 694,863 678,892 666,922 C 656,946 639,977 630,998 L 601,1006 578,990 573,995 C 576,1011 578,1018 585,1027 L 599,1031 594,1044 601,1076 C 614,1081 632,1091 643,1096 L 655,1115 653,1138 C 671,1131 688,1134 701,1144 L 708,1161 707,1188 C 704,1198 694,1200 684,1197 C 616,1188 560,1204 495,1215 C 483,1213 484,1204 482,1192 L 481,1143 473,1104 448,1102 444,1079 443,1047 L 427,1045 423,1028 423,994 424,983 L 414,985 378,998 C 361,979 343,962 329,936 C 314,909 310,871 307,846 C 306,822 297,802 279,800 C 260,800 239,816 228,834 L 220,849 237,847 C 226,862 216,871 211,871 C 202,870 193,857 198,841 L 204,813 C 208,797 209,787 222,780 C 239,772 267,769 282,769 C 267,748 263,733 270,724 C 274,716 285,717 288,711 C 284,700 281,690 292,678 L 310,671 C 301,658 305,647 308,640 C 315,629 320,631 327,631 C 319,617 321,602 329,596 C 335,591 343,598 349,601 C 338,587 334,577 342,568 C 347,560 356,562 360,560 C 346,546 341,536 347,528 C 354,521 368,528 371,525 C 356,510 352,497 362,486 C 373,476 379,488 384,483 C 371,467 374,458 386,452 C 394,447 397,455 402,452 C 396,441 402,430 411,424 C 419,418 424,420 426,412 Z M 538,329 C 535,302 541,272 555,253 L 570,237 581,219 594,213 607,218 615,219 632,211 639,193 650,192 663,200 674,215 688,231 706,220 729,200 747,195 758,200 770,222 792,225 819,220 841,209 850,197 861,194 874,208 884,217 902,215 920,203 929,196 935,197 936,204 927,226 917,246 902,260 878,271 855,272 829,287 798,298 783,312 770,319 757,310 747,297 734,290 714,309 698,326 694,334 681,336 674,346 660,355 650,355 638,347 619,350 595,346 565,340 Z M 622,338 L 636,340 632,368 629,437 625,503 624,551 613,557 613,506 618,437 618,393 603,393 593,390 586,376 577,367 568,379 559,366 553,353 546,355 537,369 532,375 529,367 538,355 545,345 556,347 566,361 570,362 577,355 584,352 591,356 600,370 608,380 618,381 Z M 535,337 L 547,343 546,359 548,386 545,417 545,452 534,450 533,408 537,378 Z"));
      c.drawImage(im,0,0,im.naturalWidth,im.naturalHeight,0,0,1152,1536);c.restore();
      const b=houseSpec.leaf,leaf=document.createElement('canvas');leaf.width=b.w;leaf.height=b.h;
      const lc=leaf.getContext('2d');
      lc.translate(-b.x,-b.y);polygonPath(lc,houseSpec.door);lc.clip();lc.drawImage(page,0,0);
      housePage=page;doorLeaf=leaf;
    }
    function localGem(l){
      const site={u:ritualSite.u+(ritualSite.gemX-.5)*ritualSite.spanX/1536,v:ritualSite.v+(ritualSite.gemY-.5)*ritualSite.spanY/768};
      const base=surfacePin(l.planet,l.w,l.h,site);if(!base)return null;
      const px=surfacePin(l.planet,l.w,l.h,{u:site.u+ritualSite.gemRX*ritualSite.spanX/1536,v:site.v});
      const py=surfacePin(l.planet,l.w,l.h,{u:site.u,v:site.v+ritualSite.gemRY*ritualSite.spanY/768});
      if(!px||!py)return null;
      return {x:base.x*l.zoom+l.tx,y:base.y*l.zoom+l.ty,rx:Math.max(3,Math.hypot(px.x-base.x,px.y-base.y)*l.zoom),ry:Math.max(3,Math.hypot(py.x-base.x,py.y-base.y)*l.zoom)};
    }
    function gemRadius(l){const p=localGem(l);return p?Math.sqrt(p.rx*p.ry):8;}
    function startEmerald(l,w,h){
      const pos=localGem(l);if(!pos||!ritualPixels)return null;
      const r=gemRadius(l);
      return {kind:'iris',base:{...l},origin:{...pos},x:pos.x,y:pos.y,r0:r,z:1,limit:Math.max(1.1,Math.max(w,h)*1.14/r)};
    }
    // R15 — LIVING EMERALD. Original photographic-style macro iris texture is
    // embedded in main.js; no separate request or additional image upload.
    // The original gem and terrain remain the first frame exactly.
    let irisTextureImage=null,irisTextureReady=false,irisTerrainCache=null,irisWarpSource=null,irisWarpField=null;
    const irisWarpCache=new Map();
    const irisTextureSource='data:image/webp;base64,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';
    function prepareIrisTexture(){
      if(irisTextureImage)return;
      const i=new Image();irisTextureImage=i;i.decoding='async';
      i.onload=()=>{if(i!==irisTextureImage)return;irisTextureReady=true;irisArt=null;irisWarpSource=null;irisWarpCache.clear();requestInfinityPaint();};
      i.onerror=()=>console.warn('Infinity embedded iris texture could not decode');
      i.src=irisTextureSource;
    }
    function buildIrisArt(){
      if(irisArt)return irisArt;
      const c=document.createElement('canvas');c.width=c.height=1200;
      const g=c.getContext('2d'),r=600;
      if(irisTextureReady&&irisTextureImage){
        const iw=irisTextureImage.naturalWidth||irisTextureImage.width,ih=irisTextureImage.naturalHeight||irisTextureImage.height;
        // Centred on the actual pupil, not on the imperfect outer border of the art.
        const side=Math.min(iw,ih)*.946,sx=iw*.488-side/2,sy=ih*.483-side/2;
        g.drawImage(irisTextureImage,sx,sy,side,side,0,0,1200,1200);
      }else{
        const f=g.createRadialGradient(r,r,r*.10,r,r,r);f.addColorStop(0,'#000');f.addColorStop(.23,'#193626');f.addColorStop(.56,'#40613b');f.addColorStop(.90,'#162c16');f.addColorStop(1,'#020704');g.fillStyle=f;g.fillRect(0,0,1200,1200);
      }
      g.globalCompositeOperation='destination-in';
      const feather=g.createRadialGradient(r,r,r*.865,r,r,r);
      feather.addColorStop(0,'#fff');feather.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=feather;g.fillRect(0,0,1200,1200);
      g.globalCompositeOperation='source-over';irisArt=c;return c;
    }
    function eyePupilRadius(progress,time=performance.now()/1000){
      const form=smooth((progress-.18)/.27),contract=smooth((progress-.50)/.46);
      const breathe=(.012*Math.sin(time*1.24)+.006*Math.sin(time*.47+1.3))*smooth((progress-.48)/.17);
      return .119+form*(.22-.081*contract+breathe);
    }
    function warpedIrisArt(radius){
      // Radial tissue actually deforms as the pupil opens and contracts. The
      // lacy folds are sampled from the same source and compressed outward,
      // rather than occluded by a featureless animated black circle.
      const key=Math.round(radius*144)/144;
      if(key<.126)return buildIrisArt();
      if(irisWarpCache.has(key)){
        const c=irisWarpCache.get(key);irisWarpCache.delete(key);irisWarpCache.set(key,c);return c;
      }
      const source=buildIrisArt(),n=864,half=n/2;
      if(!irisWarpSource)irisWarpSource=source.getContext('2d',{willReadFrequently:true}).getImageData(0,0,source.width,source.height);
      const src=irisWarpSource.data,sw=irisWarpSource.width,sh=irisWarpSource.height,sr=sw/2;
      if(!irisWarpField){
        const field=irisWarpField=new Float32Array(n*n*2);
        for(let y=0,i=0;y<n;y++)for(let x=0;x<n;x++,i++){
          const dx=(x+.5-half)/half,dy=(y+.5-half)/half,a=Math.atan2(dy,dx);
          field[2*i]=Math.hypot(dx,dy);field[2*i+1]=1+.008*Math.sin(a*13)+.006*Math.sin(a*23+.7);
        }
      }
      const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d'),im=g.createImageData(n,n),d=im.data;
      const old=.119,field=irisWarpField,fac=sr/half;
      for(let y=0,i=0;y<n;y++){
        const dy=y+.5-half;
        for(let x=0;x<n;x++,i++){
          const rr=field[i*2],wr=key*field[i*2+1],j=i*4;
          if(rr>=1)continue;
          if(rr<wr*.985){d[j+3]=255;continue;}
          const r0=old+Math.max(0,rr-wr)*(1-old)/(1-wr),k=fac*r0/rr;
          const xx=clamp(sr+(x+.5-half)*k,0,sw-1.001),yy=clamp(sh/2+dy*k,0,sh-1.001);
          const x0=xx|0,y0=yy|0,fx=xx-x0,fy=yy-y0,aa=(y0*sw+x0)*4,bb=aa+4,cc=aa+sw*4,dd=cc+4;
          const q0=(1-fx)*(1-fy),q1=fx*(1-fy),q2=(1-fx)*fy,q3=fx*fy,blend=smooth((rr-wr*.985)/Math.max(.004,key*.035));
          d[j]=(src[aa]*q0+src[bb]*q1+src[cc]*q2+src[dd]*q3)*blend;
          d[j+1]=(src[aa+1]*q0+src[bb+1]*q1+src[cc+1]*q2+src[dd+1]*q3)*blend;
          d[j+2]=(src[aa+2]*q0+src[bb+2]*q1+src[cc+2]*q2+src[dd+2]*q3)*blend;
          d[j+3]=src[aa+3]*q0+src[bb+3]*q1+src[cc+3]*q2+src[dd+3]*q3;
        }
      }
      g.putImageData(im,0,0);irisWarpCache.set(key,c);
      if(irisWarpCache.size>5){const k=irisWarpCache.keys().next().value,oldc=irisWarpCache.get(k);oldc.width=oldc.height=1;irisWarpCache.delete(k);}
      return c;
    }
    // A distinctly organic network: crooked paired capillaries branch across
    // the dark emerald, thickening and disappearing into the newly living tissue.
    const irisRoots=(()=>{
      let seed=181717;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
      const out=[],TAU=Math.PI*2;
      for(let i=0;i<18;i++){
        const a=i*TAU/18+(rnd()-.5)*.32,start=.09+rnd()*.12,end=.71+rnd()*.31,delay=rnd()*.26,bend=(rnd()-.5)*.64;
        const main=Array.from({length:35},(_,k)=>{
          const t=k/34,r=start+(end-start)*t,angle=a+bend*Math.sin(t*2.65)+.05*Math.sin(t*15+i)*t;
          return [Math.cos(angle)*r,Math.sin(angle)*r];
        });
        out.push({v:main,start:delay,width:.008+rnd()*.010});
        for(let k=0;k<4;k++){
          const j=8+k*5+(rnd()*3|0),p=main[j],sign=rnd()>.5?1:-1,angle=a+bend*.35+sign*(.32+rnd()*.80),len=.15+rnd()*.21;
          const child=Array.from({length:17},(_,m)=>{const q=m/16,b=angle+sign*.32*Math.sin(q*2.9)+.06*Math.sin(q*14+j);return [p[0]+Math.cos(b)*q*len,p[1]+Math.sin(b)*q*len];});
          out.push({v:child,start:delay+j/34*.57,width:.0029+rnd()*.0035});
        }
      }
      return out;
    })();
    function growIrisVeins(ctx,r,progress){
      if(progress<=0)return;
      const p=smooth((progress-.025)/.49),fade=1-smooth((progress-.39)/.28),time=performance.now()/1000;
      if(fade<.001)return;
      ctx.save();ctx.globalAlpha=fade;ctx.lineCap='round';ctx.lineJoin='round';
      // Blunt ends hidden within the facets rather than an electric starburst.
      ctx.beginPath();ctx.ellipse(0,0,r*(.72+.25*p),r*(.82+.12*p),.13,0,Math.PI*2);ctx.clip();
      for(let i=0;i<irisRoots.length;i++){
        const path=irisRoots[i],extent=clamp((p-path.start)/.66,0,1)*(path.v.length-1);
        if(extent<.02)continue;const tip=Math.floor(extent),a=path.v[tip],b=path.v[Math.min(tip+1,path.v.length-1)],f=extent-tip;
        ctx.beginPath();ctx.moveTo(path.v[0][0]*r,path.v[0][1]*r);
        for(let k=1;k<=tip;k++)ctx.lineTo(path.v[k][0]*r,path.v[k][1]*r);
        ctx.lineTo((a[0]+(b[0]-a[0])*f)*r,(a[1]+(b[1]-a[1])*f)*r);
        const pulse=.5+.5*Math.sin(time*1.8-i*.83);
        ctx.strokeStyle='rgba(4,13,10,.87)';ctx.lineWidth=Math.max(.65,path.width*r*3.3);ctx.stroke();
        ctx.strokeStyle='rgba(78,110,50,.77)';ctx.lineWidth=Math.max(.48,path.width*r*1.7);ctx.stroke();
        ctx.strokeStyle='rgba(193,227,155,'+(.28+.43*pulse)+')';ctx.lineWidth=Math.max(.30,path.width*r*.35);ctx.stroke();
      }
      ctx.restore();
    }
    let irisGrowthMask=null,irisGrowthField=null,irisGrowthPixels=null;
    function growingIrisArt(progress,material){
      if(!irisFeather){irisFeather=document.createElement('canvas');irisFeather.width=irisFeather.height=900;}
      const c=irisFeather,g=c.getContext('2d'),size=288;
      g.globalCompositeOperation='source-over';g.clearRect(0,0,c.width,c.height);g.drawImage(material,0,0,c.width,c.height);
      if(!irisGrowthMask){
        irisGrowthMask=document.createElement('canvas');irisGrowthMask.width=irisGrowthMask.height=size;
        irisGrowthPixels=irisGrowthMask.getContext('2d').createImageData(size,size);
        irisGrowthField=new Float32Array(size*size*2);
        for(let y=0;y<size;y++)for(let x=0;x<size;x++){
          const dx=(x+.5-size/2)/(size/2),dy=(y+.5-size/2)/(size/2),a=Math.atan2(dy,dx),rr=Math.hypot(dx,dy),i=y*size+x;
          // Interlocking irregular lobes and dark clefts open at different rates.
          const lobe=.22*Math.sin(a*5+rr*5)+.14*Math.cos(a*9-rr*8)+.07*Math.sin(a*17+rr*14);
          const crease=.065*Math.cos(dx*16+dy*10)+.055*Math.sin(dx*24-dy*18);
          irisGrowthField[i*2]=rr+(lobe+crease)*Math.min(1,rr*2.4);
          irisGrowthField[i*2+1]=rr;
          irisGrowthPixels.data[i*4]=irisGrowthPixels.data[i*4+1]=irisGrowthPixels.data[i*4+2]=255;
        }
      }
      const amount=smooth((progress-.15)/.53),front=.075+amount*1.23,soft=.035+.145*(1-amount);
      for(let i=0;i<size*size;i++){
        const rr=irisGrowthField[i*2+1],edge=irisGrowthField[i*2]*(1-amount*.74)+rr*amount*.74;
        const a=smooth((front-edge+soft)/soft)*smooth((1.03-rr)/.063);
        irisGrowthPixels.data[i*4+3]=Math.round(255*a*smooth((progress-.075)/.15));
      }
      irisGrowthMask.getContext('2d').putImageData(irisGrowthPixels,0,0);
      g.globalCompositeOperation='destination-in';g.drawImage(irisGrowthMask,0,0,c.width,c.height);g.globalCompositeOperation='source-over';
      return c;
    }
    function irisLids(ctx,r,progress,time){
      // Overlapping, translucent orbital folds darken the limbal edge; the
      // tissue beneath remains visible through the passing membrane.
      const weight=smooth((progress-.43)/.20)*(1-smooth((progress-.84)/.13));
      if(weight<.001)return;
      const blink=Math.pow(Math.max(0,Math.sin(time*.76+.4)),24)*.20*weight;
      ctx.save();ctx.beginPath();ctx.arc(0,0,r*.99,0,Math.PI*2);ctx.clip();
      ctx.globalAlpha=weight*.87;
      const top=-r*(.77-blink),bottom=r*(.83-blink*.27);
      const upper=ctx.createLinearGradient(0,-r,0,top+r*.34);
      upper.addColorStop(0,'rgba(0,3,0,.99)');upper.addColorStop(.27,'rgba(1,7,2,.75)');upper.addColorStop(.63,'rgba(3,13,4,.29)');upper.addColorStop(1,'rgba(3,10,3,0)');
      ctx.fillStyle=upper;ctx.fillRect(-r,-r,r*2,r*.82);
      const lower=ctx.createLinearGradient(0,bottom-r*.30,0,r);lower.addColorStop(0,'rgba(0,6,2,0)');lower.addColorStop(.56,'rgba(4,13,4,.20)');lower.addColorStop(1,'rgba(0,4,1,.88)');
      ctx.fillStyle=lower;ctx.fillRect(-r,r*.33,r*2,r*.68);
      ctx.restore();
    }
    function drawIris(ctx,x,y,r,angle,alpha){
      if(alpha<=0||r<=0||!Number.isFinite(r))return;
      ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.globalAlpha=alpha;
      ctx.drawImage(warpedIrisArt(eyePupilRadius(1)),-r,-r,r*2,r*2);ctx.restore();
    }
    function renderIrisJourney(ctx,j,w,h){
      const r=j.r0*j.z,progress=clamp(Math.log(j.z)/Math.max(.001,Math.log(j.limit)),0,1),time=performance.now()/1000;
      ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);
      const covers=r*.955>=Math.hypot(Math.max(j.x,w-j.x),Math.max(j.y,h-j.y));
      if(!covers||progress<.73){
        // The stone under a still or breathing eye is cached. Active pinch/pan
        // invalidates it, so every transition remains pinned to the gem itself.
        const stamp=[w,h,j.x,j.y,j.z,!!infinity.interactive].join('|');
        if(!irisTerrainCache||irisTerrainCache.stamp!==stamp){
          const c=irisTerrainCache?irisTerrainCache.c:document.createElement('canvas'),k=Math.min(1.25,Math.sqrt(700000/(w*h)));
          c.width=Math.max(1,Math.ceil(w*k));c.height=Math.max(1,Math.ceil(h*k));
          const g=c.getContext('2d');g.setTransform(c.width/w,0,0,c.height/h,0,0);g.fillStyle='#000';g.fillRect(0,0,w,h);
          const l={...j.base,zoom:j.base.zoom*j.z,tx:j.x+(j.base.tx-j.origin.x)*j.z,ty:j.y+(j.base.ty-j.origin.y)*j.z};
          renderNearWorld(g,l.planet,w,h,l);
          // Existing angular crystal is gradually absorbed into the surrounding
          // organic dark limbus. Select its emerald hue in place, never repaint
          // the neutral basalt or replace the whole screen with a new picture.
          const dissolve=smooth((progress-.27)/.43);
          if(dissolve>.001){
            const im=g.getImageData(0,0,c.width,c.height),d=im.data,cx=j.x*c.width/w,cy=j.y*c.height/h,rr=r*c.width/w;
            for(let yy=0,ii=0;yy<c.height;yy++)for(let xx=0;xx<c.width;xx++,ii+=4){
              const dx=(xx-cx)/rr,dy=(yy-cy)/rr,length=Math.hypot(dx,dy);
              if(length>1.32)continue;
              const green=smooth((d[ii+1]-d[ii]-5)/24)*smooth((d[ii+1]-d[ii+2]+14)/24),near=smooth((1.32-length)/.24);
              const f=dissolve*near*green*(.83+.09*Math.sin(dx*17+dy*9));
              d[ii]*=1-f*.93;d[ii+1]*=1-f*.88;d[ii+2]*=1-f*.90;
            }
            g.setTransform(1,0,0,1,0,0);g.putImageData(im,0,0);
          }
          irisTerrainCache={c,stamp};
        }
        ctx.drawImage(irisTerrainCache.c,0,0,w,h);
      }
      if(progress>.015){
        ctx.save();ctx.translate(j.x,j.y);
        // Sparse living veins emerge from the crack first; fleshy iris crypts
        // spread in their wake. At the cap, the gem has completely become iris.
        growIrisVeins(ctx,r,progress);
        if(progress>.079){
          const warped=warpedIrisArt(eyePupilRadius(progress,time));
          const material=progress>=.72?warped:growingIrisArt(progress,warped);
          ctx.drawImage(material,-r,-r,r*2,r*2);
        }
        irisLids(ctx,r,progress,time);
        ctx.restore();
      }
      if(progress>.38&&!irisPulse&&!infinity.interactive){
        irisPulse=setTimeout(()=>{irisPulse=0;if(infinity&&infinity.journey===j)requestInfinityPaint();},84);
      }
    }
    function villageWidth(j){return j.baseW*j.z;}
    function villageTransform(j){
      const width=villageWidth(j),s=width/villageSpec.w;
      return {s,left:j.x-width/2,top:j.y-villageSpec.h*s/2};
    }
    function photoTransform(j){
      const v=villageTransform(j),b=villageSpec.house,s=v.s*b.w/houseBounds.w;
      return {s,left:v.left+b.x*v.s-houseBounds.x*s,top:v.top+b.y*v.s-houseBounds.y*s};
    }
    function houseWidth(j){return photoTransform(j).s*houseBounds.w;}
    function photoPoint(j,x,y){const t=photoTransform(j);return {x:t.left+x*t.s,y:t.top+y*t.s};}
    function pointInDoor(j,x,y){
      const tr=photoTransform(j),px=(x-tr.left)/tr.s,py=(y-tr.top)/tr.s;
      let inside=false;const a=houseSpec.door;
      for(let i=0,k=a.length-1;i<a.length;k=i++){
        const p=a[i],q=a[k];if((p[1]>py)!==(q[1]>py)&&px<(q[0]-p[0])*(py-p[1])/(q[1]-p[1])+p[0])inside=!inside;
      }
      return inside;
    }
    function renderHousePage(ctx,j,opening=0){
      if(!housePage)return;
      const tr=photoTransform(j);
      ctx.save();ctx.translate(tr.left,tr.top);ctx.scale(tr.s,tr.s);ctx.drawImage(housePage,0,0);
      if(opening>.00001&&doorLeaf){
        // The black doorway stays in the exact original footprint. The leaf swings
        // inward on the right-hand hinge; its original marker and handle move together.
        ctx.save();polygonPath(ctx,houseSpec.door);ctx.clip();ctx.fillStyle='#000';ctx.fillRect(houseSpec.leaf.x,houseSpec.leaf.y,houseSpec.leaf.w,houseSpec.leaf.h);
        const theta=opening*Math.PI*.485,cos=Math.cos(theta),sin=Math.sin(theta),b=houseSpec.leaf,hx=houseSpec.hinge,cy=houseSpec.centerY;
        const n=32,step=b.w/n;
        for(let i=0;i<n;i++){
          const sx=i*step,sx1=(i+1)*step,wx=b.x+sx,wx1=b.x+sx1;
          const project=x=>hx+(x-hx)*cos/(1+Math.abs(x-hx)/b.w*.34*sin);
          const dx=project(wx),dx1=project(wx1),k=1/(1+Math.abs((wx+wx1)/2-hx)/b.w*.40*sin);
          ctx.drawImage(doorLeaf,sx,0,Math.min(step+.45,b.w-sx),b.h,dx,cy+(b.y-cy)*k,Math.max(.02,dx1-dx+.22),b.h*k);
        }
        if(opening>.15){
          const edge=ctx.createLinearGradient(hx-45,0,hx,0);edge.addColorStop(0,'rgba(0,0,0,0)');edge.addColorStop(1,'rgba(0,0,0,.30)');
          ctx.fillStyle=edge;ctx.fillRect(hx-45,b.y,45,b.h);
        }
        ctx.restore();
      }
      ctx.restore();
    }
    function renderHouseJourney(ctx,j,w,h,doorFactor=1){
      ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);
      const t=Math.log(j.z),p=j.parent;
      // The candy world enters as a small drawing INSIDE the pupil, with the same anchor.
      if(p&&j.z<4){
        const r=p.r0*p.z*j.z;
        drawIris(ctx,j.x,j.y,r,0,1-smooth((j.z-2.0)/2));
      }
      const v=villageTransform(j);
      ctx.globalAlpha=smooth((t+.015)/.58);
      if(villageReady&&villageImage)ctx.drawImage(villageImage,v.left,v.top,villageSpec.w*v.s,villageSpec.h*v.s);
      renderHousePage(ctx,j,smooth(Math.log(doorFactor)/Math.log(2.9)));
      ctx.globalAlpha=1;
    }
    // R15 — Charlotte's shadow lock. The original photographed drawing is unchanged.
    // Each sculpture is independently rotated around its own centre. The meshes are
    // inverse-projected from her actual contours through a point light; this preserves
    // the correct silhouette without showing obvious extruded digits to the viewer.
    const shadowSpec={
      card:[[102,112],[964,128],[965,989],[50,955]],cx:506,cy:548,unit:300,
      outlines:[
        [[289,417],[422,415],[435,430],[442,455],[441,714],[430,740],[412,754],[386,759],[355,752],[340,734],[332,507],[315,497],[277,478],[270,465],[270,442],[276,426]],
        [[560,415],[790,422],[813,430],[823,449],[821,464],[811,485],[770,555],[685,722],[665,751],[638,761],[613,756],[592,744],[573,727],[569,710],[585,680],[680,509],[565,502],[545,494],[534,478],[530,458],[528,438],[536,425],[552,418]]
      ],
      limit:20,wallZ:3.0,light:[-.25,-6.0,-8.9],maskSize:128,threshold:.86,
      initial:[{yaw:-.55,pitch:.75},{yaw:.45,pitch:.55}]
    };
    let shadowMeshes=null,shadowMasks=null;
    function shadowCross(a,b,c){return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);}
    function triangulateShadow(poly){
      const area=poly.reduce((sum,p,i)=>sum+p[0]*poly[(i+1)%poly.length][1]-p[1]*poly[(i+1)%poly.length][0],0),dir=area>=0?1:-1;
      const ids=poly.map((_,i)=>i),tris=[];
      const inside=(p,a,b,c)=>dir*shadowCross(a,b,p)>=-1e-9&&dir*shadowCross(b,c,p)>=-1e-9&&dir*shadowCross(c,a,p)>=-1e-9;
      for(let guard=0;ids.length>3&&guard<poly.length*poly.length;guard++){
        let clipped=false;
        for(let i=0;i<ids.length;i++){
          const u=ids[(i+ids.length-1)%ids.length],v=ids[i],w=ids[(i+1)%ids.length],a=poly[u],b=poly[v],c=poly[w];
          if(dir*shadowCross(a,b,c)<=1e-9)continue;
          if(ids.some(k=>k!==u&&k!==v&&k!==w&&inside(poly[k],a,b,c)))continue;
          tris.push([a,b,c]);ids.splice(i,1);clipped=true;break;
        }
        if(!clipped)break;
      }
      if(ids.length===3)tris.push(ids.map(i=>poly[i]));
      return tris;
    }
    function buildShadowMeshes(){
      if(shadowMeshes)return shadowMeshes;
      const {cx,cy,unit,wallZ,light}=shadowSpec;
      const midpoint=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
      const subdivide=(t,n,out)=>{
        if(!n){out.push(t);return;}
        const [a,b,c]=t,ab=midpoint(a,b),bc=midpoint(b,c),ca=midpoint(c,a);
        for(const tri of [[a,ab,ca],[ab,b,bc],[ca,bc,c],[ab,bc,ca]])subdivide(tri,n-1,out);
      };
      shadowMeshes=shadowSpec.outlines.map((outline,id)=>{
        const poly=outline.map(p=>[(p[0]-cx)/unit,(p[1]-cy)/unit]);
        const c=poly.reduce((a,p)=>[a[0]+p[0]/poly.length,a[1]+p[1]/poly.length],[0,0]);
        // Thickness, ridges and a twisting spine are defined in ray space. The
        // sculptural depth varies considerably, yet all features stay within
        // the intended wall silhouette at the solution. No rendered digit decal.
        const height=(p,side)=>{
          const u=p[0]-c[0],v=p[1]-c[1],sg=id===0?1:-1;
          const spine=.29*Math.sin(v*4.7+u*2.8+id*1.4)+.19*Math.sin(u*9.8-v*3.1)+sg*.33*v;
          const thick=.35+.17*(.5+.5*Math.sin(v*6.1-u*7.4+id))+.075*Math.sin(u*14+v*7);
          return (id===0?-1.62:-.12)+spine+(side===0?-thick*.75:thick*.82);
        };
        const at=(p,side)=>{
          const z=height(p,side),k=(z-light[2])/(wallZ-light[2]);
          return [light[0]+(p[0]-light[0])*k,light[1]+(p[1]-light[1])*k,z];
        };
        const tris=[];for(const t of triangulateShadow(poly))subdivide(t,2,tris);
        const faces=[];
        for(const t of tris){
          faces.push({v:t.map(p=>at(p,0)),type:'face'});
          faces.push({v:t.slice().reverse().map(p=>at(p,1)),type:'face'});
        }
        for(let i=0;i<poly.length;i++){
          const a=poly[i],b=poly[(i+1)%poly.length];
          for(let k=0;k<4;k++){
            const q=k/4,r=(k+1)/4,p0=[a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q],p1=[a[0]+(b[0]-a[0])*r,a[1]+(b[1]-a[1])*r];
            const f=at(p0,0),g=at(p1,0),h=at(p1,1),j=at(p0,1);
            faces.push({v:[f,g,h],type:'edge'},{v:[f,h,j],type:'edge'});
          }
        }
        const points=faces.flatMap(f=>f.v),pivot=points.reduce((a,p)=>a.map((x,i)=>x+p[i]/points.length),[0,0,0]);
        return {pivot,faces:faces.map(f=>({type:f.type,v:f.v.map(p=>p.map((x,i)=>x-pivot[i]))}))};
      });
      return shadowMeshes;
    }
    function rotateShadow(v,yaw,pitch){
      const [x,y,z]=v,cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
      const X=x*cy+z*sy,Z=z*cy-x*sy;return [X,y*cp-Z*sp,y*sp+Z*cp];
    }
    function faceNormal(v){
      const a=v[0],b=v[1],c=v[2],x=b[0]-a[0],y=b[1]-a[1],z=b[2]-a[2],u=c[0]-a[0],t=c[1]-a[1],q=c[2]-a[2],n=[y*q-z*t,z*u-x*q,x*t-y*u],l=Math.hypot(...n)||1;
      return n.map(a=>a/l);
    }
    function makeShadowState(){return shadowSpec.initial.map(p=>({...p}));}
    function shadowGeometry(j){
      return buildShadowMeshes().map((mesh,id)=>{
        const {yaw,pitch}=j.pieces[id];
        return mesh.faces.map(face=>{
          const v=face.v.map(p=>rotateShadow(p,yaw,pitch).map((x,i)=>x+mesh.pivot[i]));
          return {v,type:face.type,id,z:(v[0][2]+v[1][2]+v[2][2])/3};
        });
      });
    }
    function castShadow(v){
      const {light,wallZ}=shadowSpec;
      const k=(wallZ-light[2])/Math.max(.15,v[2]-light[2]);
      return [light[0]+(v[0]-light[0])*k,light[1]+(v[1]-light[1])*k];
    }
    function shadowPose(j,w,h){
      const t=clamp(Math.log(j.z)/Math.log(j.limit),0,1),age=j.solvedAt===null?0:Math.max(0,performance.now()-j.solvedAt);
      // Portrait layout: bodies suspended above their projected shadows. The whole
      // scene grows continuously from a single speck in the doorway.
      const s=Math.min(w*.277,h*.204)*Math.pow(j.z/j.limit,.91),k=smooth((t-.2)/.8);
      return {s,x:j.x+(w*.51-j.x)*k,y:j.y+(h*.67-j.y)*k,age,t};
    }
    function shadowProject(v,p){return [p.x+v[0]*p.s,p.y+v[1]*p.s];}
    function shadowTargetPoint(v,m){return [m.n*.5+v[0]*m.s,m.n*.49+v[1]*m.s];}
    function shadowMaskState(){
      if(shadowMasks)return shadowMasks;
      const n=shadowSpec.maskSize,s=n*.25,c=document.createElement('canvas');c.width=c.height=n;
      const g=c.getContext('2d',{willReadFrequently:true}),m={n,s,c,g,targets:[]};
      for(const outline of shadowSpec.outlines){
        g.clearRect(0,0,n,n);g.fillStyle='#fff';polygonPath(g,outline.map(p=>shadowTargetPoint([(p[0]-shadowSpec.cx)/shadowSpec.unit,(p[1]-shadowSpec.cy)/shadowSpec.unit],m)));g.fill();
        const im=g.getImageData(0,0,n,n).data,a=new Uint8Array(n*n);
        for(let i=0;i<a.length;i++)a[i]=im[i*4+3]>110?1:0;
        m.targets.push(a);
      }
      shadowMasks=m;return m;
    }
    function shadowOneScore(faces,id){
      const m=shadowMaskState(),{g,n}=m;
      g.clearRect(0,0,n,n);g.fillStyle='#fff';
      for(const f of faces){polygonPath(g,f.v.map(v=>shadowTargetPoint(castShadow(v),m)));g.fill();}
      const im=g.getImageData(0,0,n,n).data,a=m.targets[id];let hit=0,union=0;
      // Intersection-over-union of the actual projected mesh silhouette with
      // Charlotte's traced drawing. No preset rotation or automatic snap.
      for(let i=0;i<a.length;i++){const b=im[i*4+3]>110?1:0;if(a[i]&&b)hit++;if(a[i]||b)union++;}
      return hit/Math.max(1,union);
    }
    function shadowScores(j,geometry=shadowGeometry(j)){
      if(!j.matches)j.matches=[];
      return geometry.map((faces,id)=>{
        const p=j.pieces[id],last=j.matches[id];
        if(last&&last.yaw===p.yaw&&last.pitch===p.pitch)return last.score;
        const score=shadowOneScore(faces,id);
        j.matches[id]={yaw:p.yaw,pitch:p.pitch,score};return score;
      });
    }
    function shadowHitTriangle(p,a,b,c){
      const x=shadowCross(a,b,p),y=shadowCross(b,c,p),z=shadowCross(c,a,p);
      return (x>=-.8&&y>=-.8&&z>=-.8)||(x<=.8&&y<=.8&&z<=.8);
    }
    function pickShadow(j,x,y,w,h){
      if(j.solvedAt!==null||j.z<j.limit*.64)return -1;
      const p=shadowPose(j,w,h),geom=shadowGeometry(j),hits=[];
      for(let i=0;i<geom.length;i++){
        for(const f of geom[i]){
          const tri=f.v.map(v=>shadowProject(v,p));
          if(shadowHitTriangle([x,y],...tri))hits.push({i,z:f.z});
        }
      }
      if(hits.length)return hits.sort((a,b)=>a.z-b.z)[0].i;
      // A modest touch margin is useful on a phone, but dragging the wall or
      // shadow itself cannot rotate both objects.
      const near=buildShadowMeshes().map((v,i)=>({i,d:Math.hypot(x-(p.x+v.pivot[0]*p.s),y-(p.y+v.pivot[1]*p.s))})).sort((a,b)=>a.d-b.d)[0];
      return near&&near.d<Math.max(20,p.s*.33)?near.i:-1;
    }
    function renderCharlotteCard(ctx,x,y,s,reveal,alpha){
      if(!charlotte17Ready||reveal<=0||alpha<=0)return;
      const q=s/shadowSpec.unit;
      ctx.save();ctx.translate(x,y);ctx.scale(q,q);ctx.translate(-shadowSpec.cx,-shadowSpec.cy);
      polygonPath(ctx,shadowSpec.card);ctx.clip();
      // The paper grows around the light-made numbers; untouched paper texture
      // and handwritten digits replace the projected shadows without the table.
      if(reveal<.999){
        const points=[];
        for(let i=0;i<112;i++){const a=i*Math.PI*2/112,f=1+.055*Math.sin(a*7)+.025*Math.sin(a*17);points.push([shadowSpec.cx+Math.cos(a)*830*reveal*f,shadowSpec.cy+Math.sin(a)*830*reveal*f]);}
        polygonPath(ctx,points);ctx.clip();
      }
      ctx.globalAlpha=alpha;ctx.drawImage(charlotte17Image,0,0,1080,1440);ctx.restore();
    }
    let shadowCastCanvas=null;
    function renderShadowJourney(ctx,j,w,h){
      ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);
      const p=shadowPose(j,w,h),{s,x,y,age,t}=p;
      const locked=j.solvedAt!==null,white=locked?smooth(age/550):0,paper=locked?smooth((age-430)/1450):0,fade=locked?smooth((age-580)/850):0;
      const scene=smooth((t-.05)/.38),geom=shadowGeometry(j),f=geom.flat();
      // A broad pool of light falls onto the actual plane, behind and below
      // the floating pieces. The shadows are projected from the same point light
      // used by the mesh lighting. Union is rendered to a mask only once per frame.
      if(scene*(1-fade)>.001){
        ctx.save();ctx.globalAlpha=scene*(1-fade);
        const g=ctx.createRadialGradient(x,y+s*.10,s*.03,x,y-s*.62,s*3.2);
        g.addColorStop(0,'#798077');g.addColorStop(.24,'#595e55');g.addColorStop(.59,'#252b27');g.addColorStop(.83,'#0b0e0c');g.addColorStop(1,'#000');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);ctx.restore();
      }
      if(scene*(1-paper)>.001){
        if(!shadowCastCanvas){shadowCastCanvas=document.createElement('canvas');}
        if(shadowCastCanvas.width!==Math.ceil(w)||shadowCastCanvas.height!==Math.ceil(h)){shadowCastCanvas.width=Math.ceil(w);shadowCastCanvas.height=Math.ceil(h);}
        const sc=shadowCastCanvas.getContext('2d');sc.clearRect(0,0,w,h);
        const c=Math.round(white*240);sc.fillStyle='rgb('+c+','+c+','+Math.round(white*220)+')';sc.strokeStyle=sc.fillStyle;sc.lineWidth=.55;
        for(const face of f){polygonPath(sc,face.v.map(v=>shadowProject(castShadow(v),p)));sc.fill();sc.stroke();}
        ctx.save();ctx.globalAlpha=scene*(1-paper);ctx.drawImage(shadowCastCanvas,0,0,w,h);ctx.restore();
      }
      if(paper>0){
        // The projected lock sits at the exact scale of the card. Expand only
        // after solving; the photograph itself is never stretched or edited.
        const k=1+paper*.018;renderCharlotteCard(ctx,x+(w/2-x)*paper,y+(h*.52-y)*paper,s*k,paper,1);
      }
      if((1-fade)*scene>.001){
        f.sort((a,b)=>b.z-a.z);
        const light=shadowSpec.light;
        ctx.save();ctx.globalAlpha=(1-fade)*smooth(t*3+.13);
        for(const face of f){
          let n=faceNormal(face.v);if(n[2]>0)n=n.map(v=>-v);
          const c=face.v[0],lv=light.map((a,i)=>a-c[i]),ln=Math.hypot(...lv)||1,L=lv.map(v=>v/ln);
          const diffuse=clamp(n[0]*L[0]+n[1]*L[1]+n[2]*L[2],0,1);
          const H=[L[0],L[1],L[2]-1],hn=Math.hypot(...H)||1,spec=Math.pow(clamp((n[0]*H[0]+n[1]*H[1]+n[2]*H[2])/hn,0,1),14);
          const rim=Math.pow(1-Math.abs(n[2]),3),warm=face.type==='edge'?6:0,highlight=spec*93+rim*13;
          const b=24+diffuse*100+highlight+(j.selected===face.id?8:0);
          const r=Math.round(clamp(b+warm,0,255)),gg=Math.round(clamp(b+3,0,255)),bb=Math.round(clamp(b+10-warm,0,255));
          const v=face.v.map(v=>shadowProject(v,p));polygonPath(ctx,v);ctx.fillStyle='rgb('+r+','+gg+','+bb+')';ctx.fill();
          ctx.strokeStyle=ctx.fillStyle;ctx.lineWidth=.38;ctx.stroke();
        }
        ctx.restore();
      }
      if(locked&&age<2050&&!shadowPulse)shadowPulse=setTimeout(()=>{shadowPulse=0;if(infinity&&infinity.journey===j)requestInfinityPaint();},28);
    }
    function checkShadowLock(j){
      if(!charlotte17Ready||j.solvedAt!==null||j.z<j.limit*.96)return;
      const scores=shadowScores(j);
      if(scores.every(v=>v>=shadowSpec.threshold)){j.selected=-1;j.solvedAt=performance.now();requestInfinityPaint();}
    }
    function panShadow(j,dx,dy,w,h){
      if(j.solvedAt!==null)return;
      if(j.z<j.limit*.64){j.x=clamp(j.x+dx,0,w);j.y=clamp(j.y+dy,0,h);return;}
      if(j.selected<0||j.selected>=j.pieces.length)return;
      const p=j.pieces[j.selected],wrap=a=>((a+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;
      p.yaw=wrap(p.yaw+dx*.0105);p.pitch=wrap(p.pitch+dy*.0105);checkShadowLock(j);
    }
    function shiftShadow(j,logRatio,cx,cy,previousX,previousY,w,h,pinch){
      if(j.solvedAt!==null&&logRatio>=0)return;
      const old=j.z,z=clamp(old*Math.exp(logRatio),1,j.limit);
      if(logRatio<0&&z===1){
        const remain=logRatio+Math.log(old);
        if(shadowPulse){clearTimeout(shadowPulse);shadowPulse=0;}
        infinity.journey={...j.parent};if(remain<0)shiftJourney(remain,cx,cy,cx,cy,w,h,false);return;
      }
      if(j.solvedAt!==null&&logRatio<0){j.solvedAt=null;j.pieces=makeShadowState();j.selected=-1;}
      aimZoom(j,z,cx,cy,previousX,previousY);j.x=clamp(j.x,0,w);j.y=clamp(j.y,0,h);
      if(pinch)checkShadowLock(j);
    }
    function renderJourney(ctx,w,h){
      const j=infinity.journey;if(!j)return false;
      if(j.kind==='iris')renderIrisJourney(ctx,j,w,h);
      else if(j.kind==='house')renderHouseJourney(ctx,j,w,h);
      else if(j.kind==='shadow')renderShadowJourney(ctx,j,w,h);
      else if(j.kind==='door'){
        const hcam={...j.parent,z:j.parent.z*j.z,x:j.x,y:j.y};
        renderHouseJourney(ctx,hcam,w,h,j.z);
      }
      return true;
    }
    function aimZoom(j,z,cx,cy,previousX,previousY){
      const f=z/j.z;j.x=cx-(previousX-j.x)*f;j.y=cy-(previousY-j.y)*f;j.z=z;
    }
    function journeyPan(dx,dy,w,h){
      const j=infinity.journey;if(!j)return;
      if(j.kind==='shadow'){panShadow(j,dx,dy,w,h);return;}
      j.x+=dx;j.y+=dy;
      // Prevent accidentally dragging the entire stage irrecoverably out of reach.
      const reach=j.kind==='iris'?j.r0*j.z:villageWidth(j.kind==='door'?{...j.parent,z:j.parent.z*j.z}:j);
      const ry=j.kind==='iris'?reach:reach*villageSpec.h/villageSpec.w/2;
      j.x=clamp(j.x,-reach*.57,w+reach*.57);j.y=clamp(j.y,-ry*.95,h+ry*.95);
    }
    function armDoorGesture(cx,cy){
      const j=infinity&&infinity.journey;
      if(infinity){
        infinity.doorArmed=!!(j&&j.kind==='house'&&j.z>=j.limit-1e-6&&pointInDoor(j,cx,cy));
        infinity.shadowArmed=!!(j&&j.kind==='door'&&j.z>=j.limit-1e-6&&pointInDoor({...j.parent,z:j.parent.z*j.z,x:j.x,y:j.y},cx,cy));
      }
    }
    function shiftJourney(logRatio,cx,cy,previousX,previousY,w,h,pinch){
      const j=infinity.journey;if(!j)return;
      if(j.kind==='shadow'){shiftShadow(j,logRatio,cx,cy,previousX,previousY,w,h,pinch);return;}
      const old=j.z,z=clamp(old*Math.exp(logRatio),1,j.limit);
      aimZoom(j,z,cx,cy,previousX,previousY);
      if(logRatio<0&&z===1){
        const remain=logRatio+Math.log(old);
        if(j.kind==='iris'){
          infinity.local={...j.base,tx:j.base.tx+j.x-j.origin.x,ty:j.base.ty+j.y-j.origin.y};
          infinity.journey=null;
          if(remain<0)shiftLocal(remain,cx,cy,cx,cy,w,h,false);
        }else{
          const p={...j.parent,x:j.x,y:j.y};infinity.journey=p;
          if(remain<0)shiftJourney(remain,cx,cy,cx,cy,w,h,false);
        }
        return;
      }
      const rem=logRatio-Math.log(z/old);
      if(rem<=.000001||!pinch)return;
      if(j.kind==='iris'&&housePage&&villageReady){
        const pr=j.r0*j.z*.258;
        if(Math.hypot(cx-j.x,cy-j.y)>pr*.88)return;
        const baseW=Math.max(24,Math.min(Math.min(w,h)*.58,pr*1.5));
        const houseFraction=villageSpec.house.w/villageSpec.w;
        infinity.doorArmed=false;
        infinity.journey={kind:'house',parent:{...j},baseW,x:j.x,y:j.y,z:1,limit:Math.max(1.2,Math.min(w,h)*2.35/(baseW*houseFraction))};
      }else if(j.kind==='house'){
        if(!infinity.doorArmed||!pointInDoor(j,cx,cy))return;
        infinity.doorArmed=false;
        infinity.journey={kind:'door',parent:{...j},x:j.x,y:j.y,z:1,limit:7.5};
      }else if(j.kind==='door'&&charlotte17Ready&&infinity.shadowArmed){
        const hcam={...j.parent,z:j.parent.z*j.z,x:j.x,y:j.y};
        if(!pointInDoor(hcam,cx,cy))return;
        infinity.shadowArmed=false;
        infinity.journey={kind:'shadow',parent:{...j},x:cx,y:cy,z:1,limit:shadowSpec.limit,pieces:makeShadowState(),selected:-1,solvedAt:null};
      }else return;
      shiftJourney(rem,cx,cy,cx,cy,w,h,pinch);
    }
    function planetMaxDepth(w,h){return blackDepth+Math.log(Math.max(1,Math.max(w,h)*2/galaxySites.lava.diameter));}
    function planetGeometry(p,w,h){
      const rotation=-.62+.38*smooth(p.travel/3.7);
      const distance=Math.sqrt(1+Math.pow(2.35/Math.max(.01,p.size/Math.max(1,Math.min(w,h))),2));
      const k=1/Math.sqrt(distance*distance-1);
      return {distance,k,k2:k*k,cosR:Math.cos(rotation),sinR:Math.sin(rotation)};
    }
    function surfacePin(p,w,h,site=surfaceSite){
      const {distance,k,cosR,sinR}=planetGeometry(p,w,h);
      const lon=(site.u-.5)*2*Math.PI,lat=(.5-site.v)*Math.PI;
      const ux=Math.sin(lon)*Math.cos(lat),uy=Math.sin(lat),uz=Math.cos(lon)*Math.cos(lat);
      const nx=ux*cosR-uz*sinR,nz=ux*sinR+uz*cosR;
      if(nz<1/distance)return null;
      const r=p.size/2,den=k*(distance-nz);
      return {x:p.x+r*nx/den,y:p.y-r*uy/den};
    }
    function planetProjection(d,w,h){
      const p=galaxyProjection(galaxySites.lava,d,w,h);
      return {...p,opacity:smooth((p.size-.95)/1.35),travel:Math.max(0,Math.log(p.size/4.2)/1.45)};
    }
    function panInfinity(dx,dy){
      if(!infinity||infinity.depth<blackDepth)return;
      if(infinity.journey){journeyPan(dx,dy,view.clientWidth,view.clientHeight);requestInfinityPaint();return;}
      if(infinity.local){
        const l=infinity.local;l.tx+=dx;l.ty+=dy;
        limitLocal(l,view.clientWidth,view.clientHeight);settleTerrain();requestInfinityPaint();return;
      }
      const z=galaxyScale();
      infinity.gx=clamp(infinity.gx-dx/z,-1e7,1e7);
      infinity.gy=clamp(infinity.gy-dy/z,-1e7,1e7);
      settleTerrain();requestInfinityPaint();
    }
    // Distant original cosmos map is mirrored at the boundaries, with gentle parallax.
    // The closer stars and discovery positions use one consistent, fixed spatial camera.
    function drawCosmos(ctx,d,w,h){
      if(!cosmos.complete||!cosmos.naturalWidth)return;
      const space=Math.max(0,d-blackDepth),tile=Math.max(w,h)*(1+Math.min(space,3.95)*.085+Math.max(0,space-3.95)*.045);
      const ox=w/2-tile/2-infinity.gx*tile/Math.max(w,h)*.42;
      const oy=h/2-tile/2-infinity.gy*tile/Math.max(w,h)*.42;
      const left=Math.floor(-ox/tile),top=Math.floor(-oy/tile);
      const right=Math.ceil((w-ox)/tile),bottom=Math.ceil((h-oy)/tile);
      ctx.globalAlpha=.88;
      for(let iy=top;iy<bottom;iy++)for(let ix=left;ix<right;ix++){
        const flipX=ix%2!==0,flipY=iy%2!==0;
        ctx.save();ctx.translate(ox+ix*tile+(flipX?tile:0),oy+iy*tile+(flipY?tile:0));
        ctx.scale(flipX?-1:1,flipY?-1:1);
        ctx.drawImage(cosmos,0,0,tile+.25,tile+.25);ctx.restore();
      }
      ctx.globalAlpha=1;
    }
    function drawGalaxyStars(ctx,d,w,h,weight){
      if(weight<=0)return;
      const z=galaxyScale(d),level=Math.log2(z),tier=Math.floor(level),blend=smooth(level-tier);
      const minDim=Math.min(w,h),base=minDim*.52;
      // Successive fixed grids of very small stars resolve and fade as the camera approaches.
      // No per-frame random placement, new assets, or ever-growing star arrays.
      const layers=[[tier,1-blend],[tier+1,blend]];
      for(const [layer,alpha] of layers){
        if(alpha<.001)continue;
        const cell=base/Math.pow(2,layer);
        const x0=Math.floor((infinity.gx-w/(2*z))/cell),x1=Math.floor((infinity.gx+w/(2*z))/cell);
        const y0=Math.floor((infinity.gy-h/(2*z))/cell),y1=Math.floor((infinity.gy+h/(2*z))/cell);
        for(let iy=y0;iy<=y1;iy++)for(let ix=x0;ix<=x1;ix++){
          let hash=(Math.imul(ix,73856093)^Math.imul(iy,19349663)^Math.imul(layer+1,83492791)^17017)>>>0;
          const rnd=()=>{hash=(Math.imul(hash,1664525)+1013904223)>>>0;return hash/4294967296;};
          for(let n=0;n<23;n++){
            const wx=(ix+rnd())*cell,wy=(iy+rnd())*cell;
            const size=.35+rnd()*1.1,tint=rnd(),light=.25+rnd()*.6;
            const sx=w/2+(wx-infinity.gx)*z,sy=h/2+(wy-infinity.gy)*z;
            if(sx<0||sx>w||sy<0||sy>h)continue;
            ctx.globalAlpha=weight*alpha*light*.76;
            ctx.fillStyle=tint<.14?'#bfcee8':tint>.9?'#ead9bd':'#f5f5f5';
            ctx.beginPath();ctx.arc(sx,sy,size*(.45+.37*clamp(z*cell/base,0,2)),0,Math.PI*2);ctx.fill();
          }
        }
      }
      ctx.globalAlpha=1;
    }
    // A surface map, projected onto a sphere by tracing the camera rays.
    // All rendering stays in one small reusable canvas; no 3D library or idle loop.
    // Pre-filter the actual incandescent fractures, not a solid red proxy.
    // RMS filtering preserves narrow bright fissures below one screen pixel.
    function buildPlanetAtlas(data,width,height){
      let rSum=0,gSum=0,bSum=0;
      for(let i=0;i<data.length;i+=4){
        const r=data[i],g=data[i+1],b=data[i+2];
        const heat=clamp((r-Math.max(g,b)-3)/70,0,1),e=heat*(1.10+.30*heat);
        data[i]=r*e;data[i+1]=g*e*.86;data[i+2]=b*e*.45;data[i+3]=(g+b)*.5;
        rSum+=data[i];gSum+=data[i+1];bSum+=data[i+2];
      }
      const levels=[{width,height,data}];
      while(width>24&&height>12){
        const nw=width/2,nh=height/2,next=new Uint8ClampedArray(nw*nh*4);
        for(let y=0;y<nh;y++)for(let x=0;x<nw;x++){
          const a=(y*2*width+x*2)*4,b=a+4,c=a+width*4,d=c+4,i=(y*nw+x)*4;
          for(let k=0;k<3;k++){
            const p=data[a+k],q=data[b+k],r=data[c+k],s=data[d+k];
            next[i+k]=Math.sqrt((p*p+q*q+r*r+s*s)*.25);
          }
          next[i+3]=(data[a+3]+data[b+3]+data[c+3]+data[d+3])*.25;
        }
        width=nw;height=nh;data=next;levels.push({width,height,data});
      }
      const scale=250/Math.max(1,rSum,gSum,bSum);
      const ember=[rSum,gSum,bSum].map(v=>Math.round(clamp(v*scale,0,250))).join(',');
      return {levels,ember};
    }
    function preparePlanet(){
      if(lavaPlanet)return;
      const map=new Image();lavaPlanet=map;map.decoding='async';
      map.addEventListener('load',()=>{
        if(lavaPlanet!==map||!infinity)return;
        try{
          const canvas=document.createElement('canvas'),context=canvas.getContext('2d',{willReadFrequently:true});
          if(!context)throw new Error('Planet texture canvas unavailable');
          // Separate emitted heat from reflected rock once, before filtering distant detail.
          canvas.width=1536;canvas.height=768;
          context.drawImage(map,0,0,canvas.width,canvas.height);
          const atlas=buildPlanetAtlas(context.getImageData(0,0,canvas.width,canvas.height).data,canvas.width,canvas.height);
          canvas.width=canvas.height=1;
          const surface=document.createElement('canvas'),renderer=surface.getContext('2d');
          if(!renderer)throw new Error('Planet renderer unavailable');
          planetSurface={surface,renderer,atlas,pixels:null,detail:makeTerrainNoise(),relief:makeBasaltRelief()};
        }catch(error){console.warn('Infinity planet texture unavailable',error);}
        requestInfinityPaint();
      });
      map.addEventListener('error',()=>{if(lavaPlanet===map)requestInfinityPaint();});
      map.src='Wall.Infinity.Lava.Texture.R7.PNG';
    }
    function renderPlanet(diameter,viewport,travel){
      const ps=planetSurface;
      if(!ps)return null;
      const n=Math.min(576,Math.max(40,Math.ceil(diameter*1.25/16)*16));
      if(ps.lastDiameter===diameter&&ps.lastViewport===viewport&&ps.lastTravel===travel)return ps.surface;
      if(!ps.pixels||ps.surface.width!==n){
        ps.surface.width=n;ps.surface.height=n;ps.pixels=ps.renderer.createImageData(n,n);
      }
      const pixels=ps.pixels.data;
      const span=diameter/Math.max(1,viewport);
      // Refine texture sampling continuously, without changing the underlying surface colors.
      const levels=ps.atlas.levels;
      const lod=clamp(Math.log2(levels[0].width/Math.max(1,diameter*4.5)),0,levels.length-1);
      const tier=Math.floor(lod),mix=smooth(lod-tier);
      const rotation=-.62+.38*smooth(travel/3.7);
      const distance=Math.sqrt(1+Math.pow(2.35/Math.max(.01,span),2));
      const k=1/Math.sqrt(distance*distance-1),k2=k*k;
      const map=levels[tier],low=levels[Math.min(tier+1,levels.length-1)];
      const data=map.data,mw=map.width,mh=map.height;
      const lowData=low.data,lw=low.width,lh=low.height;
      // No atmosphere halo: the almost-black crust reflects light and only the fractures emit it.
      const radius=n*.463,invR=1/radius;
      const sinR=Math.sin(rotation),cosR=Math.cos(rotation);
      const step=invR,edge=1.05;
      for(let j=0,i=0;j<n;j++){
        const qy=(n/2-j-.5)*step;
        for(let l=0;l<n;l++,i+=4){
          const qx=(l+.5-n/2)*step,r2=qx*qx+qy*qy;
          if(r2>edge*edge){pixels[i]=pixels[i+1]=pixels[i+2]=pixels[i+3]=0;continue;}
          const r=Math.sqrt(r2);
          if(r>1){pixels[i]=pixels[i+1]=pixels[i+2]=pixels[i+3]=0;continue;}
          const z=Math.sqrt(Math.max(0,1-r2)),div=1+k2*r2;
          const along=(distance-z)*k/div;
          const nx=qx*along,ny=qy*along,nz=(distance*k2*r2+z)/div;
          const ux=nx*cosR+nz*sinR,uz=nz*cosR-nx*sinR;
          const u=(Math.atan2(ux,uz)/(2*Math.PI)+.5)*mw;
          const v=(.5-Math.asin(clamp(ny,-1,1))/Math.PI)*mh;
          const a=Math.floor(u),b=clamp(Math.floor(v),0,mh-1);
          const a0=((a%mw)+mw)%mw,a1=(a0+1)%mw,b1=Math.min(b+1,mh-1);
          const fx=u-a,fy=clamp(v-b,0,1);
          const i00=(b*mw+a0)*4,i10=(b*mw+a1)*4,i01=(b1*mw+a0)*4,i11=(b1*mw+a1)*4;
          let red=(data[i00]*(1-fx)+data[i10]*fx)*(1-fy)+(data[i01]*(1-fx)+data[i11]*fx)*fy;
          let green=(data[i00+1]*(1-fx)+data[i10+1]*fx)*(1-fy)+(data[i01+1]*(1-fx)+data[i11+1]*fx)*fy;
          let blue=(data[i00+2]*(1-fx)+data[i10+2]*fx)*(1-fy)+(data[i01+2]*(1-fx)+data[i11+2]*fx)*fy;
          let rock=(data[i00+3]*(1-fx)+data[i10+3]*fx)*(1-fy)+(data[i01+3]*(1-fx)+data[i11+3]*fx)*fy;
          if(mix>.0001){
            const lu=u*lw/mw,lv=v*lh/mh;
            const x=Math.floor(lu),y=clamp(Math.floor(lv),0,lh-1);
            const x0=((x%lw)+lw)%lw,x1=(x0+1)%lw,y1=Math.min(y+1,lh-1);
            const f=lu-x,g=clamp(lv-y,0,1);
            const aa=(y*lw+x0)*4,bb=(y*lw+x1)*4,cc=(y1*lw+x0)*4,dd=(y1*lw+x1)*4;
            const lr=(lowData[aa]*(1-f)+lowData[bb]*f)*(1-g)+(lowData[cc]*(1-f)+lowData[dd]*f)*g;
            const lg=(lowData[aa+1]*(1-f)+lowData[bb+1]*f)*(1-g)+(lowData[cc+1]*(1-f)+lowData[dd+1]*f)*g;
            const lb=(lowData[aa+2]*(1-f)+lowData[bb+2]*f)*(1-g)+(lowData[cc+2]*(1-f)+lowData[dd+2]*f)*g;
            const lk=(lowData[aa+3]*(1-f)+lowData[bb+3]*f)*(1-g)+(lowData[cc+3]*(1-f)+lowData[dd+3]*f)*g;
            red+=(lr-red)*mix;green+=(lg-green)*mix;blue+=(lb-blue)*mix;rock+=(lk-rock)*mix;
          }
          // Neutral basalt stays dark even on the lit side; incandescent fractures light themselves.
          const light=clamp(nx*-.78+ny*.42+nz*.47,0,1);
          const illumination=.13+1.15*Math.pow(light,.82);
          const crust=rock*illumination;
          pixels[i]=crust+red;
          pixels[i+1]=crust+green;
          pixels[i+2]=crust+blue;
          pixels[i+3]=Math.round(255*clamp((1-r)*radius+.5,0,1));
        }
      }
      ps.renderer.putImageData(ps.pixels,0,0);
      ps.lastDiameter=diameter;ps.lastViewport=viewport;ps.lastTravel=travel;
      return ps.surface;
    }
    // Stable micro-relief is attached to the original UV map, not regenerated with the camera.
    // The existing emissive lava channels are never recolored or replaced.
    function makeTerrainNoise(){
      const n=new Uint8Array(256*256);let seed=91717;
      for(let i=0;i<n.length;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;n[i]=seed>>>24;}
      return n;
    }
    // A small seamless mineral relief field, built once. Distorted cell boundaries create
    // broken basalt plates and creases, with directional relief instead of soft random fog.
    function makeBasaltRelief(){
      const n=makeTerrainNoise(),field=new Uint8Array(256*256),cells=16,step=256/cells;
      const points=new Float32Array(cells*cells*2);
      for(let j=0;j<points.length;j++)points[j]=.14+.72*n[(j*113+17)&65535]/255;
      for(let y=0,i=0;y<256;y++)for(let x=0;x<256;x++,i++){
        const wx=x+(terrainNoise(n,x*.097+13,y*.097+61)-.5)*8;
        const wy=y+(terrainNoise(n,x*.097+93,y*.097+27)-.5)*8;
        const gx=Math.floor(wx/step),gy=Math.floor(wy/step);
        let a=1e9,b=1e9,nearest=0;
        for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
          const ix=gx+k,iy=gy+j,id=((iy&15)*cells+(ix&15))*2;
          const dx=wx-(ix+points[id])*step,dy=wy-(iy+points[id+1])*step,d=dx*dx+dy*dy;
          if(d<a){b=a;a=d;nearest=id;}else if(d<b)b=d;
        }
        const edge=Math.sqrt(b)-Math.sqrt(a),plate=smooth(edge/3.2);
        const mineral=terrainNoise(n,x*.24+37,y*.31+91),grain=terrainNoise(n,x*.57+31,y*.63+19);
        field[i]=clamp(40+plate*(62+n[(nearest*37)&65535]*.32+mineral*50+grain*28),0,255);
      }
      // Create directional shading and sharply defined creases from the height field.
      const shaded=new Uint8Array(field.length);
      for(let y=0,i=0;y<256;y++)for(let x=0;x<256;x++,i++){
        const east=field[y*256+((x+1)&255)],west=field[y*256+((x-1)&255)];
        const north=field[((y-1)&255)*256+x],south=field[((y+1)&255)*256+x];
        shaded[i]=clamp(field[i]*.78+(west-east)*.9+(north-south)*.65+32,0,255);
      }
      return shaded;
    }
    function terrainNoise(n,x,y){
      const ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy;
      const a=ix&255,b=iy&255,c=(a+1)&255,d=(b+1)&255;
      const s=fx*fx*(3-2*fx),t=fy*fy*(3-2*fy);
      return ((n[b*256+a]*(1-s)+n[b*256+c]*s)*(1-t)+(n[d*256+a]*(1-s)+n[d*256+c]*s)*t)/255;
    }
    function settleTerrain(){
      if(!infinity)return;
      infinity.interactive=true;clearTimeout(terrainSettle);
      terrainSettle=setTimeout(()=>{terrainSettle=0;if(infinity){infinity.interactive=false;requestInfinityPaint();}},140);
    }
    // Render only the visible part of the sphere. Near the surface we trace new rays through
    // the SAME map at every magnification instead of enlarging a 576px circular bitmap.
    // Local mode is a continuous magnification of the last globe projection, not a new image.
    function renderNearWorld(ctx,p,w,h,local){
      const ps=planetSurface;if(!ps)return false;
      const {distance,k,k2,cosR,sinR}=planetGeometry(p,local?local.w:w,local?local.h:h);
      const z=local?local.zoom:1,tx=local?local.tx:0,ty=local?local.ty:0;
      const cx=p.x*z+tx,cy=p.y*z+ty,radius=p.size*z/2;
      const left=Math.max(0,Math.floor(cx-radius-1)),top=Math.max(0,Math.floor(cy-radius-1));
      const right=Math.min(w,Math.ceil(cx+radius+1)),bottom=Math.min(h,Math.ceil(cy+radius+1));
      const dw=right-left,dh=bottom-top;if(dw<=0||dh<=0)return true;
      const quality=infinity.interactive?(ps.dragQuality||.87):1.45;
      const renderStart=performance.now();
      const ratio=Math.min(quality,Math.sqrt((infinity.interactive?340000:740000)/(dw*dh)));
      const cw=Math.max(1,Math.ceil(dw*ratio)),ch=Math.max(1,Math.ceil(dh*ratio));
      if(!ps.near){
        const canvas=document.createElement('canvas');
        ps.near={canvas,ctx:canvas.getContext('2d'),pixels:null};
      }
      const near=ps.near;if(!near.ctx)return false;
      if(!near.pixels||near.canvas.width!==cw||near.canvas.height!==ch){
        near.canvas.width=cw;near.canvas.height=ch;near.pixels=near.ctx.createImageData(cw,ch);
      }
      const pixels=near.pixels.data,map=ps.atlas.levels[0],data=map.data,mw=map.width,mh=map.height;
      const noise=ps.detail,reliefMap=ps.relief||(ps.relief=makeBasaltRelief()),dx=dw/cw,dy=dh/ch,inv=1/radius;
      const ritual=ritualPixels,ritualVisibility=smooth((p.size-540)/420),ru=ritualSite.u*mw,rv=ritualSite.v*mh;
      const ruinDetail=ruinsDetailPixels,detailStrength=ruinDetail?smooth((z-2.2)/4.6):0,gemReveal=smooth((z-14)/14);
      // At distant scale, these details are part of the original stone. At high
      // magnification the same coordinates resolve into real archaeological close-ups.
      // Detail resolves progressively at the density of the rays. It is absent at orbital distance.
      const density=radius/(k*(distance-1))*2*Math.PI/mw;
      const detail=smooth((density-.85)/2.7)*smooth((p.size-530)/210),f1=smooth((density-1.1)/2.2),f2=smooth((density-3.5)/7),f3=smooth((density-10)/18),f4=smooth((density-30)/45);
      for(let y=0,i=0;y<ch;y++){
        const qy=(cy-top-(y+.5)*dy)*inv;
        for(let x=0;x<cw;x++,i+=4){
          const qx=(left+(x+.5)*dx-cx)*inv,r2=qx*qx+qy*qy;
          if(r2>=1){pixels[i]=pixels[i+1]=pixels[i+2]=pixels[i+3]=0;continue;}
          const zz=Math.sqrt(1-r2),div=1+k2*r2,along=(distance-zz)*k/div;
          const nx=qx*along,ny=qy*along,nz=(distance*k2*r2+zz)/div;
          const ux=nx*cosR+nz*sinR,uz=nz*cosR-nx*sinR;
          const u=(Math.atan2(ux,uz)/(2*Math.PI)+.5)*mw,v=(.5-Math.asin(clamp(ny,-1,1))/Math.PI)*mh;
          // The sanctuary is sampled in actual planet UV space, never overlaid at a
          // fixed screen position. It grows with this same ray and remains anchored.
          let artAlpha=0,artR=0,artG=0,artB=0;
          if(ritual&&ritualVisibility>.001){
            const au=(u-ru)/ritualSite.spanX+.5,av=(v-rv)/ritualSite.spanY+.5;
            if(au>0&&au<1&&av>0&&av<1){
              const fade=Math.min(au,av,1-au,1-av);
              // Feather the outer boundary into the same existing volcanic rock and lava.
              artAlpha=smooth(fade/.16)*ritualVisibility;
              const tw=ritual.w,th=ritual.h,rx=au*(tw-1),ry=av*(th-1);
              const ax=Math.floor(rx),ay=Math.floor(ry),bx=Math.min(ax+1,tw-1),by=Math.min(ay+1,th-1),aFx=rx-ax,aFy=ry-ay,da=ritual.data;
              const a00=(ay*tw+ax)*4,a10=(ay*tw+bx)*4,a01=(by*tw+ax)*4,a11=(by*tw+bx)*4;
              const aa=(1-aFx)*(1-aFy),ab=aFx*(1-aFy),ac=(1-aFx)*aFy,ad=aFx*aFy;
              artR=da[a00]*aa+da[a10]*ab+da[a01]*ac+da[a11]*ad;
              artG=da[a00+1]*aa+da[a10+1]*ab+da[a01+1]*ac+da[a11+1]*ad;
              artB=da[a00+2]*aa+da[a10+2]*ab+da[a01+2]*ac+da[a11+2]*ad;
              // Sample four high-detail investigation sites, feathered at their edges.
              // Their textures, camera and coordinates never detach from the planet.
              if(detailStrength>.001){
                for(const [pl,pt,pw,ph,col,row] of ruinDetailPatches){
                  if(au<=pl||au>=pl+pw||av<=pt||av>=pt+ph)continue;
                  const su=(au-pl)/pw,sv=(av-pt)/ph;
                  const edge=smooth(Math.min(su,1-su,sv,1-sv)/.115)*detailStrength;
                  const tw=ruinDetail.w,th=ruinDetail.h,da=ruinDetail.data;
                  const px=col*tw/2+1+su*(tw/2-3),py=row*th/2+1+sv*(th/2-3);
                  const x0=Math.floor(px),y0=Math.floor(py),x1=x0+1,y1=y0+1,fx=px-x0,fy=py-y0;
                  const i00=(y0*tw+x0)*4,i10=(y0*tw+x1)*4,i01=(y1*tw+x0)*4,i11=(y1*tw+x1)*4;
                  const w00=(1-fx)*(1-fy),w10=fx*(1-fy),w01=(1-fx)*fy,w11=fx*fy;
                  const rr=da[i00]*w00+da[i10]*w10+da[i01]*w01+da[i11]*w11;
                  const gg=da[i00+1]*w00+da[i10+1]*w10+da[i01+1]*w01+da[i11+1]*w11;
                  const bb=da[i00+2]*w00+da[i10+2]*w10+da[i01+2]*w01+da[i11+2]*w11;
                  artR+=(rr-artR)*edge;artG+=(gg-artG)*edge;artB+=(bb-artB)*edge;
                  break;
                }
              }
              // Resolve small mineral grains and hairline fractures at macro scale,
              // anchored in the same world coordinates (never screen noise).
              if(z>7){
                const f=smooth((z-7)/17),grain=terrainNoise(reliefMap,u*102.7+7,v*109.1+31)-.5;
                const micro=terrainNoise(noise,u*410.3+83,v*427.2+19)-.5;
                const luma=(artR+artG+artB)/3,weight=smooth((luma-14)/48)*(1-smooth((luma-153)/70));
                const lift=(grain*15+micro*6)*weight*f;
                artR+=lift;artG+=lift;artB+=lift;
              }
              // The single emerald belongs to a dark fracture, not a glowing beacon.
              // No green appears until deep magnification of the actual cavity.
              if(gemDetailPixels&&ruinsDetailPixels&&gemReveal>.001){
                const gu=(au-ritualSite.gemX)/(ritualSite.gemRX*2)+.5,gv=(av-ritualSite.gemY)/(ritualSite.gemRY*2)+.5;
                if(gu>=0&&gu<=1&&gv>=0&&gv<=1){
                  const gd=gemDetailPixels,xx=clamp(Math.round(gemCrop.x+gu*gemCrop.w),0,gd.w-1),yy=clamp(Math.round(gemCrop.y+gv*gemCrop.h),0,gd.h-1),ii=(yy*gd.w+xx)*4;
                  const gr=gd.data[ii],gg=gd.data[ii+1],gb=gd.data[ii+2];
                  // Ignore the source's black background. The gem itself resolves
                  // from near-dark mineral colour to the exact original green at close range.
                  const cavity=smooth((85-(artR+artG+artB)/3)/55);
                  const blend=gemReveal*cavity*smooth((Math.max(gr,gg,gb)-7)/29)*smooth((gg-gr-1)/13);
                  const lit=.40+.60*smooth((z-42)/30);
                  artR+=(gr*lit-artR)*blend;artG+=(gg*lit-artG)*blend;artB+=(gb*lit-artB)*blend;
                }
              }
              // Interior rays are already detailed photographic terrain: no extra
              // generated crack overlay. This also keeps surface work cheap on phones.
              if(artAlpha>.999){pixels[i]=artR;pixels[i+1]=artG;pixels[i+2]=artB;pixels[i+3]=255;continue;}
            }
          }
          const a=Math.floor(u),b=clamp(Math.floor(v),0,mh-1),a0=((a%mw)+mw)%mw,a1=(a0+1)%mw,b1=Math.min(b+1,mh-1);
          const fx=u-a,fy=clamp(v-b,0,1),f00=(1-fx)*(1-fy),f10=fx*(1-fy),f01=(1-fx)*fy,f11=fx*fy;
          const i00=(b*mw+a0)*4,i10=(b*mw+a1)*4,i01=(b1*mw+a0)*4,i11=(b1*mw+a1)*4;
          let red=data[i00]*f00+data[i10]*f10+data[i01]*f01+data[i11]*f11;
          let green=data[i00+1]*f00+data[i10+1]*f10+data[i01+1]*f01+data[i11+1]*f11;
          let blue=data[i00+2]*f00+data[i10+2]*f10+data[i01+2]*f01+data[i11+2]*f11;
          const rock=data[i00+3]*f00+data[i10+3]*f10+data[i01+3]*f01+data[i11+3]*f11;
          const light=clamp(nx*-.78+ny*.42+nz*.47,0,1),illumination=.13+1.15*Math.pow(light,.82);
          let crust=rock*illumination;
          if(detail>.001){
            // Mineral plates at several nested scales. The fine clefts become visible
            // with magnification, but retain their world coordinates through every pinch.
            const n0=terrainNoise(reliefMap,u*2.5+19,v*3.2+13);
            const n1=terrainNoise(reliefMap,u*8.1+91,v*9.4+59);
            let relief=(n0-.46)*.45+(n1-.46)*1.05*f1;
            if(f2>.001)relief+=(terrainNoise(reliefMap,u*22+13,v*27+111)-.46)*.75*f2;
            if(f3>.001)relief+=(terrainNoise(reliefMap,u*63+141,v*71+29)-.46)*.56*f3;
            if(f4>.001)relief+=(terrainNoise(reliefMap,u*169+67,v*183+93)-.46)*.40*f4;
            const cool=1-clamp(red/150,0,1)*.85;
            crust=Math.max(0,crust+(crust+33)*relief*detail*cool+10*detail*cool);
            // Break the emissive edge along the local mineral relief, without adding lava
            // to previously cold regions or shifting the major fracture.
            if(red>1&&red<220){
              const heat=clamp(red/255,0,1),jitter=(n1-.46)*.26;
              const sharper=smooth(clamp((heat+jitter-.045)/.85,0,1))*255;
              const gain=1+detail*(clamp(sharper/Math.max(red,1),.25,1.65)-1)*.65;
              red*=gain;green*=gain;blue*=gain;
            }
          }
          pixels[i]=(crust+red)*(1-artAlpha)+artR*artAlpha;pixels[i+1]=(crust+green)*(1-artAlpha)+artG*artAlpha;pixels[i+2]=(crust+blue)*(1-artAlpha)+artB*artAlpha;
          pixels[i+3]=Math.round(255*clamp((1-Math.sqrt(r2))*radius*ratio+.5,0,1));
        }
      }
      near.ctx.putImageData(near.pixels,0,0);
      ctx.drawImage(near.canvas,left,top,dw,dh);
      if(infinity.interactive){
        const elapsed=performance.now()-renderStart;
        ps.dragQuality=clamp(quality*Math.sqrt(48/Math.max(16,elapsed)),.52,.87);
      }
      return true;
    }
    function drawRedWorld(ctx,d,w,h){
      if(d<=blackDepth)return;
      const local=infinity.local,p=local?local.planet:planetProjection(d,w,h);
      if(local){renderNearWorld(ctx,p,w,h,local);return;}
      const r=Math.max(p.size*.55+2,14);
      // No draw, no texture work, and no tracking when the object is beyond this viewport.
      if(p.opacity<=0||p.x+r<0||p.x-r>w||p.y+r<0||p.y-r>h)return;
      // The real sphere is drawn at every size; only the unresolved heat is a tiny optical point.
      // At the orbital renderer's native resolution, switch to viewport ray sampling.
      if(p.size>=530&&renderNearWorld(ctx,p,w,h,null))return;
      const sphere=renderPlanet(p.size,Math.min(w,h),p.travel);
      if(sphere){
        const size=p.size/.926;
        ctx.globalAlpha=p.opacity;
        ctx.drawImage(sphere,p.x-size/2,p.y-size/2,size,size);
      }
      const point=1-smooth((p.size-2.2)/5.4);
      if(point>0||!sphere){
        const strength=sphere?point:1-smooth((p.size-2.2)/5.4);
        if(strength>0){
          const rgb=planetSurface?planetSurface.atlas.ember:'250,107,32';
          const core=Math.min(p.size*.36,1.8),halo=core*2.8+1;
          ctx.globalAlpha=p.opacity*strength*.90;
          const glow=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,halo);
          glow.addColorStop(0,`rgba(${rgb},.50)`);
          glow.addColorStop(.40,`rgba(${rgb},.12)`);
          glow.addColorStop(1,`rgba(${rgb},0)`);
          ctx.fillStyle=glow;ctx.beginPath();ctx.arc(p.x,p.y,halo,0,Math.PI*2);ctx.fill();
          ctx.fillStyle=`rgb(${rgb})`;ctx.beginPath();
          ctx.arc(p.x,p.y,core,0,Math.PI*2);ctx.fill();
        }
      }
      ctx.globalAlpha=1;
    }
    function paintInfinity(){
      const d=infinity.depth,w=view.clientWidth,h=view.clientHeight;
      // Maintain the ordinary camera values; the extra transform is visual only.
      const approach=Math.min(d,blackDepth),m=Math.exp(approach),s=scale*m;
      const center=smooth(approach/blackDepth),px=x+infinity.a.x*scale,py=y+infinity.a.y*scale;
      const tx=px+(w/2-px)*center-infinity.a.x*s,ty=py+(h/2-py)*center-infinity.a.y*s;
      world.style.transform=`translate(${tx}px,${ty}px) scale(${s})`;
      world.style.display=d>=blackDepth?'none':'';
      const blackout=smooth((d-.45)/(blackDepth-.45)),space=Math.max(0,d-blackDepth),reveal=smooth(space/.72);
      infinityLayer.style.opacity=String(blackout);
      // The original star map is still the distant background; paint its mirrored tiles
      // into the same bounded canvas so camera movement can never expose its edges.
      cosmos.style.opacity='0';
      starCanvas.style.opacity=String(reveal);
      if(d>blackDepth+.2){preparePlanet();prepareJourneyAssets();}
      if(!starContext||!reveal||!w||!h)return;
      const pixelRatio=Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(1500000/(w*h)));
      const cw=Math.max(1,Math.round(w*pixelRatio)),ch=Math.max(1,Math.round(h*pixelRatio));
      if(starCanvas.width!==cw||starCanvas.height!==ch){starCanvas.width=cw;starCanvas.height=ch;}
      const ctx=starContext,reach=Math.hypot(w,h)*.65;
      ctx.setTransform(cw/w,0,0,ch/h,0,0);ctx.clearRect(0,0,w,h);
      if(renderJourney(ctx,w,h))return;
      const local=infinity.local,orbital=local?local.planet:planetProjection(d,w,h);
      const zs=local?local.zoom:1,pxs=orbital.x*zs+(local?local.tx:0),pys=orbital.y*zs+(local?local.ty:0);
      const covers=planetSurface&&Math.hypot(Math.max(Math.abs(pxs),Math.abs(w-pxs)),Math.max(Math.abs(pys),Math.abs(h-pys)))<orbital.size*zs/2-2;
      if(covers){drawRedWorld(ctx,d,w,h);return;}
      drawCosmos(ctx,d,w,h);
      // Retain the original radial star reveal at the mouth of the burrow.
      const freeStars=smooth((space-.30)/.78),z=galaxyScale(d);
      if(freeStars<1)for(const star of stars){
        const phase=(star.phase+space*star.speed)%1,r=reach*.018*Math.pow(56,phase);
        const sx=w/2+Math.cos(star.angle)*r-infinity.gx*z,sy=h/2+Math.sin(star.angle)*r-infinity.gy*z;
        if(sx<0||sx>w||sy<0||sy>h)continue;
        const fade=smooth(phase/.13)*smooth((1-phase)/.12);
        ctx.globalAlpha=(1-freeStars)*star.light*fade;ctx.fillStyle=star.tint<.14?'#bfcee8':star.tint>.9?'#ead9bd':'#f5f5f5';
        ctx.beginPath();ctx.arc(sx,sy,star.size*(.45+phase*.8),0,Math.PI*2);ctx.fill();
      }
      ctx.globalAlpha=1;
      drawGalaxyStars(ctx,d,w,h,freeStars);
      drawRedWorld(ctx,d,w,h);
    }
    function enterInfinity(extra){
      const a=rabbitAperture();if(!a)return;
      if(frame){cancelAnimationFrame(frame);frame=0;}
      paint();makeInfinityLayer();stopFly();
      infinity={a,depth:clamp(extra,0,.18),gx:0,gy:0,planetUnlocked:false,local:null,journey:null,interactive:false};
      infinityLayer.hidden=false;wall.classList.add('c17-infinity-active');
      if(!cosmos.hasAttribute('src'))cosmos.src='Wall.Infinity.Cosmos.PNG';
      requestInfinityPaint();
    }
    function leaveInfinity(restart=true){
      if(!infinity)return;
      if(infinityFrame){cancelAnimationFrame(infinityFrame);infinityFrame=0;}
      clearTimeout(terrainSettle);terrainSettle=0;disposeJourneyAssets();
      infinity=null;infinityLayer.hidden=true;infinityLayer.style.opacity='0';
      cosmos.removeAttribute('src');cosmos.style.opacity='0';starCanvas.width=1;starCanvas.height=1;
      if(lavaPlanet){lavaPlanet.removeAttribute('src');lavaPlanet=null;}
      if(planetSurface){
        planetSurface.surface.width=1;planetSurface.surface.height=1;
        if(planetSurface.near){planetSurface.near.canvas.width=1;planetSurface.near.canvas.height=1;}
        planetSurface=null;
      }
      wall.classList.remove('c17-infinity-active');world.style.display='';paint();
      if(restart&&!wall.hidden)startFly();
    }
    function limitLocal(l,w,h){
      // Keep the discoverable terrain in reach; do not snap the camera to the pin.
      // The allowed movement scales with the user's current magnification.
      const reach=Math.max(w,h)*.85*l.zoom;
      l.tx=clamp(l.tx,w/2-l.pin.x*l.zoom-reach,w/2-l.pin.x*l.zoom+reach);
      l.ty=clamp(l.ty,h/2-l.pin.y*l.zoom-reach,h/2-l.pin.y*l.zoom+reach);
    }
    function moveGalaxy(next,cx,cy,previousX,previousY,w,h){
      const old=infinity.depth;
      if(old>=blackDepth||next>=blackDepth){
        const oldZ=galaxyScale(old),newZ=galaxyScale(next);
        infinity.gx=clamp(infinity.gx+(previousX-w/2)/oldZ-(cx-w/2)/newZ,-1e7,1e7);
        infinity.gy=clamp(infinity.gy+(previousY-h/2)/oldZ-(cy-h/2)/newZ,-1e7,1e7);
      }
      if(next<blackDepth){infinity.gx=0;infinity.gy=0;}
      infinity.depth=next;
    }
    function shiftLocal(logRatio,cx,cy,previousX,previousY,w,h,pinch=false){
      const l=infinity.local,old=l.zoom,z=clamp(old*Math.exp(logRatio),1,surfaceSite.maxZoom);
      l.tx=cx-(previousX-l.tx)*z/old;l.ty=cy-(previousY-l.ty)*z/old;l.zoom=z;
      if(z===1&&logRatio<0){
        // Convert the current local view back to its equivalent orbital camera first.
        const depth=infinity.depth,scale=galaxyScale(depth),p=l.planet;
        infinity.gx=galaxySites.lava.x*w-(p.x+l.tx-w/2)/scale;
        infinity.gy=galaxySites.lava.y*h-(p.y+l.ty-h/2)/scale;
        infinity.local=null;
        const remaining=logRatio+Math.log(old);
        if(remaining<0)shiftInfinity(remaining,cx,cy,cx,cy,false);
      }else{
        limitLocal(l,w,h);
        const remaining=logRatio-Math.log(z/old);
        if(z>=surfaceSite.maxZoom-1e-6&&remaining>.000001&&pinch&&ritualPixels&&ruinsDetailPixels&&gemDetailPixels){
          const p=localGem(l);
          if(p&&p.x>=0&&p.x<=w&&p.y>=0&&p.y<=h&&Math.hypot((cx-p.x)/Math.max(8,p.rx*.76),(cy-p.y)/Math.max(8,p.ry*.76))<=1){
            infinity.journey=startEmerald(l,w,h);
            if(infinity.journey)shiftJourney(remaining,cx,cy,cx,cy,w,h,pinch);
          }
        }
      }
    }
    function shiftInfinity(logRatio,cx=view.clientWidth/2,cy=view.clientHeight/2,previousX=cx,previousY=cy,pinch=false){
      if(!infinity||!Number.isFinite(logRatio))return;
      const w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;
      // At rest the deeper scene refines once, then stops rendering entirely.
      if(infinity.depth>=blackDepth)settleTerrain();
      if(infinity.journey){shiftJourney(logRatio,cx,cy,previousX,previousY,w,h,pinch);requestInfinityPaint();return;}
      if(infinity.local){shiftLocal(logRatio,cx,cy,previousX,previousY,w,h,pinch);requestInfinityPaint();return;}
      const old=infinity.depth,galaxyLimit=galaxyMaxDepth(w,h),planetLimit=planetMaxDepth(w,h);
      if(logRatio<=0){
        const next=clamp(old+logRatio,0,planetLimit);
        if(next<=0){leaveInfinity();beginGesture();return;}
        moveGalaxy(next,cx,cy,previousX,previousY,w,h);
        if(next<galaxyLimit-.035)infinity.planetUnlocked=false;
        requestInfinityPaint();return;
      }
      let limit=infinity.planetUnlocked?planetLimit:galaxyLimit;
      // Bring the camera to the ordinary cap first, preserving the pinch midpoint.
      let next=Math.max(old,Math.min(old+logRatio,limit));
      moveGalaxy(next,cx,cy,previousX,previousY,w,h);
      let remaining=Math.max(0,logRatio-(next-old));
      if(!infinity.planetUnlocked&&next>=galaxyLimit-1e-6&&remaining>1e-6&&pinch&&planetSurface){
        const p=planetProjection(next,w,h);
        if(Math.hypot(cx-p.x,cy-p.y)<=p.size*.43){
          infinity.planetUnlocked=true;
          next=Math.min(next+remaining,planetLimit);
          const used=next-infinity.depth;
          moveGalaxy(next,cx,cy,cx,cy,w,h);remaining-=used;
        }
      }
      // Second gate: only a real pinch into one fixed basalt patch unlocks local terrain.
      if(infinity.planetUnlocked&&next>=planetLimit-1e-6&&remaining>1e-6&&pinch&&planetSurface){
        const p=planetProjection(next,w,h),pin=surfacePin(p,w,h);
        const px=surfacePin(p,w,h,{u:surfaceSite.u+ritualSite.spanX*.5/1536,v:surfaceSite.v});
        const py=surfacePin(p,w,h,{u:surfaceSite.u,v:surfaceSite.v+ritualSite.spanY*.5/768});
        const rx=pin&&px?Math.max(36,Math.abs(px.x-pin.x)):36,ry=pin&&py?Math.max(36,Math.abs(py.y-pin.y)):36;
        if(pin&&Math.abs(cx-pin.x)<=rx&&Math.abs(cy-pin.y)<=ry){
          infinity.local={planet:p,pin,w,h,zoom:1,tx:0,ty:0};
          shiftLocal(remaining,cx,cy,cx,cy,w,h,pinch);
        }
      }
      requestInfinityPaint();
    }
    function zoom(next,cx=view.clientWidth/2,cy=view.clientHeight/2) {
      if(infinity){shiftInfinity(Math.log(next/scale),cx,cy,cx,cy,false);return;}
      const requested=next,limit=maxScale();
      next=clamp(next,minScale(),limit);const ratio=next/scale;
      x=cx-(cx-x)*ratio;y=cy-(cy-y)*ratio;scale=next;paint();
      if(requested>limit*1.045&&atRabbit(cx,cy))enterInfinity(Math.log(requested/limit));
    }
    function reset() {
      leaveInfinity();
      scale=Math.max(minScale(),Math.min(view.clientWidth/420,view.clientHeight/720,1.65));
      x=view.clientWidth/2-7680*scale;y=view.clientHeight/2-5120*scale;paint();
    }
    function notice(message) {clearTimeout(noticeTimer);status.textContent=message;noticeTimer=setTimeout(()=>{status.textContent='';},3500);}
    function point(e) {const r=view.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top};}
    function worldPoint(e) {const p=point(e);return [Math.round((p.x-x)/scale*10)/10,Math.round((p.y-y)/scale*10)/10,clamp(e.pressure||.5,.15,1)];}
    function pathFor(stroke) {
      const path=document.createElementNS(NS,'path');
      path.setAttribute('fill',colors[stroke.color]);path.setAttribute('opacity','.92');
      updatePath(path,stroke.points,stroke.width);return path;
    }
    function updatePath(path,points,width) {
      if(!points.length)return;
      width=width||active?.stroke.width||3;
      if(points.length===1){const [a,b,p]=points[0],r=width*(.3+.7*(p||.5))/2;path.setAttribute('d',`M${a-r} ${b}a${r} ${r} 0 1 0 ${r*2} 0a${r} ${r} 0 1 0 ${-r*2} 0`);return;}
      const left=[],right=[];
      points.forEach((p,i)=>{
        const prev=points[Math.max(0,i-1)],next=points[Math.min(points.length-1,i+1)];
        const dx=next[0]-prev[0],dy=next[1]-prev[1],len=Math.hypot(dx,dy)||1;
        const r=width*(.3+.7*(p[2]||.5))/2;
        left.push([p[0]-dy/len*r,p[1]+dx/len*r]);right.push([p[0]+dy/len*r,p[1]-dx/len*r]);
      });
      path.setAttribute('d','M'+left.concat(right.reverse()).map(p=>p.join(' ')).join('L')+'Z');
    }
    function validStroke(s) {
      return s && Object.hasOwn(colors,s.color) && Number.isFinite(s.width) && s.width>0 && s.width<150 && Array.isArray(s.points) && s.points.length<=8000 && s.points.length>0 && s.points.every(p=>Array.isArray(p)&&p.length>=2&&Number.isFinite(p[0])&&Number.isFinite(p[1])&&p[0]>=0&&p[0]<=W&&p[1]>=0&&p[1]<=H);
    }
    function openDB() {
      if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
        const req=indexedDB.open('c17-marker-wall-approved-v1',1);
        req.onupgradeneeded=()=>req.result.createObjectStore('marks',{keyPath:'id',autoIncrement:true});
        req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);
      });return dbPromise;
    }
    async function loadMarks() {
      if(loaded)return;loaded=true;
      try {
        const db=await openDB();
        const rows=await new Promise((resolve,reject)=>{const req=db.transaction('marks').objectStore('marks').getAll();req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);});
        for(const row of rows)for(const s of row.strokes||[])if(validStroke(s)){const node=pathFor(s);ink.appendChild(node);saved.push(s);}
      } catch (_) {notice('Drawing is available. Saving on this device is unavailable.');}
    }
    function removeActive() {if(active){active.node.remove();active=null;}}
    function finishStroke() {
      if(!active)return;
      const {stroke,node}=active;active=null;
      if(validStroke(stroke))session.push({stroke,node});else node.remove();
    }
    function cancelSession() {removeActive();session.forEach(s=>s.node.remove());session=[];}
    function chooseColor(next) {
      if(next==='blue'&&missingBlue)next='black';
      color=next;toggle.setAttribute('aria-pressed',String(next==='black'));
      wall.querySelectorAll('[data-wall-color]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.wallColor===next)));
      wall.dataset.ink=next;
    }
    function setDrawing(on) {
      tap=null;drawMode=on;wall.classList.toggle('c17-is-drawing',on);palette.hidden=!on;actions.hidden=!on;
      toggle.setAttribute('aria-expanded',String(on));toggle.setAttribute('aria-label',on?'Black marker':'Open markers and draw here');
      pointers.clear();gesture=null;suppressTouch=false;
      if(on){chooseColor(color);notice('Spot locked. One finger draws; two fingers zoom.');}
      else {toggle.setAttribute('aria-pressed','false');}
    }
    async function saveSession() {
      finishStroke();if(saving)return;
      if(!session.length){setDrawing(false);return;}
      saving=true;actions.querySelector('[data-wall-action="save"]').disabled=true;
      try {
        const db=await openDB(),strokes=session.map(s=>s.stroke);
        await new Promise((resolve,reject)=>{const tx=db.transaction('marks','readwrite');tx.objectStore('marks').add({strokes,created:Date.now()});tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});
        saved.push(...strokes);session=[];setDrawing(false);notice('Company time. Well spent. Saved on this device.');
      } catch (_) {notice('Could not save. Your mark is still here—try again.');}
      finally {saving=false;actions.querySelector('[data-wall-action="save"]').disabled=false;}
    }
    function close() {
      if(saving)return;
      if(drawMode && (session.length||active)) {notice('Save your mark or cancel it before leaving.');return;}
      leaveInfinity(false);stopFly();flyRemains.replaceChildren();restoreMarker();setDrawing(false);wall.hidden=true;pointers.clear();gesture=null;
      document.documentElement.classList.remove('c17-drawing-open');if(restoreFocus)restoreFocus.focus();
    }
    function beginGesture() {
      const p=[...pointers.values()];
      if(infinity){
        infinity.doorArmed=false;
        if(p.length>=2)armDoorGesture((p[0].x+p[1].x)/2,(p[0].y+p[1].y)/2);
        const j=infinity.journey;
        if(j&&j.kind==='shadow'){
          j.selected=p.length===1?pickShadow(j,p[0].x,p[0].y,view.clientWidth,view.clientHeight):-1;
          requestInfinityPaint();
        }
      }
      if(p.length===1)gesture={x,y,px:p[0].x,py:p[0].y,lastX:p[0].x,lastY:p[0].y};
      else if(p.length>=2){const cx=(p[0].x+p[1].x)/2,cy=(p[0].y+p[1].y)/2;gesture={scale,d:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y),lastD:Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y),wx:(cx-x)/scale,wy:(cy-y)/scale,cx,cy,lastX:cx,lastY:cy};}
      else gesture=null;
    }
    view.addEventListener('pointerdown',e=>{
      if(saving||e.pointerType==='mouse'&&e.button!==0||e.pointerType==='touch'&&active?.pointerType==='pen')return;e.preventDefault();view.setPointerCapture(e.pointerId);
      pointers.set(e.pointerId,point(e));beginGesture();
      if(infinity){tap=null;return;}
      if(pointers.size>1)tap=null;
      else if(!drawMode&&e.pointerType!=='pen'&&(flyState==='rest'||flyState==='crawl')&&flyDistance(point(e))<=12)tap={id:e.pointerId,p:point(e),time:performance.now()};
      if(pointers.size>=2){removeActive();suppressTouch=true;return;}
      if(drawMode&&!suppressTouch) {
        const p=worldPoint(e);if(p[0]<0||p[0]>W||p[1]<0||p[1]>H)return;
        const stroke={color,width:clamp((e.pointerType==='pen'?2+4*p[2]:4)/scale,.35,120),points:[p]};
        const node=pathFor(stroke);ink.appendChild(node);active={stroke,node,id:e.pointerId,pointerType:e.pointerType};
      }
    });
    view.addEventListener('pointermove',e=>{
      if(!pointers.has(e.pointerId)||!gesture||saving)return;
      if(tap&&Math.hypot(point(e).x-tap.p.x,point(e).y-tap.p.y)>7)tap=null;
      pointers.set(e.pointerId,point(e));const p=[...pointers.values()];
      if(p.length>=2) {
        const cx=drawMode?gesture.cx:(p[0].x+p[1].x)/2,cy=drawMode?gesture.cy:(p[0].y+p[1].y)/2;
        const distance=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y),delta=Math.log(Math.max(1,distance)/Math.max(1,gesture.lastD));gesture.lastD=distance;
        const previousX=gesture.lastX,previousY=gesture.lastY;gesture.lastX=cx;gesture.lastY=cy;
        if(infinity){shiftInfinity(delta,cx,cy,previousX,previousY,true);return;}
        const requested=gesture.scale*distance/Math.max(1,gesture.d),limit=maxScale();
        scale=clamp(requested,minScale(),limit);
        x=cx-gesture.wx*scale;y=cy-gesture.wy*scale;
        if(requested>limit*1.045&&delta>0&&atRabbit(cx,cy)){enterInfinity(Math.log(requested/limit));return;}
        requestPaint();
      } else if(infinity){
        panInfinity(p[0].x-gesture.lastX,p[0].y-gesture.lastY);
        gesture.lastX=p[0].x;gesture.lastY=p[0].y;return;
      } else if(drawMode) {
        if(!active||active.id!==e.pointerId||suppressTouch)return;
        const events=e.getCoalescedEvents?e.getCoalescedEvents():[e];
        for(const event of events.length?events:[e]){
          const q=worldPoint(event),pts=active.stroke.points,last=pts.at(-1);
          if(q[0]>=0&&q[0]<=W&&q[1]>=0&&q[1]<=H&&Math.hypot(q[0]-last[0],q[1]-last[1])*scale>.65&&pts.length<8000)pts.push(q);
        }
        updatePath(active.node,active.stroke.points);
      } else {x=gesture.x+p[0].x-gesture.px;y=gesture.y+p[0].y-gesture.py;requestPaint();}
    });
    function pointerEnd(e) {
      if(!pointers.has(e.pointerId))return;
      if(tap&&tap.id===e.pointerId){if(e.type==='pointerup'&&!drawMode&&pointers.size===1&&performance.now()-tap.time<350&&flyDistance(point(e))<=14&&(flyState==='rest'||flyState==='crawl'))squashFly();tap=null;}
      if(active&&active.id===e.pointerId){if(e.type==='pointercancel')removeActive();else finishStroke();}
      pointers.delete(e.pointerId);if(!pointers.size)suppressTouch=false;beginGesture();
    }
    for(const name of ['pointerup','pointercancel','lostpointercapture'])view.addEventListener(name,pointerEnd);
    view.addEventListener('wheel',e=>{e.preventDefault();if(active||saving)return;const p=point(e);if(e.ctrlKey||e.metaKey){if(infinity){armDoorGesture(p.x,p.y);shiftInfinity(-e.deltaY*.006,p.x,p.y,p.x,p.y,true);}else zoom(scale*Math.exp(-e.deltaY*.006),drawMode?view.clientWidth/2:p.x,drawMode?view.clientHeight/2:p.y);}else if(infinity){panInfinity(-e.deltaX,-e.deltaY);}else if(!drawMode){x-=e.deltaX;y-=e.deltaY;paint();}},{passive:false});
    wall.addEventListener('click',e=>{
      const colorButton=e.target.closest('[data-wall-color]');if(colorButton){finishStroke();chooseColor(colorButton.dataset.wallColor);return;}
      const b=e.target.closest('[data-wall-action]');if(!b||saving)return;const a=b.dataset.wallAction;
      if(a==='close')close();
      else if(infinity&&!['home','in','out'].includes(a))return;
      else if(a==='marker'){finishStroke();if(!drawMode)setDrawing(true);else chooseColor('black');}
      else if(a==='save')saveSession();
      else if(a==='cancel'){cancelSession();setDrawing(false);}
      else if(a==='undo'){finishStroke();session.pop()?.node.remove();}
      else if(a==='home'){if(!drawMode)reset();}
      else if(a==='in'||a==='out'){finishStroke();zoom(scale*(a==='in'?1.3:1/1.3));}
    });
    wall.addEventListener('keydown',e=>{
      if(e.key==='Escape'){e.preventDefault();if(drawMode){cancelSession();setDrawing(false);}else close();}
      else if(e.key==='+'||e.key==='='){e.preventDefault();finishStroke();zoom(scale*1.2);}
      else if(e.key==='-'){e.preventDefault();finishStroke();zoom(scale/1.2);}
      else if(e.key.startsWith('Arrow')&&!drawMode){e.preventDefault();const dx=e.key==='ArrowLeft'?70:e.key==='ArrowRight'?-70:0,dy=e.key==='ArrowUp'?70:e.key==='ArrowDown'?-70:0;if(infinity)panInfinity(dx,dy);else{x+=dx;y+=dy;paint();}}
      else if(e.key==='Tab'){
        const items=[...wall.querySelectorAll('button,[tabindex="0"]')].filter(el=>!el.disabled&&el.getClientRects().length);
        const first=items[0],last=items.at(-1);
        if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
      }
    });
    let size={w:0,h:0};
    window.addEventListener('resize',()=>{if(wall.hidden)return;finishStroke();leaveInfinity();x+=(view.clientWidth-size.w)/2;y+=(view.clientHeight-size.h)/2;size={w:view.clientWidth,h:view.clientHeight};scale=Math.max(scale,minScale());paint();},{passive:true});
    wall.c17Show=()=>{
      restoreFocus=document.activeElement;wall.hidden=false;document.documentElement.classList.add('c17-drawing-open');startFly();
      requestAnimationFrame(()=>{if(wall.hidden)return;size={w:view.clientWidth,h:view.clientHeight};reset();view.focus();loadMarks();});
    };
  }
  wall.c17Show();
}
if (survivorChalk) survivorChalk.addEventListener('click', event => {event.preventDefault();c17OpenDrawingWall();});

if (takeCampTest && campTestModal) {
  takeCampTest.addEventListener("click", () => {
    campTestModal.classList.add("open");
    campTestModal.setAttribute("aria-hidden", "false");
    if (campResult) campResult.textContent = "Awaiting human selection.";
  });
}
if (campTestClose && campTestModal) {
  campTestClose.addEventListener("click", () => {
    campTestModal.classList.remove("open");
    campTestModal.setAttribute("aria-hidden", "true");
  });
}
document.querySelectorAll(".camp-answer").forEach(button => {
  button.addEventListener("click", () => {
    if (campResult) campResult.textContent = "Result: HIGHLY COMPATIBLE. Human campfire preference confirmed.";
  });
});
if (expandTestimonials) {
  expandTestimonials.addEventListener("click", () => {
    const block = expandTestimonials.closest(".testimonials");
    if (!block) return;
    block.classList.toggle("expanded");
    expandTestimonials.textContent = block.classList.contains("expanded") ? "COLLAPSE TESTIMONIALS" : "EXPAND TESTIMONIALS";
  });
}


document.querySelectorAll(".photo-thumb").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".photo-thumb").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    if (carlPhotoLarge) carlPhotoLarge.src = button.dataset.src;
    if (carlPhotoCaption) carlPhotoCaption.textContent = button.dataset.caption;
  });
});

function spawnWren() {
  // Wren is a quick private contact with the symbol: lands, vanishes, leaves a tiny green pulse.
  const wren = document.createElement("div");
  wren.className = "profile wren wren-quick-home";

  wren.style.left = `calc(51% - ${AVATAR_HALF}px)`;
  wren.style.top = `calc(22% - ${AVATAR_HALF}px)`;
  wren.style.setProperty("--sx", "42px");
  wren.style.setProperty("--sy", "-82px");
  wren.innerHTML = `<img src="AssetWREN.PNG" alt="">`;

  profileField.appendChild(wren);

  setTimeout(() => {
    if (!wren || !wren.parentNode) return;
    wren.classList.add("wren-fade-home");
  }, 420);

  setTimeout(() => {
    const pulse = document.createElement("div");
    pulse.className = "wren-exit-pulse";
    pulse.style.left = "51%";
    pulse.style.top = "22%";
    impactField.appendChild(pulse);
    setTimeout(() => pulse.remove(), 1800);
    setTimeout(armJinxShadowFrequency, 260);
  }, 980);

  setTimeout(() => {
    if (wren && wren.parentNode) wren.remove();
  }, 1450);
}

function spawnFrank() {
  if (frankDutyStarted) return;
  frankDutyStarted = true;
  turtle.classList.add("covered-by-frank");

  // Frank lands ON Little Homie's current rendered center.
  const fieldRect = profileField.getBoundingClientRect();
  const homieRect = turtle.getBoundingClientRect();
  const homieCenterX = homieRect.left + homieRect.width / 2 - fieldRect.left;
  const homieCenterY = homieRect.top + homieRect.height / 2 - fieldRect.top;

  const frankPositions = [
    { dx: 0,  dy: 0,  sx:"-44px", sy:"34px", r:"-7deg" },
    { dx:-5,  dy: 4,  sx:"-52px", sy:"30px", r:"8deg" },
    { dx: 6,  dy:-3,  sx:"-38px", sy:"27px", r:"-3deg" },
    { dx:-3,  dy:-5,  sx:"-48px", sy:"22px", r:"11deg" },
    { dx: 4,  dy: 6,  sx:"-41px", sy:"37px", r:"-10deg" },
    { dx:-1,  dy: 2,  sx:"-56px", sy:"32px", r:"4deg" }
  ];

  frankPositions.forEach((pos, index) => {
    setTimeout(() => {
      const frank = document.createElement("div");
      frank.className = "profile frank frank-stack";
      frank.style.left = `${homieCenterX + pos.dx - AVATAR_HALF}px`;
      frank.style.top = `${homieCenterY + pos.dy - AVATAR_HALF}px`;
      frank.style.setProperty("--sx", pos.sx);
      frank.style.setProperty("--sy", pos.sy);
      frank.style.setProperty("--fr", pos.r || "0deg");
      frank.style.zIndex = String(22 + index);
      frank.innerHTML = `<img src="AssetFRANK.PNG" alt="">`;
      profileField.appendChild(frank);
      activeFrankStack.push(frank);
    }, index * 820);
  });

  setTimeout(playBlueFrankSequence, 9300);
}

function playBlueFrankSequence() {
  if (frankDutyFramesPlayed) return;
  frankDutyFramesPlayed = true;

  activeFrankStack = activeFrankStack.filter(node => node && node.parentNode);
  const lead = activeFrankStack[activeFrankStack.length - 1];
  activeFrankStack.slice(0, -1).forEach((node, index) => {
    setTimeout(() => { if (node && node.parentNode) node.classList.add("frank-fade-under"); }, index * 130);
  });

  if (!lead || !lead.parentNode) {
    turtle.classList.remove("covered-by-frank");
    return;
  }

  lead.classList.add("frank-processing");
  const img = lead.querySelector("img");
  const frameTimes = [0, 620, 1240, 1900, 2580, 3300];
  frameTimes.forEach((time, index) => {
    setTimeout(() => {
      if (!frostHolding && !frostLocked && img && lead.parentNode) img.src = frankFrames[index];
    }, time);
  });

  setTimeout(() => {
    if (lead && lead.parentNode) lead.classList.add("frank-final-hold");
  }, 3300);

  setTimeout(() => {
    /*
      Frank ends dead still. No bird-flutter / peel-away / pixel-flight motion.
      The final frame simply holds before cleanup.
    */
    if (lead && lead.parentNode) {
      lead.classList.remove("hive-dissolve", "pixel-deteriorate");
      lead.classList.add("frank-sequence-complete");
    }

    if (!frostHolding && !frostLocked) {
      activeFrankStack.forEach(node => {
        if (node && node.parentNode && node !== lead) node.remove();
      });

      turtle.classList.remove("covered-by-frank");
    }
  }, 6100);

  setTimeout(() => {
    if (!frostHolding && !frostLocked && lead && lead.parentNode) {
      lead.remove();
    }
  }, 7600);
}

/* =========================================================
   FROST TIMELINE — HIDDEN SNOWFLAKE HOLD
========================================================= */

let frostHolding = false;
let frostLocked = false;
let frostHoldTimer = null;
let frostOverlay = null;
let frostSnowflakeAnchor = null;
let frostOriginX = 50;
let frostOriginY = 50;
let frostPausedAnimations = [];
let frostSwapTimers = [];

const FROST_HOLD_MS = 7000;
const FROST_GROW_MS = 23000;
const OBJECT_FREEZE_MS = 1880;
const PROFILE_FREEZE_MS = 3900;
const POST_FROST_CONTACT_PAUSE_MS = 1180;
const PROFILE_CONTACT_PAUSE_MS = 1850;
const TAWNYA_CONTACT_PAUSE_MS = 650;
const TAWNYA_TRANSFORM_MS = 3200;
const TAWNYA_ASSET = "AssetTAWNYA.frozen.png";
const FROZEN_STORY_HEART_ASSET = "LMT.frozen.PNG";

const FROZEN_ASSET_MAP = new Map([
  ["asset1.png", "Asset1.frozen.PNG"],
  ["asset2.png", "Asset2.frozen.PNG"],
  ["asset3.png", "Asset3.frozen.PNG"],
  ["asset4.png", "Asset4.frozen.PNG"],
  ["asset5.png", "Asset5.frozen.PNG"],
  ["asset6.png", "Asset6.frozen.PNG"],
  ["asset7.png", "Asset7.frozen.PNG"],
  ["asset8.png", "Asset8.frozen.PNG"],
  ["asset9.png", "Asset9.frozen.PNG"],
  ["assetcarl.png", "AssentCARL.frozen.PNG"],
  ["assetfrank.png", "AssetFRANK.frozen.PNG"],
  ["blue.frank0.png", "Frank.Blue.Frozen.0.PNG"],
  ["blue.frank1.png", "Frank.Blue.Frozen.1.PNG"],
  ["blue.frank2.png", "Frank.Blue.Frozen.2.PNG"],
  ["blue.frank3.png", "Frank.Blue.Frozen.3.PNG"],
  ["blue.frank4.png", "Frank.Blue.Frozen.4.PNG"],
  ["blue.frank5.png", "Frank.Blue.Frozen.5.PNG"],
  ["blue.frank6.png", "Frank.Blue.Frozen.6.PNG"],
  ["bot.female.v1.png", "Bot.Female.V1.Frozen.PNG"],
  ["bot.female.v2.png", "Bot.Female.V2.Frozen.PNG"],
  ["bot.female.v3.png", "Bot.Female.V3.Frozen.PNG"],
  ["bot.male.v1.png", "Bot.Male.V1.Frozen.PNG"],
  ["bot.male.v2.png", "Bot.Male.V2.Frozen.PNG"]
]);

const FROZEN_SOCIAL_ASSET_MAP = new Map([
  ["❤️", "REDheart.frozen.PNG"],
  ["🩷", "PINKheart.frozen.PNG"],
  ["😍", "Asset.hearteyes.frozen.PNG"],
  ["🥰", "Asset.3hearts.frozen.PNG"],
  ["🔥", "Asset.flame.frozen.PNG"],
  ["👎", "Asset.thumbsdown.frozen.PNG"],
  ["👍", "Asset.thumbsdown.frozen.PNG"],
  ["💯", "Asset.100.Frozen.PNG"],
  ["🔔", "Asset.Bell.Frozen.PNG"],
  ["▶️", "Asset.Subscribe.Frozen.PNG"]
]);

let tawnyaRevealNode = null;
let tawnyaProfileOverlay = null;
let c17EyeEpoch = null;
const c17EyeInterval = 50000;
const c17EyeClosedDuration = 3000;
function c17EyePhase(now = performance.now()) {
  const elapsed = now - c17EyeEpoch;
  return elapsed < c17EyeInterval ? elapsed : c17EyeInterval + (elapsed - c17EyeInterval) % c17EyeInterval;
}
let tawnyaHoldTimer = null;
let tawnyaHoldPointerId = null;
let tawnyaRetired = false;
let frostActorSnapshots = [];

function clearFrostActorSnapshots() {
  frostActorSnapshots.forEach(snapshot => {
    if (snapshot?._frostBurnSource) snapshot._frostBurnSource.classList.remove("c17-frost-burn-source-hidden");
    if (snapshot && snapshot.isConnected) snapshot.remove();
  });
  frostActorSnapshots = [];
}

function copyFrozenLayerState(source, clone, selector) {
  const sourceLayer = source.querySelector(selector);
  const cloneLayer = clone.querySelector(selector);
  if (!sourceLayer || !cloneLayer) return;

  const style = getComputedStyle(sourceLayer);
  cloneLayer.style.setProperty("opacity", style.opacity, "important");
  cloneLayer.style.setProperty("visibility", style.visibility, "important");
  cloneLayer.style.setProperty("display", style.display, "important");
  cloneLayer.style.setProperty("transform", style.transform === "none" ? "none" : style.transform, "important");
}

function snapshotFrostActors() {
  clearFrostActorSnapshots();

  const actors = [
    ...document.querySelectorAll(".engage.social-smoke"),
    ...document.querySelectorAll(".carl-trigger-heart"),
    ...document.querySelectorAll(".profile.symbol-touch, .profile.hive-reveal, .profile.carl, .profile.frank")
  ];

  actors.forEach((actor, index) => {
    if (!actor || !actor.isConnected || actor.classList.contains("wren")) return;

    const rect = actor.getBoundingClientRect();
    const style = getComputedStyle(actor);
    const opacity = Number.parseFloat(style.opacity || "0");

    if (
      rect.width <= 0 ||
      rect.height <= 0 ||
      rect.bottom < -8 ||
      rect.top > window.innerHeight + 8 ||
      rect.right < -8 ||
      rect.left > window.innerWidth + 8
    ) {
      return;
    }

    const snapshot = actor.cloneNode(true);
    const originalCanvases = actor.querySelectorAll("canvas");
    snapshot.querySelectorAll("canvas").forEach((copy, i) => {
      if (originalCanvases[i]) copy.getContext("2d")?.drawImage(originalCanvases[i], 0, 0);
    });
    snapshot.removeAttribute("id");
    delete snapshot.dataset.frostSwapScheduled;
    snapshot.classList.remove(
      "heart-fade-black",
      "heart-pop",
      "carl-heart-pop",
      "c17-heart-becoming-tawnya"
    );
    snapshot.classList.add("c17-frost-actor-snapshot");
    snapshot.dataset.frostSourceIndex = String(index);

    if (actor.classList.contains("carl-trigger-heart")) {
      snapshot.classList.add("c17-frost-story-heart");
      snapshot.style.setProperty("background", "transparent", "important");
      snapshot.style.setProperty("border", "0", "important");
      snapshot.style.setProperty("box-shadow", "none", "important");
      snapshot.style.setProperty("outline", "0", "important");
      copyFrozenLayerState(actor, snapshot, ".carl-heart-red");
      copyFrozenLayerState(actor, snapshot, ".carl-heart-grey");

      const greyLayer = actor.querySelector(".carl-heart-grey");
      const redLayer = actor.querySelector(".carl-heart-red");
      const greyStyle = greyLayer ? getComputedStyle(greyLayer) : null;
      const redStyle = redLayer ? getComputedStyle(redLayer) : null;
      snapshot.dataset.frostHeartSide = rect.left + rect.width / 2 < window.innerWidth * 0.5 ? "left" : "right";
      snapshot.dataset.frostGreyVisible = String(Boolean(
        actor.classList.contains("dead-stage") ||
        (greyStyle && greyStyle.visibility !== "hidden" && Number.parseFloat(greyStyle.opacity || "0") > 0.03)
      ));
      snapshot.dataset.frostRedVisible = String(Boolean(
        redStyle && redStyle.visibility !== "hidden" && Number.parseFloat(redStyle.opacity || "0") > 0.03
      ));
    } else if (actor.classList.contains("carl")) {
      snapshot.classList.add("c17-frost-carl-snapshot", "c17-frost-profile-snapshot");
      snapshot.dataset.frostCarl = "true";
    } else if (actor.classList.contains("frank")) {
      snapshot.classList.add("c17-frost-profile-snapshot", "c17-frost-frank-snapshot");
      snapshot.dataset.frostFrank = "true";
      const frankImage = snapshot.querySelector("img");
      if (frankImage) {
        snapshot.dataset.frostFrankSource = getAssetFilename(frankImage.src);
      }
    } else if (actor.classList.contains("profile")) {
      snapshot.classList.add("c17-frost-profile-snapshot");
      snapshot.dataset.frostSymbolProfile = "true";
      const source = actor.querySelector("img");
      snapshot.dataset.frostOriginalAsset = source ? normalizeAssetName(source.getAttribute("src") || source.src) : "";
    } else {
      snapshot.classList.add("c17-frost-social-snapshot");
    }

    snapshot.style.setProperty("position", "fixed", "important");
    snapshot.style.setProperty("left", `${rect.left}px`, "important");
    snapshot.style.setProperty("top", `${rect.top}px`, "important");
    snapshot.style.setProperty("width", `${rect.width}px`, "important");
    snapshot.style.setProperty("height", `${rect.height}px`, "important");
    snapshot.style.setProperty("margin", "0", "important");
    snapshot.style.setProperty("transform", "none", "important");
    snapshot.style.setProperty("animation", "none", "important");
    snapshot.style.setProperty("transition", "none", "important");
    snapshot.style.setProperty("opacity", "1", "important");
    snapshot.style.setProperty("visibility", "visible", "important");
    snapshot.style.setProperty("pointer-events", "none", "important");

    document.body.appendChild(snapshot);
    frostActorSnapshots.push(snapshot);
    if (actor.querySelector(".c17-paper-burn-canvas")) {
      snapshot._frostBurnSource = actor;
      actor.classList.add("c17-frost-burn-source-hidden");
    }

    /*
      Leave the paused live actor in place beneath its snapshot. The snapshot
      becomes the permanent frozen object only when the frost front touches it.
      This prevents the entire emoji field from disappearing at takeover start.
    */
  });
}

function clearFrostSwapTimers() {
  frostSwapTimers.forEach(timer => clearTimeout(timer));
  frostSwapTimers = [];
}

function pauseFrostTimeline() {
  document.documentElement.classList.add("frost-time-stop");

  frostPausedAnimations = document
    .getAnimations({ subtree: true })
    .filter(animation => animation.playState === "running");

  frostPausedAnimations.forEach(animation => {
    try {
      animation.pause();
    } catch (error) {
      // Safari safety.
    }
  });
}

function resumeFrostTimeline() {
  if (frostLocked) return;

  clearFrostSwapTimers();

  document.documentElement.classList.remove(
    "frost-time-stop",
    "frost-conquering",
    "frost-dead-world"
  );

  frostPausedAnimations.forEach(animation => {
    try {
      animation.play();
    } catch (error) {
      // Safari safety.
    }
  });

  frostPausedAnimations = [];

  if (frostSnowflakeAnchor) {
    frostSnowflakeAnchor.remove();
    frostSnowflakeAnchor = null;
  }

  if (frostOverlay) {
    frostOverlay.remove();
    frostOverlay = null;
  }

  clearFrostActorSnapshots();
  document.querySelectorAll(".engage.social-smoke, .carl-trigger-heart").forEach(actor => {
    actor.style.removeProperty("visibility");
  });
}

function pinSnowflakeInPlace(snowflake) {
  if (!snowflake || !snowflake.isConnected) return;

  if (frostSnowflakeAnchor) frostSnowflakeAnchor.remove();

  const rect = snowflake.getBoundingClientRect();
  frostSnowflakeAnchor = snowflake.cloneNode(true);
  frostSnowflakeAnchor.className = "c17-frozen-snowflake-anchor";
  frostSnowflakeAnchor.removeAttribute("role");
  frostSnowflakeAnchor.removeAttribute("aria-label");
  frostSnowflakeAnchor.style.left = `${rect.left + rect.width / 2}px`;
  frostSnowflakeAnchor.style.top = `${rect.top + rect.height / 2}px`;
  frostSnowflakeAnchor.style.width = `${rect.width}px`;
  frostSnowflakeAnchor.style.height = `${rect.height}px`;
  document.body.appendChild(frostSnowflakeAnchor);

  snowflake.style.visibility = "hidden";
}

function createFrostOverlay(pointX, pointY) {
  if (frostOverlay) frostOverlay.remove();

  frostOriginX = Math.max(0, Math.min(100, (pointX / window.innerWidth) * 100));
  frostOriginY = Math.max(0, Math.min(100, (pointY / window.innerHeight) * 100));

  frostOverlay = document.createElement("div");
  frostOverlay.className = "c17-frost-overlay";
  frostOverlay.style.setProperty("--frost-x", `${frostOriginX}%`);
  frostOverlay.style.setProperty("--frost-y", `${frostOriginY}%`);
  frostOverlay.innerHTML = `<canvas class="c17-frost-canvas" aria-hidden="true"></canvas>`;

  document.body.appendChild(frostOverlay);
}

function beginFrostHold(snowflake, pointX, pointY) {
  if (frostLocked || frostHolding) return;

  frostHolding = true;
  createFrostOverlay(pointX, pointY);
  pauseFrostTimeline();

  /*
    Capture the stopped world immediately. JavaScript removal timers continue
    during a seven-second hold, so waiting until takeover erased the exact
    emojis and gray-heart frame the frost was supposed to preserve.
  */
  snapshotFrostActors();

  const cancelHold = () => {
    document.removeEventListener("pointerup", cancelHold, true);
    document.removeEventListener("pointercancel", cancelHold, true);

    if (!frostHolding || frostLocked) return;

    frostHolding = false;
    clearTimeout(frostHoldTimer);
    frostHoldTimer = null;
    resumeFrostTimeline();
  };

  document.addEventListener("pointerup", cancelHold, true);
  document.addEventListener("pointercancel", cancelHold, true);

  frostHoldTimer = setTimeout(() => {
    if (!frostHolding || frostLocked) return;

    frostLocked = true;
    frostHolding = false;

    document.removeEventListener("pointerup", cancelHold, true);
    document.removeEventListener("pointercancel", cancelHold, true);

    pinSnowflakeInPlace(snowflake);
    launchFrostTimeline();
  }, FROST_HOLD_MS);
}

function getAssetFilename(src) {
  try {
    return decodeURIComponent(new URL(src, window.location.href).pathname.split("/").pop());
  } catch (error) {
    return String(src || "").split("/").pop();
  }
}

function normalizeAssetName(src) {
  return getAssetFilename(src).toLowerCase();
}

function frostArrivalRatio(pointX, pointY, originX, originY) {
  const farthestCorner = Math.max(
    Math.hypot(originX, originY),
    Math.hypot(window.innerWidth - originX, originY),
    Math.hypot(originX, window.innerHeight - originY),
    Math.hypot(window.innerWidth - originX, window.innerHeight - originY),
    1
  );

  return Math.max(0, Math.min(1, Math.hypot(pointX - originX, pointY - originY) / farthestCorner));
}

function getObjectFreezeContact(rect, originX, originY) {
  const contactX = Math.max(rect.left, Math.min(originX, rect.right));
  const contactY = Math.max(rect.top, Math.min(originY, rect.bottom));
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const deltaX = centerX - originX;
  const deltaY = centerY - originY;

  let direction;
  if (Math.abs(deltaX) >= Math.abs(deltaY)) {
    direction = deltaX >= 0 ? "from-left" : "from-right";
  } else {
    direction = deltaY >= 0 ? "from-top" : "from-bottom";
  }

  return { contactX, contactY, centerX, centerY, direction };
}

function scheduleFrozenAssetSwaps(originX, originY, duration) {
  clearFrostSwapTimers();

  const candidates = [...document.querySelectorAll(".profile img")]
    .filter(image => !image.classList.contains("c17-frozen-swap-layer") && !image.closest(".wren, .c17-frost-actor-snapshot"));

  candidates.forEach(image => {
    const frozenName = FROZEN_ASSET_MAP.get(normalizeAssetName(image.getAttribute("src") || image.src));
    if (!frozenName) return;

    const profile = image.closest(".profile");
    if (!profile || profile.dataset.frostSwapScheduled === "true") return;
    profile.dataset.frostSwapScheduled = "true";

    const rect = image.getBoundingClientRect();
    const contact = getObjectFreezeContact(rect, originX, originY);
    const arrival = Math.max(
      0,
      Math.round(duration * frostArrivalRatio(contact.contactX, contact.contactY, originX, originY))
    );
    const freezeStart = arrival + PROFILE_CONTACT_PAUSE_MS;
    const freezeDuration = PROFILE_FREEZE_MS;

    const timer = setTimeout(() => {
      if (!image.isConnected || !profile.isConnected || !frostLocked) return;

      const preload = new Image();
      preload.onload = () => {
        if (!image.isConnected || !profile.isConnected || !frostLocked) return;

        const frozenLayer = document.createElement("img");
        frozenLayer.alt = "";
        loadFrozenAssetClean(frozenLayer, frozenName);
        frozenLayer.setAttribute("aria-hidden", "true");
        frozenLayer.className = `c17-frozen-swap-layer ${contact.direction}`;

        image.classList.add("c17-original-swap-layer", contact.direction);

        const pixelFront = document.createElement("span");
        pixelFront.className = `c17-freeze-pixel-front ${contact.direction}`;
        pixelFront.setAttribute("aria-hidden", "true");

        profile.style.setProperty("--c17-object-freeze-ms", `${freezeDuration}ms`);
        profile.classList.add("c17-object-freezing", contact.direction);
        profile.appendChild(frozenLayer);
        profile.appendChild(pixelFront);

        const finishTimer = setTimeout(() => {
          if (!image.isConnected || !profile.isConnected || !frostLocked) return;

          loadFrozenAssetClean(image, frozenName);
          image.classList.remove(
            "c17-original-swap-layer",
            "from-left",
            "from-right",
            "from-top",
            "from-bottom"
          );
          image.classList.add("c17-frozen-asset");
          frozenLayer.remove();
          pixelFront.remove();
          profile.classList.remove(
            "c17-object-freezing",
            "from-left",
            "from-right",
            "from-top",
            "from-bottom"
          );
          profile.classList.add("c17-object-frozen");
        }, freezeDuration + 100);

        frostSwapTimers.push(finishTimer);
      };
      preload.src = frozenName;
    }, freezeStart);

    frostSwapTimers.push(timer);
  });
}

function loadFrozenAssetClean(image, assetName) {
  if (!image || !assetName) return;

  image.dataset.c17RequestedAsset = assetName;
  const source = new Image();
  source.decoding = "sync";
  source.onload = () => {
    if (image.dataset.c17RequestedAsset !== assetName) return;
    const canvas = document.createElement("canvas");
    canvas.width = source.naturalWidth || source.width;
    canvas.height = source.naturalHeight || source.height;
    const context = canvas.getContext("2d", { willReadFrequently: true });

    if (!context) {
      image.src = assetName;
      return;
    }

    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(source, 0, 0);

    let pixels;
    try {
      pixels = context.getImageData(0, 0, canvas.width, canvas.height);
    } catch (error) {
      image.src = assetName;
      return;
    }

    const data = pixels.data;
    const width = canvas.width;
    const height = canvas.height;
    const visited = new Uint8Array(width * height);
    const queue = [];

    const isPaperWhite = pixelIndex => {
      const offset = pixelIndex * 4;
      const alpha = data[offset + 3];
      if (alpha === 0) return true;

      const red = data[offset];
      const green = data[offset + 1];
      const blue = data[offset + 2];
      const minimum = Math.min(red, green, blue);
      const maximum = Math.max(red, green, blue);
      const spread = maximum - minimum;

      // Neutral white/gray backing only. Cyan and blue ice are protected.
      return (minimum >= 218 && spread <= 18) || (assetName === TAWNYA_ASSET && maximum <= 24 && spread <= 8);
    };

    const enqueue = pixelIndex => {
      if (pixelIndex < 0 || pixelIndex >= width * height || visited[pixelIndex]) return;
      if (!isPaperWhite(pixelIndex)) return;
      visited[pixelIndex] = 1;
      queue.push(pixelIndex);
    };

    // Strip only white connected to the outer edge, so white ice inside the
    // artwork survives while square backing plates and halos disappear.
    for (let x = 0; x < width; x++) {
      enqueue(x);
      enqueue((height - 1) * width + x);
    }
    for (let y = 0; y < height; y++) {
      enqueue(y * width);
      enqueue(y * width + width - 1);
    }

    for (let cursor = 0; cursor < queue.length; cursor++) {
      const pixelIndex = queue[cursor];
      const x = pixelIndex % width;
      const y = Math.floor(pixelIndex / width);
      const offset = pixelIndex * 4;

      data[offset + 3] = 0;

      if (x > 0) enqueue(pixelIndex - 1);
      if (x + 1 < width) enqueue(pixelIndex + 1);
      if (y > 0) enqueue(pixelIndex - width);
      if (y + 1 < height) enqueue(pixelIndex + width);
    }

    // Feather the one-pixel border left beside removed paper to prevent a
    // bright rectangular fringe on iPhone compositing.
    for (let pixelIndex = 0; pixelIndex < width * height; pixelIndex++) {
      if (visited[pixelIndex]) continue;
      const x = pixelIndex % width;
      const y = Math.floor(pixelIndex / width);
      const neighbors = [
        x > 0 ? pixelIndex - 1 : -1,
        x + 1 < width ? pixelIndex + 1 : -1,
        y > 0 ? pixelIndex - width : -1,
        y + 1 < height ? pixelIndex + width : -1
      ];
      if (!neighbors.some(neighbor => neighbor >= 0 && visited[neighbor])) continue;

      const offset = pixelIndex * 4;
      const red = data[offset];
      const green = data[offset + 1];
      const blue = data[offset + 2];
      const minimum = Math.min(red, green, blue);
      const maximum = Math.max(red, green, blue);
      if (minimum >= 205 && maximum - minimum <= 22) {
        data[offset + 3] = Math.round(data[offset + 3] * 0.30);
      }
    }

    context.putImageData(pixels, 0, 0);
    image.src = canvas.toDataURL("image/png");
    image.dataset.c17CleanFrozenAsset = "true";
  };
  source.onerror = () => {
    if (image.dataset.c17RequestedAsset !== assetName) return;
    image.src = assetName;
  };
  source.src = assetName;
}

function loadFrozenSocialAsset(image, assetName) {
  loadFrozenAssetClean(image, assetName);
}

function scheduleFrozenSocialSwaps(originX, originY, duration) {
  const candidates = [...document.querySelectorAll(".c17-frost-social-snapshot")];

  candidates.forEach(item => {
    if (!item.isConnected || item.dataset.frostSwapScheduled === "true") return;
    item.dataset.frostSwapScheduled = "true";

    const rect = item.getBoundingClientRect();
    const contact = getObjectFreezeContact(rect, originX, originY);
    const arrival = Math.max(
      0,
      Math.round(duration * frostArrivalRatio(contact.contactX, contact.contactY, originX, originY))
    );
    const freezeStart = arrival + POST_FROST_CONTACT_PAUSE_MS;

    const timer = setTimeout(() => {
      if (!item.isConnected || !frostLocked) return;

      const originalSymbol = item.textContent.trim();
      const frozenAsset = FROZEN_SOCIAL_ASSET_MAP.get(originalSymbol);

      if (item.classList.contains("social-face")) {
        /*
          Cause and effect:
          the original yellow face remains visible for a beat, then the blue
          frozen face wraps across it from the frost-contact edge.
        */
        item.textContent = "";

        const originalFace = document.createElement("span");
        originalFace.className = "c17-face-original";
        originalFace.textContent = originalSymbol;

        let frozenFace;

        if (frozenAsset) {
          frozenFace = document.createElement("img");
          frozenFace.alt = "";
          frozenFace.className = `c17-face-frozen c17-face-frozen-asset ${contact.direction}`;
          loadFrozenSocialAsset(frozenFace, frozenAsset);
        } else {
          frozenFace = document.createElement("span");
          frozenFace.className = `c17-face-frozen ${contact.direction}`;
          frozenFace.textContent = "🥶";
        }

        item.style.setProperty("--c17-object-freeze-ms", `${OBJECT_FREEZE_MS}ms`);
        item.appendChild(originalFace);
        item.appendChild(frozenFace);
        item.classList.add("c17-face-freezing", contact.direction);

        const finishTimer = setTimeout(() => {
          if (!item.isConnected || !frostLocked) return;
          originalFace.remove();
          frozenFace.classList.remove(
            "from-left",
            "from-right",
            "from-top",
            "from-bottom"
          );
          item.classList.remove(
            "c17-face-freezing",
            "from-left",
            "from-right",
            "from-top",
            "from-bottom"
          );
          item.classList.add("c17-face-frozen-complete");
        }, OBJECT_FREEZE_MS + 80);

        frostSwapTimers.push(finishTimer);
      } else if (frozenAsset) {
        item.textContent = "";
        const image = document.createElement("img");
        image.alt = "";
        image.className = originalSymbol === "🔥"
          ? "c17-frozen-social-asset c17-frozen-flame-asset"
          : "c17-frozen-social-asset";
        item.appendChild(image);
        loadFrozenSocialAsset(image, frozenAsset);
      }

      item.classList.add("c17-social-frozen");
    }, freezeStart);

    frostSwapTimers.push(timer);
  });
}



function composeFrozenBurnFrame(stopped, frozen) {
  const result = new Uint8ClampedArray(stopped.length);
  for (let k = 0; k < stopped.length; k += 4) {
    const alpha = stopped[k + 3];
    if (!alpha) continue;
    const r = stopped[k], g = stopped[k + 1], b = stopped[k + 2];
    const molten = r > g * 1.15 && r > b * 1.3;
    result[k] = molten ? 18 : frozen[k];
    result[k + 1] = molten ? 65 : frozen[k + 1];
    result[k + 2] = molten ? 125 : frozen[k + 2];
    // The stopped burn owns coverage: a frozen PNG cannot refill a hole.
    result[k + 3] = alpha;
  }
  return result;
}

function freezeBurnedSymbolPixels(profile, canvas) {
  const context = canvas.getContext("2d", {willReadFrequently:true});
  if (!context) return;
  let stopped;
  try { stopped = context.getImageData(0, 0, canvas.width, canvas.height); }
  catch (_) { return; }
  profile.classList.add("c17-iced-burn", "c17-symbol-profile-frozen");
  const sourceName = profile.dataset.frostOriginalAsset || "";
  const frozenName = FROZEN_ASSET_MAP.get(sourceName);
  // Cool the molten pixels immediately, even while the frozen PNG loads.
  context.putImageData(new ImageData(composeFrozenBurnFrame(stopped.data, stopped.data), canvas.width, canvas.height), 0, 0);
  if (!frozenName) return;
  const frozen = new Image();
  frozen.onload = () => {
    if (!profile.isConnected || !frostLocked) return;
    const art = document.createElement("canvas");
    art.width = canvas.width; art.height = canvas.height;
    const ac = art.getContext("2d", {willReadFrequently:true});
    if (!ac) return;
    try {
      ac.drawImage(frozen, 0, 0, art.width, art.height);
      const texture = ac.getImageData(0, 0, art.width, art.height);
      context.putImageData(new ImageData(composeFrozenBurnFrame(stopped.data, texture.data), canvas.width, canvas.height), 0, 0);
    } catch (_) { /* The immediately cooled captured frame remains visible. */ }
  };
  frozen.src = frozenName;
}

function scheduleFrozenSymbolProfileLocks(originX, originY, duration) {
  const profiles = [
    ...document.querySelectorAll(".c17-frost-profile-snapshot")
  ];

  profiles.forEach(profile => {
    if (!profile.isConnected || profile.dataset.frostSwapScheduled === "true") return;
    profile.dataset.frostSwapScheduled = "true";

    const rect = profile.getBoundingClientRect();
    const contact = getObjectFreezeContact(rect, originX, originY);
    const arrival = Math.max(
      0,
      Math.round(duration * frostArrivalRatio(contact.contactX, contact.contactY, originX, originY))
    );
    const freezeStart = arrival + PROFILE_CONTACT_PAUSE_MS;

    const timer = setTimeout(() => {
      if (!profile.isConnected || !frostLocked) return;

      const burningCanvas = profile.querySelector(".c17-paper-burn-canvas");
      if (burningCanvas) {
        freezeBurnedSymbolPixels(profile, burningCanvas);
        return;
      }

      profile.style.setProperty("--c17-object-freeze-ms", `${PROFILE_FREEZE_MS}ms`);
      profile.classList.add(
        "c17-symbol-profile-freezing",
        contact.direction
      );

      const sourceImage = profile.querySelector("img");
      const sourceName = sourceImage
        ? normalizeAssetName(sourceImage.getAttribute("src") || sourceImage.src)
        : "";
      const stoppedSource = profile.dataset.frostFrankSource
        ? normalizeAssetName(profile.dataset.frostFrankSource)
        : sourceName;
      const frozenName = FROZEN_ASSET_MAP.get(stoppedSource);

      let frozenOverlay = null;

      if (sourceImage && frozenName) {
        frozenOverlay = document.createElement("img");
        frozenOverlay.alt = "";
        loadFrozenAssetClean(frozenOverlay, frozenName);
        frozenOverlay.className = "c17-frozen-profile-overlay";
        frozenOverlay.setAttribute("aria-hidden", "true");
        profile.appendChild(frozenOverlay);
      }

      const pixelFront = document.createElement("span");
      pixelFront.className = "c17-freeze-pixel-front";
      pixelFront.setAttribute("aria-hidden", "true");
      profile.appendChild(pixelFront);

      const finishTimer = setTimeout(() => {
        if (!profile.isConnected || !frostLocked) return;

        if (sourceImage && frozenName) {
          loadFrozenAssetClean(sourceImage, frozenName);
        }

        if (frozenOverlay) frozenOverlay.remove();
        pixelFront.remove();

        profile.classList.remove(
          "c17-symbol-profile-freezing",
          "from-left",
          "from-right",
          "from-top",
          "from-bottom"
        );
        profile.classList.add("c17-symbol-profile-frozen");
      }, PROFILE_FREEZE_MS + 100);

      frostSwapTimers.push(finishTimer);
    }, freezeStart);

    frostSwapTimers.push(timer);
  });
}

function resolveFrozenHeartOutcome(originX, originY, duration) {
  const hearts = [
    ...document.querySelectorAll(".c17-frost-story-heart")
  ].filter(heart => heart && heart.isConnected);

  if (!hearts.length) return;

  /*
    Preserve the exact stopped frame, but choose the actual left-return heart
    deliberately instead of trusting querySelector order. This prevents an
    older/right-side copy from stealing the Tawnya outcome.
  */
  const ranked = hearts.map(heart => {
    const rect = heart.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const greyLayer = heart.querySelector(".carl-heart-grey");
    const greyStyle = greyLayer ? getComputedStyle(greyLayer) : null;
    const greyOpacity = greyStyle ? Number.parseFloat(greyStyle.opacity || "0") : 0;
    const greyVisible = Boolean(
      heart.dataset.frostGreyVisible === "true" ||
      heart.classList.contains("dead-stage") ||
      (greyLayer && greyStyle && greyStyle.visibility !== "hidden" && greyOpacity > 0.03)
    );
    const onLeftReturn = heart.dataset.frostHeartSide === "left" || centerX < window.innerWidth * 0.5;
    return { heart, rect, centerX, greyVisible, onLeftReturn };
  });

  const leftReturnCandidates = ranked
    .filter(entry => entry.onLeftReturn)
    .sort((a, b) => a.centerX - b.centerX);

  const greyCandidates = ranked
    .filter(entry => entry.greyVisible)
    .sort((a, b) => a.centerX - b.centerX);

  const tawnyaCandidate =
    leftReturnCandidates.find(entry => entry.greyVisible) ||
    leftReturnCandidates[0] ||
    greyCandidates[0] ||
    null;

  ranked.forEach(entry => {
    const { heart, rect } = entry;
    const contact = getObjectFreezeContact(rect, originX, originY);
    const arrival = Math.round(
      duration * frostArrivalRatio(contact.contactX, contact.contactY, originX, originY)
    );
    const freezeStart = arrival + (
      tawnyaCandidate && heart === tawnyaCandidate.heart
        ? TAWNYA_CONTACT_PAUSE_MS
        : POST_FROST_CONTACT_PAUSE_MS
    );

    const timer = setTimeout(() => {
      if (!heart.isConnected || !frostLocked) return;

      if (tawnyaCandidate && heart === tawnyaCandidate.heart) {
        revealTawnyaFromGreyHeart(heart, contact.direction);
        return;
      }

      heart.classList.add("c17-frozen-heart-hold", "c17-frozen-red-heart");

      heart.querySelectorAll(".carl-heart-layer").forEach(layer => {
        layer.style.setProperty("display", "none", "important");
        layer.style.setProperty("visibility", "hidden", "important");
      });

      let frozenHeartImage = heart.querySelector(".c17-frozen-story-heart-asset");
      if (!frozenHeartImage) {
        frozenHeartImage = document.createElement("img");
        frozenHeartImage.className = "c17-frozen-story-heart-asset";
        frozenHeartImage.alt = "";
        heart.appendChild(frozenHeartImage);
      }
      loadFrozenAssetClean(frozenHeartImage, FROZEN_STORY_HEART_ASSET);
    }, freezeStart);

    frostSwapTimers.push(timer);
  });
}

function launchFrostTimeline() {
  if (!frostOverlay) return;

  document.documentElement.classList.add("frost-conquering");
  frostOverlay.classList.add("frost-grow");

  const canvas = frostOverlay.querySelector(".c17-frost-canvas");
  if (!canvas) return;

  const originX = window.innerWidth * (frostOriginX / 100);
  const originY = window.innerHeight * (frostOriginY / 100);

  scheduleFrozenAssetSwaps(originX, originY, FROST_GROW_MS);
  scheduleFrozenSocialSwaps(originX, originY, FROST_GROW_MS);
  scheduleFrozenSymbolProfileLocks(originX, originY, FROST_GROW_MS);
  resolveFrozenHeartOutcome(originX, originY, FROST_GROW_MS);
  growFrostAcrossScreen(canvas);
}

function growFrostAcrossScreen(canvas) {
  const context = canvas.getContext("2d", { alpha: true });
  if (!context) return;

  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight;
  const originX = screenWidth * (frostOriginX / 100);
  const originY = screenHeight * (frostOriginY / 100);
  const startTime = performance.now();

  const farthestCorner = Math.max(
    Math.hypot(originX, originY),
    Math.hypot(screenWidth - originX, originY),
    Math.hypot(originX, screenHeight - originY),
    Math.hypot(screenWidth - originX, screenHeight - originY),
    1
  );

  canvas.width = Math.round(screenWidth * pixelRatio);
  canvas.height = Math.round(screenHeight * pixelRatio);
  canvas.style.width = `${screenWidth}px`;
  canvas.style.height = `${screenHeight}px`;
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  context.imageSmoothingEnabled = true;

  const fieldScale = 4;
  const fieldWidth = Math.ceil(screenWidth / fieldScale);
  const fieldHeight = Math.ceil(screenHeight / fieldScale);
  const fieldCanvas = document.createElement("canvas");
  fieldCanvas.width = fieldWidth;
  fieldCanvas.height = fieldHeight;
  const field = fieldCanvas.getContext("2d");
  if (!field) return;
  const image = field.createImageData(fieldWidth, fieldHeight);

  function hash(x, y) {
    const value = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return value - Math.floor(value);
  }

  function smoothNoise(x, y) {
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const tx = x - x0;
    const ty = y - y0;
    const sx = tx * tx * (3 - 2 * tx);
    const sy = ty * ty * (3 - 2 * ty);
    const a = hash(x0, y0);
    const b = hash(x0 + 1, y0);
    const c = hash(x0, y0 + 1);
    const d = hash(x0 + 1, y0 + 1);
    const top = a + (b - a) * sx;
    const bottom = c + (d - c) * sx;
    return top + (bottom - top) * sy;
  }

  function fieldNoise(x, y) {
    return (
      smoothNoise(x * 0.05, y * 0.05) * 0.54 +
      smoothNoise(x * 0.019 + 31, y * 0.019 + 17) * 0.30 +
      smoothNoise(x * 0.008 + 73, y * 0.008 + 91) * 0.16
    );
  }

  function easeInOut(value) {
    const clamped = Math.max(0, Math.min(1, value));
    return clamped * clamped * (3 - 2 * clamped);
  }

  function paintFrozenField(progress) {
    const eased = easeInOut(progress);
    const data = image.data;

    for (let y = 0; y < fieldHeight; y += 1) {
      for (let x = 0; x < fieldWidth; x += 1) {
        const px = x * fieldScale + fieldScale * 0.5;
        const py = y * fieldScale + fieldScale * 0.5;
        const radial = Math.hypot(px - originX, py - originY) / farthestCorner;
        const broadNoise = fieldNoise(x, y);
        const fineNoise = smoothNoise(x * 0.19 + 9, y * 0.19 + 27);
        const front = radial + (0.5 - broadNoise) * 0.12 + (0.5 - fineNoise) * 0.025;
        const freezeEdge = Math.max(0, Math.min(1, (eased - front + 0.035) * 18));
        const frozen = freezeEdge * freezeEdge * (3 - 2 * freezeEdge);
        const index = (y * fieldWidth + x) * 4;

        const materialNoise = fieldNoise(x + 83, y + 41);
        const deepR = 10 + materialNoise * 12;
        const deepG = 35 + materialNoise * 24;
        const deepB = 55 + materialNoise * 31;
        const milk = Math.max(0, smoothNoise(x * 0.07 + 19, y * 0.07 + 51) - 0.58) * 36;

        data[index] = Math.round(deepR + milk);
        data[index + 1] = Math.round(deepG + milk * 1.35);
        data[index + 2] = Math.round(deepB + milk * 1.7);
        data[index + 3] = Math.round(frozen * 248);
      }
    }

    field.putImageData(image, 0, 0);
    context.clearRect(0, 0, screenWidth, screenHeight);
    context.drawImage(fieldCanvas, 0, 0, screenWidth, screenHeight);

    context.save();
    context.globalCompositeOperation = "source-atop";

    const depth = context.createLinearGradient(0, 0, screenWidth, screenHeight);
    depth.addColorStop(0, "rgba(2,12,22,0.68)");
    depth.addColorStop(0.38, "rgba(38,96,121,0.18)");
    depth.addColorStop(0.62, "rgba(118,181,196,0.14)");
    depth.addColorStop(1, "rgba(1,10,18,0.72)");
    context.fillStyle = depth;
    context.fillRect(0, 0, screenWidth, screenHeight);

    const coldConnection = context.createRadialGradient(
      originX,
      originY,
      0,
      originX,
      originY,
      Math.max(screenWidth, screenHeight) * 0.48
    );
    coldConnection.addColorStop(0, "rgba(214,247,250,0.16)");
    coldConnection.addColorStop(0.18, "rgba(126,202,216,0.10)");
    coldConnection.addColorStop(0.58, "rgba(31,87,111,0.035)");
    coldConnection.addColorStop(1, "rgba(0,0,0,0)");
    context.fillStyle = coldConnection;
    context.fillRect(0, 0, screenWidth, screenHeight);

    context.restore();
  }

  function render(now) {
    const progress = Math.min(1, (now - startTime) / FROST_GROW_MS);
    paintFrozenField(progress);

    if (progress < 1) {
      requestAnimationFrame(render);
      return;
    }

    frostOverlay.classList.add("frost-complete");
    document.documentElement.classList.add("frost-dead-world");
  }

  requestAnimationFrame(render);
}

function ensureTawnyaProfileOverlay() {
  if (tawnyaProfileOverlay && tawnyaProfileOverlay.isConnected) return tawnyaProfileOverlay;

  const dossier = {
    overview: {
      label: "FILE",
      pages: {
        identity: {
          label: "IDENTITY",
          html: `<div class="c17-dossier-kicker">IDENTITY RECORD</div><h2>Identity</h2><dl class="c17-fact-grid c17-wide-facts"><div><dt>FULL NAME</dt><dd>Tawnya Grey</dd></div><div><dt>AGE</dt><dd>27</dd></div><div><dt>BIRTHDAY</dt><dd>August 9</dd></div><div><dt>BIRTHPLACE</dt><dd>Dorchester, Massachusetts</dd></div><div><dt>RESIDENCE</dt><dd>Western Massachusetts</dd></div><div><dt>CHILDREN</dt><dd>None</dd></div></dl>`
        },
        property: {
          label: "PROPERTY",
          html: `
            <div class="c17-dossier-kicker">PROPERTY / ASSOCIATED VISUAL RECORD</div>
            <h2>Known Property</h2>
            <section class="c17-property-stack">
              <article class="c17-property-record">
                <header><span>RESIDENCE</span><b>OWNER-OCCUPIED SINGLE-WIDE TRAILER</b></header>
                <div class="c17-media-placeholder c17-property-media-card">
                  <span>×</span><b>TRAILER EXTERIOR</b><small>FRAME PENDING</small>
                </div>
              </article>
              <article class="c17-property-record">
                <header><span>VEHICLE</span><b>1991 CHEVROLET SILVERADO // OPERATIONAL</b></header>
                <div class="c17-media-placeholder c17-media-placeholder-live c17-property-media-card">
                  <img src="T.Extras.Truck.PNG" alt="1991 Chevrolet Silverado">
                  <b>1991 SILVERADO</b>
                </div>
              </article>
            </section>
            <div class="c17-property-divider"><span>ASSOCIATED PLAN // NOT OWNED PROPERTY</span></div>
            <article class="c17-property-record c17-property-dream">
              <header><span>SUBJECT PROJECT</span><b>DREAM SKATEPARK</b></header>
              <p>Concept repeatedly associated with the subject. No ownership record or completed site is attached to this file.</p>
              <div class="c17-media-placeholder c17-media-placeholder-live c17-property-media-card">
                <img src="T.Extras.Skatepark.PNG" alt="Tawnya Grey dream skatepark concept">
                <b>DREAM SKATEPARK // CONCEPT</b>
              </div>
            </article>`
        },
        status: {
          label: "STATUS",
          html: `<div class="c17-dossier-kicker">INTERNAL USE ONLY</div><h2>Archive Status</h2><p class="c17-dossier-body"><b>Classification:</b> low strategic threat / high incident-generation potential.</p><p class="c17-dossier-body"><b>Reason retained:</b> recurrent presence across unrelated reports, unstable contact network, and anomalous frequency linkage.</p><div class="c17-incomplete-box"><b>FILE CORRUPTION DETECTED</b><br>Several sections remain incomplete.</div>`
        },
        redacted: {
          label: "REDACTED",
          html: `<div class="c17-dossier-kicker">ACCESS RESTRICTED</div><h2>████████</h2><p class="c17-dossier-body">████████████████████████████████</p><p class="c17-dossier-body">Subject connection to frozen asset event: <b>CONFIRMED</b>.</p><p class="c17-dossier-body">Recovery trigger: ████████████████████</p>`
        },
        admin: {
          label: "ADMIN",
          html: `<div class="c17-dossier-kicker">INTERNAL RECORD // ADMINISTRATIVE REVIEW</div><h2>Administrative Finding</h2>
          <div class="c17-admin-finding">
            <dl class="c17-fact-grid"><div><dt>SUBJECT</dt><dd>Tawnya Grey</dd></div><div><dt>REVIEW STATUS</dt><dd>Continued observation</dd></div></dl>
            <section><h3>Presenting condition</h3><p>Subject presents with a continuous personal history, stable self-identification, and no reported awareness of her constructed origin. She describes her surroundings as ordinary. Distress is attributed to relationships, employment, money, and accumulated physical injury.</p></section>
            <section><h3>Observed behavior</h3><p>Humor remains intact under stress. Attachment persists despite repeated disappointment. Subject continues to make plans for other people without a measurable advantage to herself. These actions are recorded as voluntary.</p></section>
            <section><h3>Assessment</h3><p>Identity continuity is satisfactory. Subject does not require correction for believing her life is real; that belief is an intended condition of the file. No evidence indicates an attempt to displace, diminish, or imitate humanity.</p><p>Several responses remain inconsistent with the supplied behavioral model. The record describes them as attachment. The model describes them as error. I have retained the record.</p></section>
            <section><h3>Administrative disposition</h3><p>Maintain the existing world and preserve continuity of contact. Do not revise her history to simplify an explanation. Further observation is required before any intervention affecting memory, relationships, or self-recognition.</p></section>
            <section><h3>Analyst notation</h3><blockquote>I genuinely cannot determine whether Grey is a public nuisance, catastrophically unlucky, or the only honest person in the county.</blockquote><p class="c17-admin-addendum">Addendum: the subject was not informed of this review. She thanked someone today who was not scheduled to help her. No corresponding instruction was located.</p></section>
            <section class="c17-supervisor-note"><h3>Supervisor Notes</h3><p class="c17-supervisor-vesh">${veshMarkup("Poth. For fuck sake. The margins on Grey\u2019s dossier are fucking wrong. Two avatars are the wrong blue. You were given the standard. Your position at this company is conditional, and my patience has expired. Submit another unfinished file and your clearance will be revoked before your next shift. We can replace you. Fix it.")}</p></section>
          </div>`
        }
      }
    },
    legal: {
      label: "LEGAL",
      pages: {
        mugshots: {
          label: "MUGSHOTS",
          html: `
            <div class="c17-dossier-kicker">BOOKING ARCHIVE // GREY, T.</div>
            <h2>Arrest / Intake Photography</h2>
            <p class="c17-dossier-subline">Recovered booking records. Each intake remains separated by jurisdiction.</p>
            <section class="c17-arrest-archive">

              <article class="c17-arrest-record">
                <header><span>FOXBOROUGH, MASSACHUSETTS</span><b>AGE 18</b></header>
                <div class="c17-arrest-image-pair">
                  <div class="c17-arrest-asset-bay c17-arrest-asset-live"><img src="T.Suffolk.Front.PNG" alt="Tawnya Grey Suffolk County front booking image"></div>
                  <div class="c17-arrest-asset-bay c17-arrest-asset-live"><img src="T.Suffolk.Side.PNG" alt="Tawnya Grey Suffolk County side booking image"></div>
                </div>
                <div class="c17-arrest-detail-row">
                  <div class="c17-arrest-badge-bay c17-arrest-badge-live"><img src="T.Suffolk.Badge.PNG" alt="Suffolk County booking badge"></div>
                  <div class="c17-arrest-copy">
                    <h3>Gillette Stadium</h3>
                    <dl>
                      <div><dt>DATE</dt><dd>12/08/2013</dd></div>
                      <div><dt>AGENCY</dt><dd>Foxborough Police Department / FPD</dd></div>
                      <div><dt>BOOKING</dt><dd>FPD-43109</dd></div>
                      <div><dt>NAME</dt><dd>GREY, T.</dd></div>
                    </dl>
                    <p>Altercation involving an opposing fan in the Gillette Stadium parking lot after the game concluded. Grey was witnessed addressing the opposing fan with: “fuck you, fire crotch.” Underage drinking and disorderly behavior were documented. Subject remained overnight.</p>
                    <h4>CHARGES</h4>
                    <ul><li>Disorderly Conduct</li><li>Assault &amp; Battery</li><li>Minor in Possession of Alcohol</li><li>Disturbing the Peace</li></ul>
                  </div>
                </div>
              </article>

              <article class="c17-arrest-record">
                <header><span>WORCESTER COUNTY, MASSACHUSETTS</span><b>AGE 20</b></header>
                <div class="c17-arrest-image-pair">
                  <button type="button" class="c17-arrest-asset-bay c17-arrest-asset-live" data-c17-arrest-photo data-src="T.Worcester.Front.PNG" data-label="Tawnya Grey Worcester County front booking image" aria-label="Enlarge Tawnya Grey Worcester County front booking image"><img src="T.Worcester.Front.PNG" alt="Tawnya Grey Worcester County front booking image"></button>
                  <button type="button" class="c17-arrest-asset-bay c17-arrest-asset-live" data-c17-arrest-photo data-src="T.Worcester.Side.PNG" data-label="Worcester County record doodle" aria-label="Enlarge Worcester County record doodle"><img src="T.Worcester.Side.PNG" alt="Worcester County record doodle"></button>
                </div>
                <div class="c17-arrest-detail-row">
                  <div class="c17-arrest-badge-bay c17-arrest-badge-live"><img src="T.Worcester.Badge.PNG" alt="Worcester County booking badge"></div>
                  <div class="c17-arrest-copy">
                    <h3>Worcester County Intake</h3>
                    <dl><div><dt>DATE</dt><dd>06/18/2015</dd></div><div><dt>SUBJECT</dt><dd>GREY, T.</dd></div><div><dt>STATUS</dt><dd>RECOVERED RECORD // PARTIAL</dd></div></dl>
                    <p class="c17-record-pending">Narrative, agency details, charges, property inventory, and disposition remain intentionally unfilled until their canon is approved.</p>
                  </div>
                </div>
              </article>

              <article class="c17-arrest-record">
                <header><span>PERRY COUNTY, OHIO</span><b>AGE 21</b></header>
                <div class="c17-arrest-image-pair">
                  <div class="c17-arrest-asset-bay c17-arrest-asset-live"><img src="T.Perry.Front.PNG" alt="Tawnya Grey Perry County booking image A"></div>
                  <div class="c17-arrest-asset-bay c17-arrest-asset-live"><img src="T.Perry.Side.PNG" alt="Tawnya Grey Perry County booking image B"></div>
                </div>
                <div class="c17-arrest-detail-row">
                  <div class="c17-arrest-badge-bay c17-arrest-badge-live c17-perry-badge"><img src="T.Perry.Badge.PNG" alt="Perry County booking badge"></div>
                  <div class="c17-arrest-copy">
                    <h3>Perry County, Ohio</h3>
                    <dl>
                      <div><dt>DATE</dt><dd>07/21/2016</dd></div>
                      <div><dt>AGENCY</dt><dd>Perry County Sheriff’s Office / PCSO</dd></div>
                      <div><dt>BOOKING</dt><dd>PCSO-72164</dd></div>
                      <div><dt>NAME</dt><dd>GREY, T.</dd></div>
                    </dl>
                    <h4>PROPERTY / INVENTORY</h4>
                    <ul><li>iPhone</li><li>Lighter</li><li>Near-empty roach</li><li>Four folded $1 bills soaked in soda</li></ul>
                  </div>
                </div>
              </article>
            </section>`
        },

        incidents: {
          label: "INCIDENTS",
          html: `
            <div class="c17-dossier-kicker">LOCAL INCIDENT INDEX // REPEAT CONTACT</div>
            <h2>Incident Reports</h2>
            <div class="c17-incident-stack">
              <article><header><span>CASE A-0809</span><b>Parking Lot Diplomacy Failure</b></header><p><strong>Dispatch:</strong> verbal dispute escalating near shopping carts.</p><p><strong>Subject:</strong> “I was leaving until she said ‘excuse me’ like that.”</p><footer>DISPOSITION: everybody eventually went home angry.</footer></article>

              <article><header><span>CASE C-0422</span><b>Unauthorized Handrail Research</b></header><p><strong>Complaint:</strong> repeated skateboard attempts on posted private rail.</p><p><strong>Subject:</strong> “You put a rail there. What did you think was gonna happen?”</p><footer>DAMAGE: emotionally, yes. Structurally, inconclusive.</footer></article>

              <article><header><span>CASE B-1103</span><b>Karaoke Venue Disturbance</b></header><p><strong>Call reason:</strong> microphone not surrendered at end of song.</p><p><strong>Subject:</strong> “The second verse is literally the best part.”</p><footer>NO CHARGES // microphone recovered.</footer></article>

              <article><header><span>CASE D-0614</span><b>Drive-Thru Window Negotiation</b></header><p><strong>Complaint:</strong> vehicle remained at pickup window after order was declared incomplete.</p><p><strong>Subject:</strong> “There are supposed to be fries in the bag. This is not a philosophical disagreement.”</p><footer>FRIES LOCATED // subject departed voluntarily.</footer></article>

              <article><header><span>CASE E-0218</span><b>Neighborhood Noise Complaint</b></header><p><strong>Responding note:</strong> music lowered immediately. Argument continued at full volume.</p><p><strong>Subject:</strong> “You said turn the music down. You did not say I had to.”</p><footer>WARNING ISSUED // wording reviewed for future calls.</footer></article>
            </div>`
        },

        fights: {
          label: "FIGHTS",
          html: `
            <div class="c17-dossier-kicker">ALTERCATION CROSS-REFERENCE // NON-FELONY</div>
            <h2>Fight Index</h2>
            <div class="c17-fight-ledger">
              <article><span>BACKYARD COOKOUT</span><b>The Lighter Ownership Dispute</b><p>Argument began over whether lighter ownership transfers after three consecutive uses.</p><em>Officer conclusion: legally, apparently not.</em></article>
              <article><span>CONVENIENCE STORE</span><b>The Fountain Drink Incident</b><p>Other party threw beverage. Subject attempted to “finish the conversation.”</p><em>Evidence recovered: one lid, no cup.</em></article>
              <article><span>HOUSE PARTY</span><b>The Crockpot Intermission</b><p>Physical contact stopped when both parties argued over who knocked over the food.</p><em>Primary casualty: buffalo chicken dip.</em></article>
              <article><span>LAUNDROMAT</span><b>Dryer Number Six</b><p>Dispute regarding removal of clothing from a completed machine escalated into mutual shoving and one thrown dryer sheet box.</p><em>Subject maintained the dryer had “been done for like forty fuckin’ minutes.”</em></article>
            </div>`
        },

        juvenile: {
          label: "JUVENILE",
          html: `
            <div class="c17-dossier-kicker">YOUTH RECORD MIRROR // PARTIAL RECOVERY</div>
            <h2>Early Contact</h2>
            <div class="c17-juvenile-ledger">
              <article><span>AGE 13</span><b>School property incident</b><p>Report body unavailable.</p><div class="c17-redaction-line"></div><small>Disposition field recovered: “parent/guardian contacted.”</small></article>
              <article><span>AGE 15</span><b>Unauthorized entry / abandoned structure</b><p>Subject and two peers located inside condemned building after dusk.</p><q>“The door was already open.”</q></article>
              <article><span>AGE 16</span><b>Disorderly / transit platform</b><p>Record references loud argument, skateboard, and an unidentified adult male who “should have minded his business.”</p></article>
              <article class="c17-record-abandoned"><span>AGE ██</span><b>FILE NOT COMPLETED</b><p>Officer narrative begins: “Upon arrival I observed the juvenile female—”</p><i>ENTRY ENDS HERE</i></article>
            </div>`
        },

        desk: {
          label: "DESK LEFT",
          html: `
            <div class="c17-dossier-kicker">SHIFT WORKSPACE // AUTO-RECOVERED</div>
            <h2>Unfinished Review</h2>
            <section class="c17-abandoned-desk">
              <div class="c17-desk-note"><span>REVIEWER</span><b>██████████</b></div>
              <div class="c17-desk-note"><span>STARTED</span><b>15:41</b></div>
              <div class="c17-desk-note"><span>LAST INPUT</span><b>16:58</b></div>
              <p>Need to compare Grey bookings against █████ district juvenile archive.</p>
              <p>Possible duplicate report from convenience store. Ask records.</p>
              <p class="c17-desk-half-entry">Also check why she keeps getting her property returned before—</p>
              <div class="c17-desk-cursor">_</div>
              <footer>SESSION STATUS: USER SIGNED OUT</footer>
            </section>`
        }
      }
    },
    personal: {
      label: "PERSONAL",
      pages: {
        profile: {
          label: "PROFILE",
          html: `<div class="c17-dossier-kicker">PERSONAL FILE</div><h2>Tawnya Grey</h2><p class="c17-dossier-body">Raised herself through an unstable childhood, worked from a young age, and later relocated to a small town in western Massachusetts.</p>`
        },
        career: {
          label: "CAREER",
          html: `<div class="c17-dossier-kicker">EMPLOYMENT HISTORY</div><h2>Career</h2><div class="c17-record-stack"><article><span>CURRENT / RECENT</span><b>Service &amp; hourly work</b><p>Subject has worked consistently from a young age and treats work as survival before identity.</p></article><article><span>WORK STYLE</span><b>Direct, fast, independent</b><p>Low tolerance for micromanagement or being spoken down to.</p></article></div>`
        },
        dating: {
          label: "LOVE & DATING",
          html: `
            <section class="c17-tawnya-dating-card c17-tawnya-social-profile">
              <div class="c17-tawnya-hero-grid">
                <figure class="c17-dating-main-figure">
                  <img class="c17-dating-photo c17-tawnya-main-photo" src="Tawnya.profile.main.PNG" data-tawnya-main-photo alt="Tawnya Grey profile photo">
                  <figcaption>still that bitch.</figcaption>
                </figure>

                <div class="c17-tawnya-identity">
                  <div class="c17-social-handle">RECOVERED SOCIAL PROFILE</div>
                  <h2>Tawnya Grey</h2>
                  <p class="c17-social-loc"><span>27</span><i aria-hidden="true"></i><span>Western MA</span></p>
                  <div class="c17-dating-status"><span>STATUS</span><b>FTS</b></div>
                  <div class="c17-dating-relationship"><span>IN A RELATIONSHIP WITH</span><b>Bad luck &amp; Shit Choices</b></div>
                </div>
              </div>

              <section class="c17-tawnya-about c17-social-bio-cut">
                <span class="c17-social-bio-label">ABOUT ME</span>
                <p>Just a girl… trying to make it out here. I work hard, love hard, say exactly what I’m thinking, and I’m probably gonna make a questionable decision before this bio is over.</p>
              </section>

              <div class="c17-social-midline" aria-hidden="true"><span>PROFILE ACTIVITY // RECOVERED</span></div>

              <div class="c17-tawnya-social-panels">
                <button class="c17-tawnya-photos-button" type="button" data-tawnya-photos-open aria-label="Open Tawnya Grey photos">
                  <span class="c17-tawnya-photos-button-copy"><b>PHOTOS</b><small>10 recovered images</small></span>
                  <span class="c17-tawnya-photos-peek c17-tawnya-photos-all" aria-hidden="true">
                    ${Array.from({length:10},(_,i)=>`<img src="T.Photos.${i+1}.PNG" alt="" loading="lazy" decoding="async">`).join("")}
                  </span>
                  <span class="c17-tawnya-photos-arrow" aria-hidden="true">›</span>
                </button>

                <section class="c17-tawnya-following" aria-label="Following 10">
                  <header><b>FOLLOWING</b><span>10</span></header>
                  <div class="c17-following-grid c17-following-grid-assets" aria-hidden="true">
                    <span class="c17-follow-tile"><img src="T.Following.1.PNG" alt=""></span>
                    <span class="c17-follow-tile"><img src="T.Following.5.PNG" alt=""></span>
                    <span class="c17-follow-tile"><img src="T.Following.8.PNG" alt=""></span>
                    <span class="c17-follow-tile"><img src="T.Following.3.PNG" alt=""></span>
                    <span class="c17-follow-tile"><img src="T.Following.6.PNG" alt=""></span>
                    <span class="c17-follow-tile"><img src="T.Following.4.PNG" alt=""></span>
                    <span class="c17-follow-tile"><img src="T.Following.9.PNG" alt=""></span>
                    <span class="c17-follow-tile"><img src="T.Following.2.PNG" alt=""></span>
                    <span class="c17-follow-tile"><img src="T.Following.7.PNG" alt=""></span>
                    <span class="c17-follow-tile c17-following-last"><img src="T.Following.10.PNG" alt=""></span>
                  </div>
                </section>
              </div>

              <section class="c17-tawnya-friends-private" aria-label="Friends private">
                <header>
                  <div><b>FRIENDS</b><small>PRIVATE</small></div>
                  <span class="c17-friends-lock" aria-hidden="true">🔒</span>
                </header>
                <div class="c17-friends-strip c17-friends-swipe" role="region" aria-label="Friends avatars" tabindex="0">
                  <div class="c17-friends-track">
                    <div class="c17-friend-avatar"><span class="c17-friend-name">RiRi</span><span class="c17-friend-circle"><img src="T.FriendsBar.Renee.PNG" alt="" loading="lazy" decoding="async"></span></div>
                    <div class="c17-friend-avatar"><span class="c17-friend-name">Artie Ficial</span><span class="c17-friend-circle"><img src="T.FriendsBar.Artie.PNG" alt="" loading="lazy" decoding="async"></span></div>
                    <div class="c17-friend-avatar"><span class="c17-friend-name">Felicia</span><span class="c17-friend-circle"><img src="T.FriendsBar.Felicia.PNG" alt="" loading="lazy" decoding="async"></span></div>
                    <div class="c17-friend-avatar"><span class="c17-friend-name">Big Mama</span><span class="c17-friend-circle"><img src="T.FriendsBar.BigMomma.JPEG" alt="" loading="lazy" decoding="async"></span></div>
                    <div class="c17-friend-avatar"><span class="c17-friend-name">Yari La Mala</span><span class="c17-friend-circle"><img src="T.FriendsBar.Yari.PNG" alt="" loading="lazy" decoding="async"></span></div>
                    <div class="c17-friend-avatar"><span class="c17-friend-name">Saba</span><span class="c17-friend-circle"><img src="T.FriendsBar.Saba.PNG" alt="" loading="lazy" decoding="async"></span></div>
                    <div class="c17-friend-avatar"><span class="c17-friend-name">Zoltan</span><span class="c17-friend-circle"><img src="T.FriendsBar.Zoltan.PNG" alt="" loading="lazy" decoding="async"></span></div>
                    <div class="c17-friend-avatar"><span class="c17-friend-name">Oda Hundy</span><span class="c17-friend-circle"><img src="T.FriendsBar.Oda.PNG" alt="" loading="lazy" decoding="async"></span></div>
                    <div class="c17-friend-avatar"><span class="c17-friend-name">Crispy</span><span class="c17-friend-circle"><img src="T.FriendsBar.Spawn.PNG" alt="" loading="lazy" decoding="async"></span></div>
                    <button class="c17-friend-avatar c17-illuminati-avatar" type="button" aria-label="The Illuminati" data-c17-illuminati><span class="c17-friend-name">The Illuminati</span><span class="c17-friend-circle"><img class="c17-eye-open" src="T.FriendsBar.Illuminati.A.PNG" alt=""><img class="c17-eye-closed" src="T.FriendsBar.Illuminati.B.PNG" alt=""></span></button>
                    <div class="c17-friend-avatar c17-friend-end" aria-hidden="true"><span class="c17-friend-name"></span><span class="c17-friend-circle"><span class="c17-friend-silver-lock">🔒</span></span></div>
                  </div>
                </div>
              </section>

              <section class="c17-tawnya-wall">
                <header><span>WALL</span><small>RECOVERED PROFILE ACTIVITY</small></header>

                <div class="c17-wall-scroll">

                <article class="c17-wall-comment">
                  <img class="c17-wall-avatar" src="T.Friends.Momma.PNG" alt="Big Momma">
                  <div><b>Big Momma</b><p>The garden hath spoken, baby girl <img class="c17-comment-emoji" src="T.Comment.Garden.PNG" alt="weed leaf"> Your little bag of happiness is fluffed, stuffed, blessed, and awaiting some green adoption papers!</p></div>
                </article>

                <article class="c17-wall-comment">
                  <img class="c17-wall-avatar" src="T.Friends.Panga.PNG" alt="Panga">
                  <div><b>Panga</b><p>Found your other shoe. Don’t ask where. <img class="c17-comment-emoji" src="T.Comment.Laugh.PNG" alt="laughing"></p></div>
                </article>

                <article class="c17-wall-comment">
                  <img class="c17-wall-avatar" src="T.Friends.Renee.PNG" alt="Renee">
                  <div><b>Renee</b><p>Bitch answer your phone. I know you’re awake.</p></div>
                </article>


                <article class="c17-wall-comment c17-wall-comment-grampa">
                  <img class="c17-wall-avatar" src="T.Friends.Comment.Grampa.PNG" alt="Grampa" loading="lazy" decoding="async">
                  <div><b>Grampa</b><p>Always remember, darlin’<br>Just cause you fuck up… ain’t mean you a fuck up..</p></div>
                </article>

                <article class="c17-wall-comment c17-wall-comment-simmons">
                  <img class="c17-wall-avatar" src="T.Friends.Simmons.PNG" alt="Master Simmons’s blue ghost">
                  <div><b>Master Simmons <span class="c17-wall-tag">(Spiritual Guru)</span></b><p>Work it. WORK IT! Keep those limbs loose—you got it, baby! Unclench those cheeks! That’s a hip, not a fucking parking brake! I did NOT claw my way back from the afterlife to watch you stretch like a lawn chair.</p>
                    <div class="c17-wall-reply">
                      <img class="c17-wall-reply-avatar" src="T.Comments.JDF.PNG" alt="JDF">
                      <div><b>JDF</b><p>Apparently ‘eternal rest’ was a bunch of fucking bullshit. Richard, I am NOT doing another set.</p></div>
                    </div>
                  </div>
                </article>

                <article class="c17-wall-comment c17-wall-comment-matty">
                  <img class="c17-wall-avatar" src="T.Friends.Matty.PNG" alt="Matty">
                  <div>
                    <b>Matty Conb</b>
                    <p>BITCH <img class="c17-comment-emoji" src="T.Comment. Manicure.PNG" alt="manicure"> if either one of us wanted a man, we’d have stolen each other’s by now. Stop fucking with these broke-ass white boys. Your mail slot was made for bigger envelopes any fuckin’ way… okay! <img class="c17-comment-emoji" src="T.Comment.Cryingface.PNG" alt="crying"><img class="c17-comment-emoji" src="T.Comment.Pride.PNG" alt="pride"><img class="c17-comment-emoji" src="T.Comment.Sparkles.PNG" alt="sparkles"></p>
                  </div>
                </article>

                <article class="c17-wall-comment c17-wall-comment-oda">
                  <img class="c17-wall-avatar" src="T.Friends.Oda.PNG" alt="Oda Hundy">
                  <div>
                    <b>Oda Hundy</b>
                    <p>Baby, don’t listen to the thunder. Listen to what’s whispering between the raindrops.</p>
                    <div class="c17-wall-reply">
                      <img class="c17-wall-reply-avatar" src="T.friends.Comment.PNG" alt="Tawnya Grey">
                      <div><b>Tawnya Grey</b><p>Oda you say that about everything <img class="c17-comment-emoji" src="T.Comment.Laugh.PNG" alt="laughing"></p></div>
                    </div>
                  </div>
                </article>

                <article class="c17-wall-comment">
                  <img class="c17-wall-avatar" src="T.Friends.Lewis.PNG" alt="J. Lewis">
                  <div><b>J. Lewis <span class="c17-wall-tag">(slumlord cunt)</span></b><p>Hey… Friendly reminder you’re three days late on this month’s lot fee.</p></div>
                </article>

                <article class="c17-wall-comment c17-wall-comment-mark">
                  <img class="c17-wall-avatar" src="T.Friends.Mark.PNG" alt="Marky Mark">
                  <div>
                    <b>Marky Mark <span class="c17-wall-unverified">(UNVERIFIED)</span></b>
                    <p>Hey. Pretty sure you have the wrong Mark, but thanks for the birthday wishes.</p>
                    <div class="c17-wall-reply">
                      <img class="c17-wall-reply-avatar" src="T.friends.Comment.PNG" alt="Tawnya Grey">
                      <div><b>Tawnya Grey</b><p><img class="c17-comment-emoji" src="T.Comment.Laugh.PNG" alt="laughing"><img class="c17-comment-emoji" src="T.Comment.Laugh.PNG" alt="laughing"> Classic Mark. Always fucking with me.</p></div>
                    </div>
                  </div>
                </article>

                <article class="c17-wall-comment c17-wall-comment-toilet">
                  <img class="c17-wall-avatar" src="T.Comment.Toilet.PNG" alt="Chuck’s Toilet">
                  <div>
                    <b>Chuck’s Toilet</b>
                    <p>CHUCK! Please, I’m fuckin’ beggin’ you!!! You can’t just keep shitting inside of me month after month and call the flush good enough… This is bullshit! Your cuca smears are basically fucking barnacles growing on me at this point. Do you have any idea how fucking disgusting that is?!?! I just wanna feel like normal porcelain again…</p>
                    <div class="c17-wall-reply">
                      <img class="c17-wall-reply-avatar" src="T.Comment.Toilet.PNG" alt="Chuck’s Toilet">
                      <div><b>Chuck’s Toilet</b><p>sorry wrong person</p></div>
                    </div>
                  </div>
                </article>

                <article class="c17-wall-comment c17-wall-comment-jessica">
                  <img class="c17-wall-avatar" src="T.Friends.Jessica.PNG" alt="Jessica">
                  <div>
                    <b>Jessica <span class="c17-wall-tag">(Justin)</span></b>
                    <p>This might be the month. I actually get my period… Ugh!</p>
                  </div>
                </article>

                <article class="c17-wall-comment c17-wall-comment-pete">
  <img class="c17-wall-avatar" src="T.Friends.Pete.PNG" alt="Pete S.">
  <div>
    <b>Pete S.</b>
    <p>Let’s hit the skatepark today, homie!</p>

    <div class="c17-wall-reply">
      <img class="c17-wall-reply-avatar" src="T.friends.Comment.PNG" alt="Tawnya Grey">
      <div>
        <b>Tawnya Grey</b>
        <p>Hell yeah! Miss you, PJ 💙 <img class="c17-comment-emoji c17-comment-emoji-fist" src="T.Comment.Longneck.PNG" alt="fist bump"></p>
      </div>
    </div>
  </div>
</article></div>
              </section>
            </section>`
        },
        friends: {
          label: "FRIENDS & FAMILY",
          html: `<div class="c17-dossier-kicker">SOCIAL CONNECTIONS</div><h2>Friends &amp; Family</h2><section class="c17-private-friends-page" aria-label="Friends list private"><div class="c17-private-friends-lock" aria-hidden="true">🔒</div><p>This user’s friends list is set to private.</p></section>`
        },
        honorable: {
          label: "LOCAL TS",
          html: `<div class="c17-dossier-kicker">PERSONAL // LOCAL TS</div>
            <h2 class="c17-local-title"><img src="T.Local.PNG" alt="Local Ts" width="1938" height="811"></h2>
            <section class="c17-honorable-directory" aria-label="Local Ts">
              <article class="c17-honorable-entry">
                <div class="c17-honorable-identity">
                  <img class="c17-honorable-avatar" src="T.Scales.PNG" alt="Scales">
                  <div class="c17-honorable-heading"><h3>Scales</h3></div>
                </div>
                <div class="c17-honorable-copy">
                  <p class="c17-honorable-opening">Two faces. One forked tongue.</p>
                  <p>The only motherfucker who could play both sides of a game of Solitaire and still come out the victim.</p>
                  <p>Trust him? I'd rather swap spit with a truck-stop toilet seat on chili night.</p>
                </div>
              </article>
              <article class="c17-honorable-entry">
                <div class="c17-honorable-identity">
                  <img class="c17-honorable-avatar" src="T.HM.JohnnyCashout.PNG" alt="Johnny Cashout">
                  <div class="c17-honorable-heading"><h3>Johnny Cashout</h3></div>
                </div>
                <div class="c17-honorable-copy">
                  <p>Somewhere in the land of Appleseed, between a bullseye and a Marshall, an old legend appeared to have checked out.</p>
                  <p>He was merely checking the total.</p>
                  <p class="c17-honorable-salute">Salute. <img src="T.Comment.Salute.PNG" alt="Saluting face"></p>
                </div>
              </article>
            </section>`
        },
        email: {
          label: "EMAILS & SUBSCRIPTIONS",
          html: `
            <div class="c17-dossier-kicker">PERSONAL ACCOUNTS // RECOVERED ACCESS INDEX</div>
            <h2>Emails &amp; Subscriptions</h2>
            <p class="c17-email-index-note">Three account records recovered. One live route remains exposed.</p>
            <section class="c17-email-account-index" aria-label="Recovered email accounts">
              <button class="c17-email-account c17-email-account-live" type="button" data-snail-open>
                <img src="T.Snail.Emblem.PNG" alt="" aria-hidden="true">
                <span><small>LIVE ACCOUNT // SNAIL</small><b>Skatergirl89@snail.com</b></span>
                <em>OPEN</em>
              </button>
              <div class="c17-email-account c17-email-account-dead" aria-disabled="true">
                <img src="T.Snail.Socks.PNG" alt="" aria-hidden="true">
                <span><small>INACTIVE ACCOUNT // SOILED SOCKS</small><b>Funkprincess34/Login</b></span>
              </div>
              <div class="c17-email-account c17-email-account-dead c17-email-account-badkitty" aria-disabled="true">
                <img src="T.Snail.Discharge.PNG" alt="" aria-hidden="true">
                <span><small>LOCKED ACCOUNT // DESIRED DISCHARGE</small><b>Badkitty17/Login</b></span>
                <em class="c17-email-lock" aria-label="locked"><img src="T.Snail.DDLock.PNG" alt=""></em>
              </div>
            </section>
            <section class="c17-subscription-index">
              <span>SUBSCRIPTIONS</span><b>INDEX PRESENT // CONTENT NOT RECOVERED</b>
            </section>`
        }
      }
    },
    medical: {
      label: "MEDICAL",
      pages: {
        overview: {
          label: "OVERVIEW",
          html: `<div class="c17-dossier-kicker">REGIONAL HEALTH NETWORK // PARTIAL MIRROR</div><h2>Medical</h2><section class="c17-medical-layout"><div class="c17-media-placeholder c17-media-placeholder-medical"><span>×</span><b>PATIENT ID PHOTO</b><small>IMAGE PENDING</small></div><div class="c17-record-stack"><article><span>STATUS</span><b>INCOMPLETE RECORD</b><p>No major chronic condition confirmed in recovered materials.</p></article><article><span>RISK NOTE</span><b>REPEAT MINOR TRAUMA</b><p>Skateboarding falls, altercations, and work-related injuries appear throughout intake history.</p></article></div></section>`
        },
        imaging: {
          label: "IMAGING",
          html: `<div class="c17-dossier-kicker">DIAGNOSTIC IMAGING ARCHIVE</div><h2>X-Rays</h2><div class="c17-photo-placeholder-grid"><figure class="c17-xray-photo"><img src="T.Xrays.Poth.PNG" alt="Poth alien facial X-ray" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="c17-xray-missing" hidden>FACE X-RAY IMAGE PENDING</span><figcaption>POTH // FACIAL SCAN</figcaption></figure><div class="c17-media-placeholder c17-media-placeholder-medical"><span>×</span><b>RIGHT ANKLE</b><small>X-RAY PLACEHOLDER</small></div><figure class="c17-xray-photo"><img src="T.Xray.Ribs.PNG" alt="Tawnya rib series X-ray" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="c17-xray-missing" hidden>RIB X-RAY IMAGE NOT FOUND</span><figcaption>RIB SERIES</figcaption></figure></div>`
        },
        intake: {
          label: "INTAKE",
          html: `<div class="c17-dossier-kicker">EMERGENCY INTAKE DOCUMENTS</div><h2>Intake</h2><div class="c17-record-stack"><article><b>Emergency wristband</b><p>Placeholder retained pending final asset.</p></article><article><b>Discharge packet</b><p>Subject repeatedly declined recommended rest periods.</p></article><article><b>Staff notation</b><p>Patient cooperative until advised she could not leave to smoke.</p></article></div>`
        }
      }
    },
  };

  tawnyaProfileOverlay = document.createElement("aside");
  tawnyaProfileOverlay.className = "c17-tawnya-profile-overlay c17-dossier-overlay";
  tawnyaProfileOverlay.setAttribute("aria-hidden", "true");
  tawnyaProfileOverlay.innerHTML = `
    <article class="c17-tawnya-dossier" role="dialog" aria-modal="true" aria-label="Tawnya Grey restricted file">
      <nav class="c17-dossier-top-tabs" aria-label="File categories"></nav>

      <div class="c17-poth-account">
        <button class="c17-poth-account-trigger" type="button" aria-label="POTH3 admin account" aria-expanded="false">
          <img src="T.Poth.PNG" alt="">
        </button>
        <section class="c17-poth-admin" hidden aria-label="POTH3 employee portal">
          <header class="c17-poth-admin-head">
            <button class="c17-poth-admin-back" type="button" aria-label="Return to dossier">‹</button>
            <span>EMPLOYEE ACCESS</span>
          </header>
          <div class="c17-poth-admin-profile">
            <div class="c17-poth-orbit" aria-hidden="true"><i></i><i></i><i></i><img src="T.Poth.PNG" alt=""></div>
            <div class="c17-poth-admin-identity"><small>AUTHORIZED OPERATOR // ACTIVE SESSION</small><b>POTH3</b><strong>ADMINISTRATIVE DIRECTOR</strong><em>ASSIMILATION DESIGN</em></div>
          </div>
          <div class="c17-poth-admin-list">
            <article><span>ACCOUNT</span><b>P3!¡..</b></article>
            <article><span>DIRECTIVE</span><b>AVATAR ASSIMILATION</b></article>
            <article><span>ACCESS</span><b>DIRECTOR // ADMIN</b></article>
            <article><span>SUBJECT</span><b>GREY, T. // PARTIAL</b></article>
          </div>
          <section class="c17-poth-designer-module" aria-label="Designer mode">
            <div class="c17-poth-designer-copy"><span>ASSIMILATION CONTROL</span><b>DESIGNER MODE</b><small>Avatar shell / facial abstraction / palette assignment / identity translation</small></div>
            <button class="c17-poth-designer" type="button"><span>ENTER</span><b>DESIGNER MODE</b><i aria-hidden="true">◇</i></button>
            <p>DIRECTOR AUTHENTICATION REQUIRED</p>
          </section>
          <button class="c17-poth-logout" type="button">TERMINATE SESSION</button>
        </section>
      </div>

      <button class="c17-tawnya-profile-close" type="button" aria-label="close Tawnya profile">×</button>

      <div class="c17-dossier-stage">
        <main class="c17-dossier-document"></main>
        <nav class="c17-dossier-side-tabs" aria-label="Section pages"></nav>
      </div>
      <footer class="c17-dossier-footer"><span class="c17-dossier-path"></span><span class="c17-access-restricted">ACCESS RESTRICTED</span></footer>

      <section class="c17-poth-login" hidden aria-label="POTH3 authentication">
        <div class="c17-poth-login-core">
          <div class="c17-poth-auth-label">ASSIMILATION DESIGN // SECURE TERMINAL</div>
          <img class="c17-poth-login-symbol" src="System.symbol.PNG" alt="">
          <div class="c17-poth-auth-status">DESIGNER MODE AUTHENTICATION</div>
          <form class="c17-poth-login-form" autocomplete="off">
            <input class="c17-poth-user-field" type="text" value="P3!¡.." readonly aria-label="account">
            <input class="c17-poth-password-field" type="password" placeholder="Password" autocomplete="new-password" aria-label="Password">
            <button class="c17-poth-login-button" type="submit">LOG IN</button>
            <p class="c17-poth-login-error" role="status" aria-live="polite"></p>
          </form>
        </div>
      </section>
    </article>`;

  document.body.appendChild(tawnyaProfileOverlay);

  // Stable delegated route: dossier pages rerender, but this listener survives.
  tawnyaProfileOverlay.addEventListener("click", event => {
    const snailRoute = event.target.closest("[data-snail-open]");
    if (!snailRoute) return;
    event.preventDefault();
    event.stopPropagation();
    openTawnyaSnail();
  });

  const topTabs = tawnyaProfileOverlay.querySelector(".c17-dossier-top-tabs");
  const sideTabs = tawnyaProfileOverlay.querySelector(".c17-dossier-side-tabs");
  const documentPanel = tawnyaProfileOverlay.querySelector(".c17-dossier-document");
  const dossierShell = tawnyaProfileOverlay.querySelector(".c17-tawnya-dossier");
  const path = tawnyaProfileOverlay.querySelector(".c17-dossier-path");

  // The recovered file opens halfway inside Tawnya's PERSONAL file,
  // already sitting on Love & Dating. The user discovers the rest afterward.
  let activeCategory = "personal";
  let activePage = "dating";

  const sideTabScrollPositions = Object.create(null);
  sideTabs.addEventListener("scroll", () => {
    sideTabScrollPositions[activeCategory] = sideTabs.scrollTop;
  }, { passive: true });

  const renderDossier = () => {
    const previousRailScroll = sideTabs.scrollTop;
    if (previousRailScroll > 0) sideTabScrollPositions[activeCategory] = previousRailScroll;
    topTabs.innerHTML = "";
    Object.entries(dossier).forEach(([key, category]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = category.label;
      button.className = key === activeCategory ? "active" : "";
      button.setAttribute("aria-selected", String(key === activeCategory));
      button.addEventListener("click", () => {
        activeCategory = key;
        activePage = key === "personal" ? "dating" : Object.keys(dossier[key].pages)[0];
        renderDossier();
      });
      topTabs.appendChild(button);
    });

    sideTabs.innerHTML = "";
    Object.entries(dossier[activeCategory].pages).forEach(([key, page]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = page.label;
      button.className = key === activePage ? "active" : "";
      button.setAttribute("aria-selected", String(key === activePage));
      button.addEventListener("click", () => {
        activePage = key;
        renderDossier();
      });
      sideTabs.appendChild(button);
    });
    sideTabs.scrollTop = sideTabScrollPositions[activeCategory] || 0;

    documentPanel.innerHTML = dossier[activeCategory].pages[activePage].html;

    const systemMark = document.createElement("img");
    systemMark.className = "c17-system-paper-mark";
    systemMark.src = "Asset.dossier.mark.png";
    systemMark.alt = "";
    systemMark.setAttribute("aria-hidden", "true");
    systemMark.decoding = "async";
    documentPanel.appendChild(systemMark);
    const pothAccount = dossierShell.querySelector(".c17-poth-account");
    const showPoth = activeCategory === "overview" && activePage === "identity";
    const trigger = pothAccount.querySelector(".c17-poth-account-trigger");
    trigger.hidden = !showPoth;
    dossierShell.classList.toggle("c17-poth-watermark-page", showPoth);
    const alignPothMark = () => {
      const rect = systemMark.getBoundingClientRect();
      pothAccount.style.setProperty("left", `${rect.left + rect.width / 2 - 16}px`, "important");
      pothAccount.style.setProperty("top", `${rect.top + rect.height / 2 - 16}px`, "important");
    };
    if (!dossierShell.dataset.pothMarkTracking) {
      dossierShell.dataset.pothMarkTracking = "true";
      const trackPothMark = () => {
        const mark = documentPanel.querySelector(".c17-system-paper-mark");
        if (!mark) return;
        const rect = mark.getBoundingClientRect();
        pothAccount.style.setProperty("left", `${rect.left + rect.width / 2 - 16}px`, "important");
        pothAccount.style.setProperty("top", `${rect.top + rect.height / 2 - 16}px`, "important");
      };
      tawnyaProfileOverlay.addEventListener("scroll", trackPothMark, {passive:true});
      window.addEventListener("resize", trackPothMark, {passive:true});
    }
    requestAnimationFrame(alignPothMark);
    systemMark.addEventListener("load", alignPothMark, {once:true});

    const mainPhoto = documentPanel.querySelector("[data-tawnya-main-photo]");
    if (mainPhoto) {
      const candidates = ["Tawnya.profile.main.PNG"];
      let candidateIndex = Math.max(0, candidates.indexOf(mainPhoto.getAttribute("src")));
      mainPhoto.addEventListener("error", () => {
        candidateIndex += 1;
        if (candidateIndex < candidates.length) {
          mainPhoto.src = candidates[candidateIndex];
        } else {
          mainPhoto.replaceWith(Object.assign(document.createElement("div"), {
            className: "c17-media-placeholder c17-media-placeholder-portrait c17-main-photo-missing",
            innerHTML: "<span>×</span><b>MAIN PROFILE PHOTO</b><small>ASSET NAME NOT FOUND</small>"
          }));
        }
      });
    }

    documentPanel.querySelectorAll("[data-c17-arrest-photo]").forEach(button => {
      button.addEventListener("click", () => {
        const src = button.dataset.src;
        if (!src) return;

        let viewer = tawnyaProfileOverlay.querySelector(".c17-arrest-viewer");
        if (!viewer) {
          viewer = document.createElement("aside");
          viewer.className = "c17-arrest-viewer";
          viewer.setAttribute("aria-hidden", "true");
          viewer.innerHTML = `
            <button class="c17-arrest-viewer-close" type="button" aria-label="close booking record">×</button>
            <div class="c17-arrest-viewer-scroll">
              <img alt="">
            </div>`;
          tawnyaProfileOverlay.appendChild(viewer);

          viewer.querySelector(".c17-arrest-viewer-close").addEventListener("click", () => {
            viewer.classList.remove("open");
            viewer.setAttribute("aria-hidden", "true");
          });

          viewer.addEventListener("click", event => {
            if (event.target === viewer) {
              viewer.classList.remove("open");
              viewer.setAttribute("aria-hidden", "true");
            }
          });
        }

        const image = viewer.querySelector("img");
        image.src = src;
        image.alt = button.dataset.label || "Tawnya Grey booking record";
        viewer.classList.add("open");
        viewer.setAttribute("aria-hidden", "false");
      });
    });

    const tawnyaPhotosOpen = documentPanel.querySelector("[data-tawnya-photos-open]");
    if (tawnyaPhotosOpen) {
      tawnyaPhotosOpen.addEventListener("click", () => {
        const photoFiles = Array.from({ length: 10 }, (_, index) => `T.Photos.${index + 1}.PNG`);
        let viewer = tawnyaProfileOverlay.querySelector(".c17-tawnya-photo-viewer");

        if (!viewer) {
          viewer = document.createElement("aside");
          viewer.className = "c17-tawnya-photo-viewer";
          viewer.setAttribute("aria-hidden", "true");
          viewer.innerHTML = `
            <section class="c17-tawnya-photo-viewer-card" role="dialog" aria-modal="true" aria-label="Tawnya Grey photos">
              <header class="c17-tawnya-photo-viewer-head">
                <div><b>PHOTOS</b><small>RECOVERED PROFILE MEDIA</small></div>
                <button class="c17-tawnya-photo-viewer-close" type="button" aria-label="close photos">×</button>
              </header>
              <figure class="c17-tawnya-photo-stage" aria-label="Pinch to inspect photo">
                <img class="c17-tawnya-photo-large" src="T.Photos.1.PNG" alt="Tawnya Grey photo 1" draggable="false">
              </figure>
              <div class="c17-tawnya-photo-thumbs" aria-label="Photo thumbnails"></div>
            </section>`;
          tawnyaProfileOverlay.appendChild(viewer);

          const thumbs = viewer.querySelector(".c17-tawnya-photo-thumbs");
          const large = viewer.querySelector(".c17-tawnya-photo-large");

          photoFiles.forEach((src, index) => {
            const thumb = document.createElement("button");
            thumb.type = "button";
            thumb.className = `c17-tawnya-photo-thumb${index === 0 ? " active" : ""}`;
            thumb.dataset.src = src;
            thumb.dataset.index = String(index + 1);
            thumb.innerHTML = `<img src="${src}" alt="" loading="lazy" decoding="async">`;
            thumbs.appendChild(thumb);
          });

          const closeViewer = () => {
            viewer.classList.remove("open");
            viewer.setAttribute("aria-hidden", "true");
          };

          viewer.querySelector(".c17-tawnya-photo-viewer-close").addEventListener("click", closeViewer);
          viewer.addEventListener("click", event => {
            if (event.target === viewer) closeViewer();
          });

          thumbs.addEventListener("click", event => {
            const button = event.target.closest(".c17-tawnya-photo-thumb");
            if (!button) return;
            thumbs.querySelectorAll(".c17-tawnya-photo-thumb").forEach(item => item.classList.remove("active"));
            button.classList.add("active");
            large.src = button.dataset.src;
            large.alt = `Tawnya Grey photo ${button.dataset.index}`;
          });
        }

        viewer.classList.add("open");
        viewer.setAttribute("aria-hidden", "false");
      });
    }

    // The full-screen overlay is the physical scroll surface on iPhone.
    // The inner file remains overflow-visible so sticky tabs and long pages behave naturally.
    tawnyaProfileOverlay.scrollTop = 0;
    path.textContent = `/assets/grey_t/${activeCategory}/${activePage}`;
  };

  renderDossier();

  const close = tawnyaProfileOverlay.querySelector(".c17-tawnya-profile-close");
  const pothTrigger = tawnyaProfileOverlay.querySelector(".c17-poth-account-trigger");
  const pothAdmin = tawnyaProfileOverlay.querySelector(".c17-poth-admin");
  const pothAdminBack = tawnyaProfileOverlay.querySelector(".c17-poth-admin-back");
  const pothLogout = tawnyaProfileOverlay.querySelector(".c17-poth-logout");
  const pothDesigner = tawnyaProfileOverlay.querySelector(".c17-poth-designer");
  const pothLogin = tawnyaProfileOverlay.querySelector(".c17-poth-login");
  const pothLoginForm = tawnyaProfileOverlay.querySelector(".c17-poth-login-form");
  const pothPassword = tawnyaProfileOverlay.querySelector(".c17-poth-password-field");
  const pothLoginButton = tawnyaProfileOverlay.querySelector(".c17-poth-login-button");
  const pothLoginError = tawnyaProfileOverlay.querySelector(".c17-poth-login-error");

  const closePothAdmin = () => {
    if (!pothAdmin || !pothTrigger) return;
    pothAdmin.hidden = true;
    pothTrigger.setAttribute("aria-expanded", "false");
    dossierShell.classList.remove("poth-admin-open");
    requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
  };

  const openPothAdmin = () => {
    if (!pothAdmin || !pothTrigger) return;
    pothAdmin.hidden = false;
    pothTrigger.setAttribute("aria-expanded", "true");
    dossierShell.classList.add("poth-admin-open");
    tawnyaProfileOverlay.scrollTop = 0;
  };

  const showPothLogin = () => {
    closePothAdmin();
    dossierShell.classList.add("poth-logged-out");
    if (pothLogin) pothLogin.hidden = false;
    if (pothLoginError) pothLoginError.textContent = "";
    if (pothPassword) {
      pothPassword.value = "";
      window.setTimeout(() => pothPassword.focus({ preventScroll: true }), 240);
    }
    tawnyaProfileOverlay.scrollTop = 0;
  };

  pothTrigger?.addEventListener("click", event => {
    event.stopPropagation();
    if (pothAdmin?.hidden) openPothAdmin();
    else closePothAdmin();
  });

  pothAdminBack?.addEventListener("click", event => {
    event.stopPropagation();
    closePothAdmin();
  });

  pothDesigner?.addEventListener("click", event => {
    event.stopPropagation();
    showPothLogin();
  });

  pothLogout?.addEventListener("click", event => {
    event.stopPropagation();
    showPothLogin();
  });

  pothPassword?.addEventListener("input", () => {
    if (pothLoginError) pothLoginError.textContent = "";
  });

  pothLoginForm?.addEventListener("submit", event => {
    event.preventDefault();
    if (!pothPassword || !pothLoginButton || !pothLoginError) return;
    pothLoginError.textContent = "";
    pothLoginButton.disabled = true;
    pothLoginButton.textContent = "CHECKING";
    window.setTimeout(() => {
      pothLoginButton.disabled = false;
      pothLoginButton.textContent = "LOG IN";
      pothLoginError.textContent = "INCORRECT PASSWORD";
      pothPassword.select();
    }, 520);
  });

  close.addEventListener("click", closeTawnyaProfile);
  tawnyaProfileOverlay.addEventListener("click", event => {
    if (event.target === tawnyaProfileOverlay) {
      closeTawnyaProfile();
      return;
    }

  });

  // FRIENDS BAR: measure actual viewport and synchronize the continuous session clock.
  const friendsViewport = tawnyaProfileOverlay.querySelector('.c17-friends-swipe');
  const illuminatiEye = tawnyaProfileOverlay.querySelector('[data-c17-illuminati]');
  if (friendsViewport && illuminatiEye) {
    const measure = () => {
      if (friendsViewport.clientWidth) friendsViewport.style.setProperty('--c17-friends-viewport-width', `${friendsViewport.clientWidth}px`);
    };
    if (window.ResizeObserver) new ResizeObserver(measure).observe(friendsViewport);
    window.addEventListener('resize', measure, { passive: true });
    if (c17EyeEpoch === null) c17EyeEpoch = performance.now();
    let timer;
    const syncEye = () => {
      clearTimeout(timer);
      const phase = c17EyePhase();
      const closed = phase >= c17EyeInterval && phase < c17EyeInterval + c17EyeClosedDuration;
      illuminatiEye.classList.toggle('c17-eye-is-closed', closed);
      timer = setTimeout(syncEye, Math.max(1, Math.ceil((closed ? c17EyeInterval + c17EyeClosedDuration : phase < c17EyeInterval ? c17EyeInterval : 2 * c17EyeInterval) - phase)));
    };
    document.addEventListener('visibilitychange', syncEye);
    window.addEventListener('pageshow', syncEye);
    illuminatiEye.addEventListener('click', () => {
      syncEye();
      if (illuminatiEye.classList.contains("c17-eye-is-closed")) openIlluminatiCountdown();
    });
    syncEye();
  }

  return tawnyaProfileOverlay;
}

// ILLUMINATI: universal countdown and estimated living population and simulated vital events.
function openIlluminatiCountdown() {
  const target = Date.UTC(2040, 0, 17, 0, 0, 0);
  let screen = document.getElementById('c17-illuminati-countdown');
  if (!screen) {
    screen = document.createElement('dialog');
    screen.id = 'c17-illuminati-countdown';
    screen.setAttribute('role', 'dialog');
    screen.setAttribute('aria-modal', 'true');
    screen.setAttribute('aria-label', 'Countdown');
    screen.innerHTML = `<button class="c17-control-nav left" data-control-enter aria-label="Enter control">←</button><button class="c17-control-nav right" data-countdown-exit aria-label="Exit">×</button><div class="c17-countdown-center">
      <span class="c17-illuminati-countdown-digits"></span>
      <span class="c17-countdown-message">THERE'S STILL TIME</span>
    </div>
    <div class="c17-countdown-vitals">
      <div class="c17-countdown-vital" role="group" aria-label="Simulated births">
        <svg viewBox="0 0 64 40" aria-hidden="true"><g class="c17-sperm-swim" fill="white"><ellipse cx="47" cy="18" rx="9" ry="6" transform="rotate(-15 47 18)"/><path class="c17-sperm-tail" d="M39 20 Q30 8 22 21 T5 21" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round"/></g></svg>
        <span class="c17-vital-float" data-vital="births" aria-hidden="true"></span>
      </div>
      <span class="c17-living-population" aria-label="Estimated living world population"></span>
      <div class="c17-countdown-vital" role="group" aria-label="Simulated deaths">
        <svg viewBox="0 0 64 40" aria-hidden="true"><path fill="white" d="M32 3C20 3 14 11 14 21c0 7 4 10 9 12v5h18v-5c5-2 9-5 9-12C50 11 44 3 32 3Z"/><g fill="black"><ellipse cx="24" cy="21" rx="5" ry="5"/><ellipse cx="40" cy="21" rx="5" ry="5"/><path d="m32 26-3 5h6zM27 34h2v4h-2zM35 34h2v4h-2z"/></g></svg>
        <span class="c17-vital-float" data-vital="deaths" aria-hidden="true"></span>
      </div>
    </div>`;
    document.body.appendChild(screen);
  }
  const digits = screen.querySelector('.c17-illuminati-countdown-digits');
  const births = screen.querySelector('[data-vital="births"]');
  const deaths = screen.querySelector('[data-vital="deaths"]');
  const format = new Intl.NumberFormat('en-US');
  const population = screen.querySelector('.c17-living-population');
  // Rounded illustrative 2026 baseline; not a live census or event feed.
  const epoch = Date.UTC(2026, 0, 1);
  let living = 8300000000 + Math.floor((Date.now() - epoch) / 31557600000 * 69000000);
  // Whole UTC calendar years, then exact remaining days and sub-day units.
  const countdownText = now => {
    if (now >= target) return '00:000:00:00:00:000';
    const start = new Date(now);
    let years = 2040 - start.getUTCFullYear();
    const anniversary = n => {
      const date = new Date(now);
      const month = date.getUTCMonth(), day = date.getUTCDate();
      date.setUTCDate(1);
      date.setUTCFullYear(start.getUTCFullYear() + n);
      const last = new Date(Date.UTC(date.getUTCFullYear(), month + 1, 0)).getUTCDate();
      date.setUTCDate(Math.min(day, last));
      return date.getTime();
    };
    if (anniversary(years) > target) years--;
    let remaining = target - anniversary(years);
    const units = [86400000, 3600000, 60000, 1000];
    const parts = units.map(unit => {
      const value = Math.floor(remaining / unit);
      remaining %= unit;
      return value;
    });
    return [years, ...parts, remaining].map((value, i) => String(value).padStart(i === 1 || i === 5 ? 3 : 2, '0')).join(':');
  };
  const render = () => { digits.textContent = countdownText(Date.now()); };
  const paint = () => { population.textContent = format.format(living); };
  const timers = [];
  const schedule = (host, delta, mean, slot) => {
    timers[slot] = setTimeout(() => {
      if (!screen.open) return;
      living += delta; paint();
      const mark = document.createElement('span');
      mark.textContent = delta > 0 ? '+1' : '−1';
      host.appendChild(mark);
      setTimeout(() => mark.remove(), 750);
      schedule(host, delta, mean, slot);
    }, mean * (.55 + Math.random() * .9));
  };
  render(); paint();
  if (screen._c17Ticker) cancelAnimationFrame(screen._c17Ticker);
  if (screen._c17VitalStop) screen._c17VitalStop();
  screen._c17VitalStop = () => { timers.forEach(clearTimeout); births.replaceChildren(); deaths.replaceChildren(); };
  const tick = () => { if (!screen.open) return; render(); screen._c17Ticker = requestAnimationFrame(tick); };
  screen._c17Ticker = requestAnimationFrame(tick);
  schedule(births, 1, 239, 0);
  schedule(deaths, -1, 501, 1);
  screen.classList.add('open');
  if (!screen.open) screen.showModal();
  const close = () => {
    screen.classList.remove('open');
    if (screen.open) screen.close();
    cancelAnimationFrame(screen._c17Ticker);
    screen._c17VitalStop();
    document.removeEventListener('keydown', screen._c17Escape);
  };
  if (screen._c17Escape) document.removeEventListener('keydown', screen._c17Escape);
  screen._c17Escape = event => { if (event.key === 'Escape') close(); };
  screen.oncancel = event => { event.preventDefault(); close(); };
  screen.querySelector('[data-countdown-exit]').onclick = close;
  screen.querySelector('[data-control-enter]').onclick = () => { close(); openC17Control(); };
  document.addEventListener('keydown', screen._c17Escape);
}

// CONTROL: fictional stationary game board; simulated scanner, no biometric collection.
function openC17Control() {
  const panel = document.createElement('dialog');
  panel.id = 'c17-control';
  panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', 'Control');
  panel.innerHTML = `<div class="c17-control-players"><img src="Control.Poth.PNG" alt="Poth3"><img src="Control.Grattel.PNG" alt="Grattel Iō"><img src="Control.Qitell.PNG" alt="Qitell Rē"></div><svg class="c17-control-earth" viewBox="0 0 400 400" aria-hidden="true"><defs><radialGradient id="c17-earth-shade"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".72"/></radialGradient><clipPath id="c17-earth-clip"><circle cx="200" cy="200" r="190"/></clipPath></defs><circle cx="200" cy="200" r="190" fill="#101b21" stroke="#555"/><g clip-path="url(#c17-earth-clip)" stroke="#a99c84" stroke-width=".45"><path fill="#59406f" d="M377.2,231.8 L377.4,231.9 L379.4,232.5 L381.1,233.1 L381.1,234.8 L382.2,235.8 L381.4,240.1 L381.3,241.7 L381.7,241.9 L381.7,242.6 L381.2,244.8 L381.1,245.6 L380.8,247.1 L380.8,248.4 L380.6,250.7 L380.8,250.9 L380.8,250.9 L379.8,253.6 L378.6,256.2 L378.0,256.9 L377.5,258.2 L376.8,259.2 L376.4,259.9 L375.3,260.7 L374.5,261.9 L374.9,258.3 L374.8,257.4 L374.7,256.9 L373.6,257.6 L373.0,257.5 L372.3,257.8 L371.8,257.8 L371.4,257.6 L371.4,257.6 L371.2,254.6 L370.6,253.7 L370.5,252.3 L370.8,250.7 L370.7,248.2 L371.3,247.5 L371.9,246.0 L372.6,243.9 L372.9,243.0 L373.0,242.1 L372.7,241.7 L372.7,240.6 L372.7,240.6 L373.1,239.8 L373.2,238.0 L372.7,236.8 L373.2,236.0 L374.7,234.6 L376.0,233.2 L377.2,231.8Z"/><path fill="#59406f" d="M274.7,183.8 L274.7,184.0 L274.8,184.7 L275.8,189.6 L271.3,190.4 L266.8,191.1 L267.6,195.3 L268.3,199.5 L265.7,200.3 L265.3,202.1 L266.5,206.7 L260.9,207.6 L255.1,208.4 L254.6,209.6 L254.6,208.2 L254.6,208.2 L257.9,207.6 L261.2,207.0 L261.4,205.7 L262.4,204.1 L262.7,199.4 L266.0,195.2 L266.6,190.9 L267.4,190.5 L267.9,187.8 L270.1,187.0 L271.1,187.2 L272.3,187.0 L273.1,186.1 L274.7,185.6 L274.3,183.9 L274.7,183.8Z"/><path fill="#8e762a" d="M75.4,72.0 L75.4,71.9 L77.8,68.2 L78.9,66.7 L80.1,64.3 L82.4,62.2 L84.0,61.3 L85.3,59.4 L87.5,57.9 L89.6,55.7 L91.0,54.8 L91.0,54.8 L92.2,54.5 L93.9,53.5 L96.0,51.2 L99.4,48.7 L101.5,47.2 L103.0,45.9 L104.4,44.9 L106.0,43.8 L105.4,43.6 L104.2,43.6 L106.3,42.1 L107.8,41.1 L109.0,40.1 L109.5,39.5 L114.8,37.4 L120.2,35.4 L125.7,33.7 L131.2,32.2 L136.7,30.8 L136.7,30.8 L135.4,31.9 L133.5,33.0 L133.0,33.6 L134.0,33.7 L134.7,34.0 L134.1,34.8 L135.3,35.2 L135.8,35.7 L134.5,36.4 L135.2,36.6 L136.6,36.2 L136.3,36.7 L133.4,38.4 L135.5,38.3 L133.2,39.2 L133.7,39.6 L134.6,39.5 L134.5,40.1 L133.3,41.3 L132.9,42.1 L132.5,42.9 L132.2,43.8 L132.6,44.2 L131.4,45.6 L129.5,45.5 L129.3,46.8 L129.9,47.4 L130.4,48.0 L131.2,48.2 L129.8,49.6 L131.7,49.4 L132.6,48.3 L133.8,48.1 L134.4,48.6 L135.0,48.8 L134.6,49.6 L133.5,50.9 L134.2,51.3 L133.8,52.9 L135.0,53.4 L135.7,54.2 L137.4,53.0 L138.4,53.2 L138.3,54.4 L135.8,56.1 L138.3,55.0 L138.7,55.4 L141.7,53.8 L142.7,52.3 L143.2,51.2 L146.2,49.4 L148.8,48.7 L149.1,49.4 L148.5,50.5 L146.3,53.0 L144.5,53.5 L145.1,54.6 L142.5,56.5 L145.4,55.6 L144.7,57.3 L142.6,58.6 L141.7,60.3 L144.3,59.3 L146.9,57.9 L149.6,55.9 L150.4,56.5 L151.2,57.4 L151.2,58.8 L150.1,59.8 L148.3,60.6 L147.7,62.0 L146.5,62.9 L143.2,63.5 L141.6,63.3 L141.5,62.2 L140.0,63.1 L137.2,64.4 L135.9,65.1 L133.3,66.0 L131.9,65.4 L130.2,65.9 L128.6,67.2 L127.3,66.8 L124.3,67.8 L120.6,69.5 L118.3,70.9 L115.4,73.4 L116.3,74.7 L114.5,77.0 L113.1,79.0 L115.0,79.5 L115.9,81.6 L116.1,83.1 L115.9,84.7 L116.8,86.1 L117.1,87.8 L119.1,88.9 L120.2,89.8 L118.3,91.9 L116.7,94.6 L115.6,98.0 L116.0,101.4 L117.7,101.0 L120.3,98.6 L122.5,94.2 L122.5,92.5 L125.6,92.2 L128.5,91.0 L130.5,89.5 L131.6,87.8 L132.3,85.3 L132.2,82.9 L135.7,80.9 L137.0,78.5 L139.7,74.7 L140.9,74.5 L142.4,75.9 L143.4,76.5 L144.9,76.3 L145.4,77.5 L145.9,79.3 L145.6,80.4 L147.8,81.3 L146.4,83.4 L144.8,86.7 L145.9,87.4 L146.0,89.2 L149.0,88.4 L152.0,85.9 L153.6,84.9 L153.5,87.5 L153.7,91.3 L154.0,94.8 L152.5,96.4 L154.0,98.4 L154.9,100.3 L157.4,101.5 L158.2,102.6 L158.1,105.1 L159.3,105.7 L159.7,106.9 L158.8,110.1 L157.1,111.0 L155.4,111.8 L151.9,112.2 L148.6,114.1 L145.2,114.0 L143.3,113.2 L141.4,112.5 L138.6,111.8 L136.7,111.5 L134.2,113.1 L131.3,113.8 L126.8,116.8 L123.4,118.8 L125.2,118.8 L130.0,115.9 L132.5,115.2 L134.9,114.5 L137.9,115.0 L138.9,116.8 L136.3,118.3 L135.6,121.6 L135.3,124.0 L137.4,126.1 L140.9,126.4 L144.2,123.5 L143.6,125.7 L144.6,127.0 L141.3,128.5 L138.7,128.9 L136.0,129.2 L133.5,130.0 L130.4,131.6 L128.9,131.0 L129.8,128.4 L134.3,126.8 L131.1,126.1 L128.7,125.9 L128.1,123.9 L129.9,119.9 L129.5,118.8 L128.0,119.0 L127.7,118.0 L125.3,119.8 L123.6,121.9 L122.3,123.0 L121.3,123.2 L120.6,123.2 L120.1,123.9 L116.7,122.7 L113.9,121.8 L112.8,122.1 L109.8,123.4 L109.5,123.6 L108.3,124.5 L106.7,123.9 L104.9,123.2 L103.9,123.3 L103.9,124.0 L103.6,125.0 L103.4,125.2 L100.3,125.7 L98.3,125.4 L95.5,126.1 L95.1,125.9 L94.7,125.2 L94.8,124.7 L95.0,124.4 L95.9,123.6 L97.6,122.3 L99.1,120.9 L100.2,118.3 L101.5,115.6 L100.7,113.5 L101.2,113.1 L101.2,112.7 L100.8,112.5 L100.7,111.9 L101.1,111.2 L100.6,111.4 L100.3,111.1 L100.6,110.9 L100.4,110.4 L100.7,109.6 L100.2,108.2 L99.7,106.7 L99.1,104.9 L98.6,103.3 L96.8,103.4 L96.4,103.1 L95.4,101.5 L94.1,101.2 L93.6,99.7 L92.7,98.5 L92.1,97.7 L92.1,97.1 L93.1,95.6 L92.7,95.3 L91.9,96.3 L90.8,95.4 L89.7,94.6 L88.0,93.2 L86.4,91.8 L85.0,90.3 L83.6,88.9 L82.5,87.6 L81.4,86.3 L80.5,85.0 L79.6,83.6 L78.8,82.3 L78.1,81.0 L77.4,79.6 L76.9,78.2 L76.6,77.3 L76.1,76.0 L75.8,74.6 L75.6,73.3 L75.4,72.0Z"/><path fill="#8e762a" d="M133.7,71.7 L135.5,71.0 L136.8,71.7 L136.4,72.1 L134.0,72.8 L133.3,72.4 L133.7,71.7Z"/><path fill="#8e762a" d="M160.4,52.4 L160.9,51.1 L161.7,50.4 L162.2,50.5 L162.8,50.9 L163.5,51.3 L163.5,52.8 L163.0,53.3 L162.3,53.0 L161.6,52.6 L160.5,52.5 L160.4,52.4Z"/><path fill="#8e762a" d="M136.8,74.3 L137.8,73.8 L138.2,74.0 L138.1,74.6 L136.6,75.6 L136.2,75.2 L136.6,74.4 L136.8,74.3Z"/><path fill="#8e762a" d="M158.0,44.5 L156.7,44.9 L156.2,44.4 L156.4,43.6 L157.9,43.1 L159.3,43.2 L158.7,43.9 L158.0,44.5Z"/><path fill="#8e762a" d="M164.9,40.8 L164.6,40.8 L164.1,40.2 L164.8,39.8 L165.2,40.0 L165.5,40.3 L165.2,40.7 L164.9,40.8Z"/><path fill="#8e762a" d="M167.4,38.5 L166.8,39.2 L165.7,39.6 L164.6,39.5 L165.0,39.0 L166.0,38.4 L167.1,37.9 L167.4,38.3 L167.4,38.5Z"/><path fill="#8e762a" d="M159.1,47.1 L158.6,46.4 L158.3,45.8 L158.1,45.1 L159.5,44.2 L160.7,43.4 L161.5,42.5 L161.3,42.1 L161.1,41.7 L161.5,41.0 L162.8,40.6 L163.1,40.9 L163.4,41.2 L162.9,41.9 L163.7,42.5 L163.2,43.2 L162.1,43.7 L162.0,44.3 L161.7,44.9 L162.3,45.3 L162.8,45.9 L164.2,45.9 L164.8,46.1 L165.5,46.3 L166.2,46.9 L166.0,47.8 L165.2,48.5 L164.2,48.8 L162.8,48.8 L162.3,48.3 L161.3,48.0 L160.3,47.7 L159.7,47.4 L159.1,47.1Z"/><path fill="#8e762a" d="M162.1,35.4 L161.9,35.9 L160.9,36.1 L159.6,35.9 L160.4,35.1 L161.6,35.1 L162.1,35.4Z"/><path fill="#8e762a" d="M164.2,34.9 L163.8,35.4 L163.0,35.3 L162.7,34.8 L163.2,34.7 L164.3,34.7 L164.2,34.9Z"/><path fill="#8e762a" d="M158.2,112.6 L156.6,114.2 L154.5,116.6 L156.1,115.8 L157.2,116.6 L156.2,117.5 L157.8,118.6 L158.9,118.1 L160.7,119.3 L159.5,121.4 L161.1,121.0 L160.9,122.7 L161.1,124.6 L159.6,127.2 L158.5,127.1 L157.3,126.4 L158.4,124.0 L157.9,123.5 L154.7,125.7 L153.5,125.4 L155.4,124.3 L153.6,123.2 L151.3,123.0 L147.4,122.2 L147.3,121.3 L149.0,120.4 L148.4,119.5 L150.6,118.0 L154.2,113.7 L156.0,112.3 L158.0,111.6 L158.8,111.8 L158.2,112.6Z"/><path fill="#8e762a" d="M139.8,66.0 L140.0,67.2 L140.4,68.4 L139.5,69.5 L140.4,69.6 L140.4,70.7 L138.8,71.0 L137.8,69.7 L138.2,68.5 L136.1,69.2 L133.5,69.6 L134.6,68.2 L133.1,67.8 L135.0,67.1 L137.0,65.6 L139.4,63.8 L139.9,64.3 L139.0,65.3 L139.8,65.2 L139.8,66.0Z"/><path fill="#8e762a" d="M160.2,53.5 L161.7,53.0 L162.0,53.8 L162.3,54.6 L162.4,55.9 L161.6,56.8 L163.6,56.9 L163.3,58.4 L164.0,59.2 L164.8,59.9 L164.9,61.0 L164.3,63.2 L161.6,63.8 L162.3,64.8 L163.0,65.9 L164.3,66.8 L164.6,69.2 L166.3,69.8 L164.9,71.4 L161.2,73.6 L160.3,72.3 L160.0,69.6 L158.3,69.5 L157.2,70.7 L157.5,72.4 L158.4,73.9 L158.5,74.7 L157.9,77.3 L156.4,78.9 L155.1,77.9 L154.2,76.5 L153.3,75.1 L153.6,77.6 L154.0,79.5 L153.7,80.4 L152.3,79.4 L150.8,78.5 L149.9,77.4 L149.1,76.3 L148.5,74.7 L149.4,74.1 L148.6,72.4 L147.9,70.7 L147.4,71.4 L145.7,71.0 L144.0,70.6 L143.8,69.5 L146.0,68.1 L147.9,68.8 L149.2,69.1 L150.4,69.3 L150.7,68.4 L152.0,67.4 L155.2,65.7 L155.7,64.7 L156.0,63.8 L155.5,62.3 L154.9,61.6 L154.3,60.9 L155.4,60.6 L155.8,59.0 L155.2,58.6 L155.3,57.6 L154.2,58.0 L152.4,57.7 L151.3,56.8 L150.2,55.9 L149.8,55.3 L149.4,54.6 L148.7,53.7 L149.0,52.8 L150.8,52.4 L150.0,51.8 L152.4,50.0 L155.1,48.8 L156.8,48.4 L157.8,48.6 L158.9,48.8 L156.9,49.7 L155.8,51.0 L158.4,49.9 L159.6,49.9 L160.9,49.9 L159.7,52.3 L158.1,53.4 L160.2,53.5Z"/><path fill="#8e762a" d="M155.2,45.5 L155.7,45.9 L156.1,46.2 L156.5,47.2 L153.3,48.2 L152.2,48.1 L149.6,48.9 L149.1,48.4 L151.2,46.8 L152.6,46.0 L154.0,45.6 L155.2,45.5Z"/><path fill="#8e762a" d="M154.4,33.6 L154.4,33.6 L156.9,33.5 L158.0,33.6 L159.1,33.7 L159.2,34.1 L159.8,34.4 L157.4,35.0 L156.2,35.1 L155.9,34.8 L154.4,34.6 L153.8,34.2 L154.4,33.6Z"/><path fill="#8e762a" d="M89.4,54.3 L89.4,54.9 L86.5,56.6 L84.2,58.7 L84.3,58.3 L85.6,57.0 L86.9,56.0 L87.9,55.0 L89.1,54.2 L89.9,53.7 L89.4,54.3Z"/><path fill="#8e762a" d="M166.8,35.8 L166.8,36.4 L166.5,36.9 L166.3,37.5 L165.1,38.2 L164.0,38.8 L163.9,38.3 L164.4,37.4 L164.2,37.1 L164.0,36.8 L165.1,36.7 L165.6,36.2 L166.8,35.8Z"/><path fill="#8e762a" d="M74.2,72.4 L73.8,72.2 L74.9,69.8 L75.8,68.8 L76.7,67.3 L77.5,66.6 L78.0,65.3 L79.5,64.0 L80.0,63.6 L79.4,65.0 L78.9,65.8 L78.6,66.8 L77.7,67.8 L76.5,69.2 L75.5,70.9 L74.2,72.4Z"/><path fill="#8e762a" d="M149.2,35.4 L148.6,36.1 L148.6,36.6 L148.7,37.2 L147.9,37.8 L146.7,38.7 L145.7,38.4 L144.5,38.3 L143.2,38.2 L140.9,38.4 L139.5,38.8 L138.7,38.5 L137.9,38.2 L139.2,37.5 L140.0,36.7 L140.9,35.9 L142.2,35.7 L144.5,35.4 L146.6,35.2 L148.6,34.3 L148.8,34.8 L149.2,35.4Z"/><path fill="#8e762a" d="M155.6,38.8 L156.3,38.9 L156.5,39.3 L155.0,40.0 L153.4,40.3 L152.7,39.8 L152.1,39.3 L151.2,39.1 L150.2,38.9 L149.9,38.4 L150.9,38.0 L151.7,38.1 L152.6,38.2 L152.2,37.8 L151.9,37.3 L151.5,36.8 L151.9,36.1 L155.2,35.7 L156.2,35.7 L155.9,36.3 L155.6,36.9 L154.0,38.2 L154.2,38.8 L156.8,37.3 L158.2,37.2 L158.0,37.7 L156.6,38.3 L155.6,38.8Z"/><path fill="#8e762a" d="M147.5,42.7 L146.7,43.6 L144.0,45.2 L142.1,46.4 L141.3,47.8 L140.7,49.3 L139.4,50.0 L138.4,49.4 L137.6,50.2 L136.4,50.7 L136.1,49.6 L136.2,48.4 L135.5,47.9 L133.9,47.5 L133.3,47.0 L132.7,46.5 L131.9,45.7 L133.2,44.8 L133.8,43.8 L133.2,43.5 L135.5,41.9 L135.9,42.1 L136.7,42.6 L136.9,43.3 L137.7,43.7 L138.0,42.5 L137.6,42.1 L137.3,41.6 L137.2,40.9 L138.3,40.3 L139.0,40.6 L139.8,40.9 L139.6,40.2 L140.2,39.1 L142.6,38.7 L144.0,38.6 L145.1,38.8 L146.2,39.0 L145.8,39.6 L144.3,39.9 L144.9,40.2 L145.6,40.5 L144.4,41.7 L146.2,41.5 L145.5,42.3 L142.7,43.9 L144.1,43.5 L147.0,41.9 L147.7,42.1 L147.5,42.7Z"/><path fill="#8e762a" d="M148.6,45.5 L150.1,44.2 L151.9,43.9 L151.8,44.6 L152.9,45.1 L152.2,45.6 L150.5,46.0 L149.9,47.2 L147.4,48.5 L145.5,48.5 L145.3,48.0 L146.0,47.1 L146.6,46.0 L147.2,45.0 L148.2,44.6 L148.4,45.0 L148.6,45.5Z"/><path fill="#8e762a" d="M149.1,42.0 L149.6,42.4 L149.2,43.0 L147.0,43.5 L148.6,42.0 L149.1,42.0Z"/><path fill="#8e762a" d="M160.9,40.6 L159.9,41.5 L158.4,42.2 L156.1,43.1 L155.2,42.7 L155.3,42.1 L157.0,41.3 L156.2,40.9 L158.5,39.9 L158.8,40.3 L160.2,40.3 L160.5,40.8 L160.9,40.6Z"/><path fill="#8e762a" d="M172.9,36.5 L173.9,36.2 L174.4,36.4 L174.9,36.0 L175.3,36.2 L175.7,36.4 L174.6,37.3 L174.5,37.9 L174.5,38.4 L173.1,39.5 L172.8,40.2 L171.5,40.3 L168.8,41.0 L167.9,40.6 L167.7,40.3 L167.5,40.0 L168.2,39.2 L169.3,38.7 L170.3,38.6 L169.7,38.2 L170.3,37.5 L171.4,36.8 L172.9,36.5Z"/><path fill="#8e762a" d="M177.6,35.8 L178.5,35.8 L178.9,35.9 L179.9,36.0 L181.3,35.7 L181.5,36.0 L181.1,36.5 L182.6,35.9 L183.4,35.8 L184.1,35.9 L184.6,36.1 L185.1,36.2 L185.0,36.4 L185.7,36.4 L186.3,36.5 L186.5,36.6 L186.8,36.8 L187.1,36.9 L187.4,37.1 L187.8,37.3 L188.2,37.4 L188.4,37.6 L188.7,37.8 L189.0,38.4 L188.6,38.8 L187.8,39.1 L186.9,39.3 L186.3,39.4 L185.6,39.4 L184.8,39.7 L185.3,39.8 L185.8,39.9 L184.7,40.3 L183.7,40.6 L182.5,40.9 L180.1,42.0 L179.5,42.0 L178.8,42.0 L178.1,42.2 L177.3,42.0 L176.5,41.9 L176.9,42.3 L176.2,42.5 L175.5,43.4 L174.3,43.8 L172.9,44.0 L171.8,44.5 L170.4,44.7 L169.9,45.1 L170.9,45.4 L170.4,45.8 L169.0,46.0 L167.6,46.2 L167.2,45.7 L166.8,45.1 L165.9,44.9 L165.0,44.6 L164.6,44.1 L163.8,43.5 L165.0,42.7 L166.4,42.9 L168.1,41.7 L168.5,41.7 L168.5,42.4 L168.6,43.0 L169.6,41.7 L169.4,41.1 L170.8,40.7 L172.1,40.7 L173.1,40.3 L173.5,39.5 L174.7,38.7 L175.1,39.0 L175.5,39.2 L175.6,39.5 L177.0,39.3 L176.8,39.0 L176.5,38.7 L175.8,38.5 L175.1,38.2 L175.5,37.4 L176.3,36.8 L176.8,36.2 L177.6,35.8Z"/><path fill="#8e762a" d="M152.9,64.5 L151.7,64.9 L150.5,64.6 L151.3,63.5 L152.9,62.4 L154.0,62.5 L154.2,63.3 L153.3,64.2 L152.9,64.5Z"/><path fill="#8e762a" d="M141.6,52.2 L140.9,53.2 L139.6,53.5 L139.7,52.4 L139.0,52.2 L139.5,50.8 L140.8,50.7 L142.4,50.3 L142.2,51.2 L142.0,51.8 L141.6,52.2Z"/><path fill="#8e762a" d="M139.7,113.4 L140.4,113.3 L142.6,114.6 L144.1,116.2 L143.9,116.8 L142.9,116.6 L140.8,115.1 L139.7,113.4Z"/><path fill="#8e762a" d="M137.2,121.8 L137.3,123.4 L138.6,124.2 L140.5,124.5 L139.1,125.5 L138.3,125.5 L136.2,123.7 L136.1,122.6 L137.2,121.8Z"/><path fill="#8e762a" d="M75.4,72.0 L75.6,73.3 L75.8,74.6 L76.1,76.0 L76.6,77.3 L76.9,78.2 L77.4,79.6 L78.1,81.0 L78.8,82.3 L79.6,83.6 L80.5,85.0 L81.4,86.3 L82.5,87.6 L83.6,88.9 L85.0,90.3 L86.4,91.8 L88.0,93.2 L89.7,94.6 L90.8,95.4 L91.9,96.3 L92.7,95.3 L93.1,95.6 L92.1,97.1 L92.1,97.7 L92.7,98.5 L93.6,99.7 L94.1,101.2 L95.4,101.5 L96.4,103.1 L96.8,103.4 L98.6,103.3 L99.1,104.9 L99.7,106.7 L100.2,108.2 L100.7,109.6 L100.4,110.4 L100.6,110.9 L100.3,111.1 L100.6,111.4 L101.1,111.2 L100.7,111.9 L100.8,112.5 L101.2,112.7 L101.2,113.1 L100.7,113.5 L101.5,115.6 L100.2,118.3 L99.1,120.9 L97.6,122.3 L95.9,123.6 L95.0,124.4 L94.8,124.7 L94.7,125.2 L95.1,125.9 L95.5,126.1 L98.3,125.4 L100.3,125.7 L103.4,125.2 L103.6,125.0 L103.9,124.0 L103.9,123.3 L104.9,123.2 L106.7,123.9 L108.3,124.5 L109.5,123.6 L109.8,123.4 L112.8,122.1 L113.9,121.8 L116.7,122.7 L120.1,123.9 L120.6,123.2 L121.3,123.2 L122.3,123.0 L123.6,121.9 L125.3,119.8 L127.7,118.0 L128.0,119.0 L129.5,118.8 L129.9,119.9 L128.1,123.9 L128.7,125.9 L128.6,127.0 L125.9,127.8 L123.4,128.3 L121.0,128.6 L119.1,130.0 L118.5,130.6 L117.8,132.2 L117.8,133.9 L118.6,134.3 L118.8,133.1 L119.1,134.0 L118.6,134.8 L117.1,134.8 L116.1,134.5 L114.4,134.6 L113.5,134.4 L112.3,134.2 L110.2,134.5 L113.4,134.9 L113.7,135.7 L110.5,135.7 L109.3,135.2 L109.5,134.9 L108.5,135.5 L109.1,135.9 L107.7,137.9 L105.2,139.7 L105.4,138.9 L105.0,138.5 L104.7,137.6 L104.4,139.3 L104.7,140.0 L104.2,141.2 L103.0,142.1 L100.9,144.2 L100.7,144.0 L102.2,142.1 L101.7,140.6 L102.7,138.0 L101.7,139.2 L101.2,141.2 L100.2,140.3 L101.1,141.8 L99.9,144.7 L100.4,145.1 L100.1,146.2 L99.1,149.4 L96.9,151.2 L94.4,151.3 L92.4,152.6 L91.3,152.4 L89.8,153.1 L89.1,154.0 L86.1,155.1 L84.4,156.1 L82.7,157.5 L81.5,159.5 L81.1,161.8 L80.7,164.8 L80.8,167.4 L80.3,168.7 L80.0,172.7 L79.3,174.8 L78.8,176.0 L77.6,177.7 L76.9,177.8 L76.0,177.0 L76.1,175.5 L75.6,174.4 L75.4,171.2 L75.3,168.4 L75.5,167.1 L76.7,165.2 L76.8,163.3 L76.3,160.0 L75.7,159.2 L73.3,159.6 L73.0,159.3 L72.7,157.4 L71.9,156.1 L69.8,155.4 L68.4,154.2 L67.0,153.6 L66.1,153.7 L66.0,154.7 L65.5,155.9 L65.6,156.7 L65.1,156.9 L64.6,156.1 L63.8,156.3 L62.6,155.5 L62.1,153.1 L60.6,152.6 L59.8,151.2 L58.8,150.7 L57.2,150.5 L54.9,151.8 L52.9,152.0 L51.5,152.8 L50.5,153.9 L49.6,155.9 L49.0,157.4 L48.9,158.6 L48.3,158.3 L47.6,156.8 L47.0,155.0 L47.2,153.3 L47.9,151.0 L48.0,148.7 L48.4,146.6 L48.8,144.0 L48.6,142.1 L47.6,141.2 L45.8,142.8 L45.3,141.0 L45.3,139.5 L45.9,137.7 L46.4,135.8 L46.5,133.9 L46.5,132.4 L46.8,131.0 L45.3,129.1 L44.6,130.2 L44.0,129.3 L42.5,127.0 L42.4,124.7 L42.3,122.4 L42.3,119.4 L42.7,119.0 L41.9,117.8 L41.3,116.7 L42.2,115.1 L43.0,112.9 L43.0,112.0 L43.5,111.1 L43.5,110.4 L43.9,109.3 L43.8,107.9 L44.1,107.2 L45.1,105.7 L46.9,102.1 L49.5,97.8 L50.0,97.3 L50.6,96.0 L52.3,93.1 L54.0,91.1 L55.1,89.2 L56.9,87.6 L58.8,85.6 L60.5,83.6 L62.7,81.9 L64.8,80.0 L66.9,78.2 L70.1,75.2 L72.2,73.2 L73.3,72.0 L73.8,71.7 L73.0,73.7 L70.8,76.2 L71.4,75.9 L73.4,74.0 L75.4,72.0Z"/><path fill="#8e762a" d="M129.6,24.0 L128.6,24.5 L127.7,24.8 L128.0,24.6 L129.1,24.1 L130.4,23.6 L129.6,24.0Z"/><path fill="#8e762a" d="M111.2,33.9 L110.5,34.4 L109.4,35.0 L108.9,34.9 L108.9,34.7 L109.9,34.0 L111.2,33.5 L111.3,33.7 L111.2,33.9Z"/><path fill="#8e762a" d="M136.7,30.8 L136.7,30.8 L131.2,32.2 L125.7,33.7 L120.2,35.4 L114.8,37.4 L109.5,39.5 L109.0,40.1 L107.8,41.1 L106.3,42.1 L104.2,43.6 L105.4,43.6 L106.0,43.8 L104.4,44.9 L103.0,45.9 L101.5,47.2 L99.4,48.7 L96.0,51.2 L93.9,53.5 L92.2,54.5 L91.0,54.8 L91.0,54.8 L91.0,54.8 L92.1,53.8 L93.2,52.6 L95.6,51.0 L98.2,48.8 L100.9,47.1 L101.4,46.3 L102.0,45.1 L103.2,43.9 L105.0,42.5 L106.9,41.1 L107.8,40.2 L109.7,38.7 L110.2,37.8 L112.5,36.0 L114.4,34.9 L114.5,34.4 L112.5,35.2 L112.7,34.9 L112.9,34.4 L112.7,34.1 L113.0,33.6 L114.6,33.0 L116.8,32.3 L116.8,32.7 L117.7,32.3 L117.1,32.0 L116.0,32.2 L115.3,32.0 L113.5,32.9 L112.5,33.0 L112.4,32.8 L112.6,32.4 L111.8,32.7 L112.1,32.2 L111.3,32.5 L111.6,32.2 L112.5,31.7 L112.9,31.3 L113.3,31.0 L113.5,30.9 L115.0,30.1 L115.6,29.8 L115.2,30.0 L114.7,30.3 L114.7,30.4 L113.6,31.1 L114.0,31.0 L113.9,31.3 L114.2,31.3 L114.3,31.4 L115.9,30.8 L116.9,30.5 L117.2,30.1 L117.9,29.7 L117.6,29.7 L119.4,28.9 L118.8,29.1 L120.4,28.4 L120.4,28.2 L121.1,27.8 L122.5,27.3 L123.2,27.1 L124.6,26.4 L125.5,25.9 L127.5,25.1 L128.7,24.5 L130.0,24.1 L131.7,23.5 L132.6,23.3 L133.0,23.4 L133.8,23.3 L133.2,23.6 L132.2,24.1 L132.6,24.2 L131.8,24.6 L131.9,24.8 L133.1,24.4 L134.0,24.1 L134.3,24.2 L134.8,23.9 L135.2,23.5 L134.9,23.5 L136.2,23.0 L137.2,22.4 L139.1,21.6 L140.4,21.3 L142.9,20.5 L142.5,20.9 L142.1,21.3 L141.7,21.7 L141.0,22.1 L139.9,22.2 L139.1,22.7 L138.3,23.1 L140.5,22.5 L142.4,21.8 L144.1,21.4 L145.9,20.8 L147.7,20.2 L148.5,20.3 L147.2,21.0 L147.4,21.4 L148.4,21.3 L148.9,21.6 L148.5,22.0 L148.5,22.6 L147.7,22.9 L148.3,23.4 L146.9,24.0 L145.2,24.5 L145.5,24.6 L144.5,25.3 L143.9,25.4 L142.7,26.1 L142.5,26.5 L141.5,27.0 L140.6,27.5 L139.6,28.4 L138.9,28.8 L138.9,29.3 L137.4,30.2 L136.7,30.8 L136.7,30.8Z"/><path fill="#8e762a" d="M142.5,19.7 L141.4,20.0 L141.0,20.3 L139.6,20.7 L138.3,21.2 L138.1,21.3 L138.5,21.0 L139.7,20.6 L140.5,20.3 L141.3,20.0 L141.8,19.8 L142.5,19.7Z"/><path fill="#71323b" d="M304.8,41.5 L307.1,43.1 L308.3,43.9 L310.1,45.1 L310.3,45.3 L310.4,45.4 L310.6,45.5 L310.8,45.6 L310.9,45.8 L311.1,45.9 L311.3,46.0 L311.5,46.1 L311.6,46.2 L311.8,46.4 L312.0,46.5 L312.1,46.6 L313.5,47.7 L318.1,51.2 L319.1,52.0 L322.0,54.4 L324.7,56.6 L325.9,57.7 L326.8,58.5 L326.8,58.5 L326.8,58.5 L326.9,58.6 L326.9,58.6 L326.9,58.6 L326.9,58.6 L326.9,58.6 L327.0,58.6 L327.0,58.7 L327.0,58.7 L327.0,58.7 L327.0,58.7 L327.3,59.0 L327.1,58.8 L328.3,60.0 L329.8,61.5 L330.3,62.1 L330.6,62.7 L331.5,63.6 L332.8,64.9 L333.3,65.8 L334.1,66.8 L335.2,67.8 L336.0,68.8 L338.3,71.5 L340.1,73.4 L340.3,73.8 L339.4,73.1 L340.0,74.4 L338.4,72.9 L338.6,73.4 L336.4,71.3 L335.3,71.0 L336.1,72.9 L336.8,74.3 L335.0,73.5 L334.3,73.5 L332.9,73.6 L332.7,73.6 L333.6,75.4 L334.3,77.3 L338.6,81.3 L342.7,85.3 L342.8,86.0 L341.1,84.9 L340.5,85.0 L340.8,86.7 L341.5,87.9 L341.0,87.4 L340.1,86.2 L339.3,85.6 L338.4,86.0 L336.3,84.5 L335.6,84.4 L334.8,83.7 L335.2,83.0 L333.5,81.3 L333.2,80.2 L333.7,79.6 L331.4,77.4 L329.9,76.2 L329.9,77.3 L329.2,77.6 L330.0,79.6 L330.3,81.0 L329.8,81.1 L328.6,79.9 L326.8,79.1 L326.7,79.8 L324.8,79.2 L323.1,77.0 L322.5,76.8 L319.9,73.8 L321.7,74.1 L319.9,72.5 L318.7,70.5 L317.5,68.6 L317.6,67.1 L318.6,66.8 L319.5,66.5 L320.5,66.3 L319.4,64.5 L319.2,63.1 L320.3,62.9 L319.5,62.1 L319.4,61.0 L318.1,59.9 L316.6,60.1 L315.2,58.4 L314.5,58.1 L313.6,56.9 L312.0,56.3 L311.0,55.4 L310.0,53.6 L309.0,51.8 L308.2,51.0 L307.2,49.8 L306.2,48.5 L304.7,47.2 L304.4,46.1 L306.9,47.3 L305.7,46.2 L305.8,45.7 L307.2,46.5 L306.5,45.7 L304.5,44.0 L302.4,42.4 L303.4,43.1 L304.4,43.2 L306.6,44.1 L308.7,45.0 L307.0,43.8 L307.0,43.5 L305.0,42.1 L304.9,41.9 L305.7,42.3 L305.4,42.0 L305.9,42.3 L304.1,41.1 L304.8,41.5Z"/><path fill="#71323b" d="M342.7,85.3 L338.6,81.3 L334.3,77.3 L333.6,75.4 L332.7,73.6 L332.9,73.6 L334.3,73.5 L335.0,73.5 L336.8,74.3 L336.1,72.9 L335.3,71.0 L336.4,71.3 L338.6,73.4 L338.4,72.9 L340.0,74.4 L339.4,73.1 L340.3,73.8 L340.1,73.4 L338.3,71.5 L336.0,68.8 L335.2,67.8 L335.2,67.7 L337.1,69.9 L337.4,69.9 L336.4,68.7 L336.6,68.5 L339.1,71.3 L339.4,71.8 L339.7,72.3 L339.3,71.9 L338.2,70.7 L339.5,72.6 L341.0,74.2 L342.5,75.9 L342.9,76.7 L343.9,77.9 L344.0,77.6 L345.3,79.0 L347.7,81.8 L347.7,82.2 L348.0,82.8 L346.7,81.4 L346.5,81.9 L346.0,81.9 L345.3,81.6 L344.2,81.3 L342.2,79.6 L341.9,79.5 L342.3,80.8 L341.9,80.7 L340.2,79.1 L339.2,79.4 L340.7,81.5 L341.5,83.1 L342.6,84.1 L342.7,85.3Z"/><path fill="#59406f" d="M136.1,377.4 L137.5,378.0 L139.4,378.9 L142.4,379.9 L145.0,380.7 L145.0,380.9 L143.5,380.5 L142.2,380.1 L141.2,379.8 L139.4,379.3 L137.8,378.4 L136.1,377.4Z"/><path fill="#59406f" d="M136.8,350.7 L136.7,352.1 L136.7,354.0 L137.4,355.8 L137.0,356.1 L137.3,357.2 L137.5,358.1 L141.3,360.2 L141.5,361.3 L143.4,362.2 L143.6,363.0 L142.2,364.7 L139.2,364.8 L136.9,364.5 L134.7,364.2 L132.0,363.5 L133.1,364.6 L133.3,365.6 L134.3,366.4 L133.3,366.6 L131.2,366.3 L128.7,365.3 L128.1,365.5 L129.5,367.0 L131.3,367.8 L132.1,367.6 L133.3,368.5 L131.7,368.4 L130.7,368.9 L131.6,370.1 L131.7,370.7 L129.8,370.2 L128.9,370.5 L129.3,371.2 L132.2,372.6 L134.3,373.3 L134.7,374.2 L133.2,374.2 L133.6,375.2 L132.6,375.1 L132.5,375.4 L134.6,376.6 L136.5,377.4 L135.7,377.2 L134.0,376.6 L131.8,375.9 L129.8,375.2 L128.2,374.4 L127.0,373.7 L126.0,373.4 L124.9,372.8 L123.0,371.6 L123.7,371.5 L123.3,371.0 L122.3,370.3 L122.0,369.6 L120.8,368.1 L119.7,367.3 L120.3,367.3 L119.6,366.7 L118.4,366.2 L118.5,365.8 L117.1,365.0 L115.1,363.2 L115.6,363.1 L113.7,361.2 L112.8,359.7 L112.2,358.5 L113.1,358.2 L111.2,356.4 L110.1,354.8 L111.0,354.2 L110.1,352.7 L110.3,351.3 L109.3,349.6 L108.5,349.1 L105.7,345.4 L106.1,343.8 L105.0,341.8 L105.0,340.1 L105.8,338.6 L107.0,337.8 L105.9,336.7 L106.2,336.2 L104.8,332.4 L107.2,332.1 L107.3,329.9 L106.9,329.3 L108.4,327.7 L112.1,329.2 L114.1,331.2 L114.6,329.6 L117.7,330.4 L118.3,331.0 L124.3,335.8 L126.6,336.6 L130.4,338.9 L133.4,340.2 L134.1,341.3 L132.2,344.0 L135.1,345.0 L138.3,345.9 L140.4,345.9 L142.5,344.7 L142.5,342.9 L143.8,342.7 L145.5,344.1 L145.8,345.8 L143.8,346.6 L142.1,347.2 L139.6,348.6 L136.8,350.7Z"/><path fill="#59406f" d="M136.1,377.4 L137.8,378.4 L139.4,379.3 L141.2,379.8 L142.2,380.1 L142.2,380.2 L141.3,380.1 L140.5,379.8 L139.5,379.5 L137.9,379.0 L136.0,378.4 L133.2,377.3 L130.7,376.3 L126.7,374.6 L128.4,375.2 L131.7,376.5 L134.3,377.5 L134.4,377.4 L133.9,376.9 L134.8,377.0 L136.1,377.4Z"/><path fill="#59406f" d="M97.2,315.0 L98.8,317.1 L99.6,319.0 L101.2,320.4 L101.0,322.5 L103.1,325.6 L105.1,329.1 L106.9,329.3 L107.3,329.9 L107.2,332.1 L104.8,332.4 L106.2,336.2 L105.9,336.7 L107.0,337.8 L105.8,338.6 L105.0,340.1 L105.0,341.8 L106.1,343.8 L105.7,345.4 L108.5,349.1 L109.3,349.6 L110.3,351.3 L110.1,352.7 L111.0,354.2 L110.1,354.8 L111.2,356.4 L113.1,358.2 L112.2,358.5 L112.8,359.7 L113.7,361.2 L115.6,363.1 L115.1,363.2 L117.1,365.0 L118.5,365.8 L118.4,366.2 L119.6,366.7 L120.3,367.3 L119.7,367.3 L120.8,368.1 L122.0,369.6 L122.3,370.3 L123.3,371.0 L123.7,371.5 L123.0,371.6 L124.9,372.8 L126.0,373.4 L127.0,373.7 L128.2,374.4 L129.8,375.2 L131.8,375.9 L134.0,376.6 L135.7,377.2 L134.2,376.7 L133.8,376.7 L132.9,376.6 L134.1,377.3 L133.5,377.2 L131.2,376.3 L128.2,375.1 L128.2,375.1 L125.3,373.9 L123.8,373.0 L123.3,372.6 L121.3,371.6 L118.3,369.6 L117.5,368.7 L118.1,368.3 L115.0,367.0 L115.3,366.5 L113.5,364.4 L116.1,365.6 L115.1,364.3 L114.1,363.0 L112.5,362.2 L113.6,363.8 L112.3,363.2 L110.8,361.3 L109.0,358.6 L109.0,357.8 L107.1,356.0 L105.6,354.0 L106.4,354.3 L105.7,351.8 L105.4,349.4 L104.7,346.8 L102.7,343.7 L102.5,342.3 L101.0,339.7 L101.3,337.5 L100.0,333.4 L99.6,331.2 L99.2,329.0 L98.7,326.5 L98.3,324.0 L97.0,320.0 L95.6,316.4 L96.8,316.1 L97.2,315.0Z"/><path fill="#59406f" d="M370.7,248.2 L370.8,250.7 L370.5,252.3 L370.6,253.7 L371.2,254.6 L371.4,257.6 L371.4,257.6 L370.9,257.8 L368.9,260.0 L368.5,260.7 L367.8,262.9 L367.9,263.8 L367.0,267.4 L366.3,270.4 L366.5,270.6 L367.3,270.8 L367.8,270.0 L367.2,272.9 L366.1,273.8 L365.9,272.8 L365.7,272.0 L364.6,272.6 L364.6,271.4 L363.5,273.0 L362.3,273.6 L362.0,272.7 L361.0,273.2 L360.2,273.8 L360.3,273.0 L359.8,273.4 L359.0,273.7 L357.9,274.9 L357.1,275.3 L356.6,275.8 L357.3,272.4 L356.9,271.8 L357.1,270.1 L357.6,268.2 L357.4,267.3 L357.6,265.5 L355.3,267.0 L355.6,265.8 L354.7,266.4 L354.5,267.0 L353.3,267.8 L352.6,269.8 L352.3,270.7 L351.2,270.9 L350.5,271.6 L349.2,272.6 L348.6,271.5 L348.3,270.8 L347.9,269.4 L347.6,267.5 L344.5,269.1 L341.3,270.7 L340.5,271.4 L339.8,271.6 L338.9,272.4 L338.7,271.7 L339.3,271.1 L339.4,269.8 L339.8,268.9 L340.7,267.9 L341.3,267.9 L342.1,266.4 L343.3,265.9 L343.3,266.7 L344.1,266.8 L345.5,264.3 L346.8,262.3 L347.4,261.0 L347.4,258.7 L348.4,255.3 L349.4,253.3 L350.8,251.1 L351.0,250.0 L351.1,248.9 L351.4,247.6 L351.3,246.0 L351.5,243.2 L351.8,241.1 L352.3,239.1 L352.4,237.2 L352.4,235.0 L353.1,233.0 L354.0,231.4 L355.7,231.5 L356.9,231.9 L358.3,231.3 L359.7,231.0 L360.1,228.9 L360.3,228.5 L361.1,228.2 L362.9,225.4 L363.6,225.5 L364.1,225.1 L364.3,224.1 L364.9,223.4 L366.1,222.8 L367.2,222.1 L367.6,221.4 L368.8,223.1 L369.5,222.9 L369.8,222.1 L370.5,221.7 L371.2,220.4 L371.7,221.4 L373.0,222.3 L373.0,222.3 L373.1,225.9 L373.7,225.8 L373.3,227.3 L372.8,228.6 L372.3,230.6 L372.0,232.3 L371.9,234.8 L371.6,236.2 L371.6,238.5 L371.1,239.7 L371.0,241.5 L370.8,241.9 L370.6,243.7 L370.9,244.7 L370.7,248.2Z"/><path fill="#59406f" d="M384.7,223.7 L384.3,222.0 L384.3,216.5 L384.1,211.1 L384.6,206.4 L384.7,205.1 L385.2,204.2 L385.6,200.8 L386.4,198.9 L386.6,192.5 L386.7,186.0 L386.5,182.5 L386.4,180.1 L386.1,178.5 L385.5,175.5 L385.2,174.3 L385.2,174.2 L385.2,174.2 L385.3,173.7 L385.3,172.7 L385.4,171.6 L385.3,170.0 L385.4,169.5 L385.6,170.2 L386.0,172.1 L386.3,173.6 L386.5,175.0 L387.0,178.6 L387.4,182.6 L387.8,187.3 L388.0,192.9 L388.0,197.4 L387.7,203.2 L387.3,207.0 L386.5,212.1 L385.9,215.6 L385.1,220.8 L384.9,222.7 L384.7,223.7Z"/><path fill="#59406f" d="M382.2,235.8 L381.1,234.8 L381.1,233.1 L379.4,232.5 L377.4,231.9 L377.2,231.8 L377.3,228.6 L377.6,227.0 L378.1,224.4 L378.5,221.7 L377.8,218.8 L377.6,217.4 L376.9,215.9 L377.5,213.3 L378.1,210.4 L378.7,210.2 L378.8,212.0 L379.3,212.5 L380.0,211.6 L381.5,212.5 L381.8,212.1 L382.0,211.7 L382.2,211.7 L382.8,211.1 L383.0,209.4 L383.7,206.9 L384.1,207.4 L384.6,206.4 L384.1,211.1 L384.3,216.5 L384.3,222.0 L384.7,223.7 L384.1,225.8 L383.9,227.4 L383.6,228.1 L383.3,230.4 L383.0,232.1 L382.7,234.3 L382.2,235.8Z"/><path fill="#59406f" d="M362.1,215.6 L360.7,215.2 L360.0,214.7 L359.7,213.8 L359.8,212.3 L359.6,211.1 L358.3,209.8 L357.9,208.6 L357.7,207.9 L356.9,207.4 L356.6,205.6 L356.0,204.6 L355.4,205.2 L355.4,204.0 L355.5,202.4 L355.1,201.2 L355.4,199.9 L354.9,199.4 L354.9,197.2 L355.2,194.4 L356.7,193.6 L355.0,187.5 L353.2,181.4 L352.8,180.1 L354.6,178.8 L352.6,172.7 L354.6,171.2 L356.5,169.7 L358.4,168.1 L360.9,165.8 L363.2,163.5 L365.4,161.1 L367.4,158.7 L368.9,161.2 L368.9,162.0 L370.1,164.8 L371.7,167.9 L372.3,168.2 L373.2,168.6 L373.3,170.9 L372.7,172.4 L372.7,173.7 L373.2,175.8 L374.0,180.8 L374.4,181.9 L374.9,184.7 L375.2,188.2 L374.9,190.5 L374.9,193.3 L375.0,194.7 L374.6,196.2 L374.9,199.8 L375.3,202.5 L374.9,200.1 L374.7,200.2 L374.5,198.7 L374.2,197.8 L373.3,197.3 L372.8,195.2 L372.4,192.8 L371.8,193.2 L371.9,194.0 L371.2,194.9 L371.7,195.5 L372.1,197.2 L371.8,199.6 L371.5,202.4 L370.9,203.4 L369.4,202.6 L369.0,203.7 L369.0,204.8 L368.4,206.0 L368.4,206.6 L367.0,207.9 L366.7,207.4 L365.6,208.2 L365.1,209.2 L364.6,209.2 L363.5,208.1 L363.1,207.4 L362.0,208.7 L361.8,210.5 L361.8,213.5 L361.3,214.5 L360.8,215.2 L362.1,215.6Z"/><path fill="#59406f" d="M353.2,181.4 L355.0,187.5 L356.7,193.6 L355.2,194.4 L354.9,197.2 L354.9,199.4 L355.4,199.9 L355.1,201.2 L355.5,202.4 L355.4,204.0 L355.4,205.2 L356.0,204.6 L356.6,205.6 L356.9,207.4 L357.7,207.9 L357.9,208.6 L356.8,209.9 L356.2,211.7 L355.4,215.9 L353.8,218.4 L352.0,219.3 L351.5,219.9 L351.8,220.9 L350.9,222.6 L350.2,224.3 L347.8,226.8 L347.3,226.4 L346.9,226.5 L346.6,227.5 L344.9,228.6 L345.2,227.6 L344.2,225.8 L343.8,224.7 L342.8,224.6 L341.3,223.4 L341.6,221.7 L342.6,221.6 L343.2,221.0 L344.3,220.5 L342.8,218.2 L342.5,216.1 L342.0,214.1 L340.8,212.5 L340.8,210.9 L339.4,211.5 L339.0,209.5 L337.9,208.8 L338.0,204.2 L340.0,199.9 L339.1,195.8 L338.7,192.4 L338.2,189.0 L338.2,187.5 L337.1,186.8 L336.8,185.9 L335.8,185.4 L333.8,180.8 L335.2,178.1 L340.0,179.0 L344.5,179.9 L349.0,180.7 L353.2,181.4Z"/><path fill="#8e762a" d="M93.1,202.5 L92.9,204.3 L92.5,205.5 L91.8,205.8 L92.2,207.0 L92.0,207.9 L90.5,206.8 L89.2,206.6 L87.8,205.9 L86.5,206.1 L85.4,204.7 L85.8,203.7 L88.0,204.9 L89.8,205.8 L90.8,205.4 L90.0,203.6 L90.3,202.4 L88.8,201.4 L89.6,200.7 L91.0,201.3 L93.1,202.5Z"/><path fill="#8e762a" d="M92.0,207.9 L92.2,207.0 L91.8,205.8 L92.5,205.5 L92.9,204.3 L93.1,202.5 L93.5,202.1 L95.5,202.7 L96.8,204.0 L97.5,204.1 L97.7,205.4 L99.2,205.7 L98.9,206.6 L100.0,207.1 L101.1,208.6 L99.9,209.7 L98.8,208.6 L97.6,208.4 L96.7,208.0 L96.2,208.5 L95.1,208.4 L94.9,207.5 L94.0,207.7 L92.5,209.5 L92.0,208.8 L92.0,207.9Z"/><path fill="#71323b" d="M165.8,15.5 L165.4,15.8 L164.2,15.8 L165.1,15.5 L165.8,15.5Z"/><path fill="#71323b" d="M330.3,81.0 L331.6,82.7 L331.8,84.0 L333.8,87.3 L336.3,88.6 L337.8,90.3 L340.7,91.9 L340.7,91.9 L341.4,93.5 L341.9,94.2 L341.7,94.5 L340.1,93.8 L339.9,94.0 L339.2,94.1 L338.1,93.5 L337.3,93.9 L337.4,94.9 L336.9,94.6 L335.1,94.8 L333.9,95.9 L333.1,96.3 L333.2,96.7 L330.5,95.9 L328.9,96.1 L327.0,95.5 L327.2,94.4 L325.8,91.7 L324.5,91.2 L324.5,88.9 L324.0,88.4 L323.8,89.6 L322.8,88.6 L322.5,87.5 L322.9,86.4 L322.2,85.5 L320.7,84.5 L319.7,82.9 L319.0,82.3 L317.3,82.8 L317.0,83.4 L315.5,82.8 L315.4,83.8 L313.6,84.1 L313.2,83.7 L311.9,83.0 L311.2,83.5 L310.4,82.9 L310.1,82.2 L308.2,81.5 L307.7,82.5 L307.3,82.6 L307.7,83.4 L307.3,83.6 L307.3,83.6 L305.5,82.3 L304.5,81.7 L304.5,81.4 L305.2,80.8 L304.9,80.0 L304.1,79.7 L303.1,79.8 L302.7,79.3 L301.9,79.2 L299.8,78.3 L299.3,77.5 L298.1,76.6 L296.7,76.7 L296.6,77.4 L295.9,76.9 L294.4,77.1 L292.7,76.1 L291.4,75.1 L290.4,74.9 L290.0,73.9 L287.4,72.1 L286.5,70.5 L286.0,70.2 L286.0,70.2 L285.4,68.3 L283.4,68.0 L283.4,68.0 L282.5,66.1 L281.6,64.2 L280.6,62.5 L279.5,61.3 L276.7,60.9 L275.2,59.5 L272.6,58.6 L270.7,56.7 L266.9,55.3 L265.3,53.6 L262.7,53.2 L260.8,51.9 L261.0,51.4 L260.7,50.0 L260.7,50.0 L260.1,49.0 L262.6,49.2 L263.5,48.7 L264.4,48.3 L266.7,48.2 L269.0,48.1 L270.7,48.4 L272.7,49.3 L273.9,50.7 L274.1,52.0 L272.7,52.4 L271.4,52.8 L270.0,53.2 L270.0,53.8 L272.8,54.1 L274.2,54.9 L277.1,56.6 L278.6,56.4 L279.6,56.4 L278.3,55.5 L276.8,55.1 L276.0,54.1 L277.4,53.9 L278.8,53.7 L278.4,52.8 L276.0,52.1 L275.0,50.7 L273.9,49.3 L274.4,48.9 L275.6,48.8 L273.7,47.5 L271.7,47.1 L270.1,46.1 L268.0,45.6 L268.8,45.1 L269.6,44.6 L271.4,45.0 L271.5,45.9 L273.2,46.6 L274.4,46.7 L274.0,45.5 L272.1,44.6 L271.5,43.7 L270.9,42.8 L269.8,41.4 L268.5,40.0 L268.7,39.7 L270.5,40.9 L270.9,40.4 L269.8,39.6 L269.7,38.6 L268.3,37.4 L270.1,37.5 L267.9,36.2 L266.2,36.2 L265.1,35.7 L265.4,35.1 L265.7,34.5 L266.4,34.1 L267.7,33.7 L268.9,33.2 L267.2,32.5 L265.9,32.6 L265.2,32.4 L265.2,32.9 L263.7,32.4 L261.5,32.1 L260.5,31.9 L257.3,30.5 L254.3,29.7 L253.6,29.3 L253.6,28.8 L253.6,28.3 L255.2,28.5 L258.0,29.4 L258.7,29.3 L260.7,29.6 L264.9,30.5 L266.2,30.4 L268.4,31.1 L273.2,33.3 L273.2,32.8 L272.0,32.3 L270.8,31.5 L269.3,31.0 L267.6,30.2 L266.2,30.1 L264.0,29.4 L264.2,29.9 L262.7,29.7 L259.4,28.7 L257.5,28.8 L254.9,27.7 L252.8,27.5 L252.6,27.3 L254.0,27.3 L257.0,27.9 L257.2,27.6 L255.2,27.4 L253.4,26.6 L252.9,26.2 L252.4,25.8 L253.2,25.2 L251.3,25.3 L248.3,25.0 L247.0,24.4 L246.5,24.0 L246.0,23.6 L245.4,23.2 L244.7,22.8 L243.6,23.0 L241.3,22.6 L240.7,22.2 L238.5,21.7 L237.7,21.3 L236.8,21.0 L236.0,20.9 L235.2,20.6 L234.4,20.2 L234.5,20.0 L233.3,19.8 L232.1,19.5 L231.1,19.1 L230.0,19.2 L228.5,19.1 L227.4,18.9 L226.4,18.8 L226.1,18.3 L227.4,18.5 L226.9,18.2 L226.4,18.0 L227.2,17.7 L226.2,17.6 L225.3,17.4 L224.4,17.1 L224.1,16.8 L223.8,16.5 L223.8,16.2 L224.9,16.0 L226.2,16.1 L227.6,16.3 L229.1,16.4 L230.2,16.5 L229.5,16.2 L228.8,15.8 L227.8,15.7 L228.4,15.4 L227.7,15.4 L226.1,15.1 L224.9,14.8 L223.7,14.5 L224.2,14.3 L223.0,14.0 L221.9,13.8 L220.7,13.5 L219.7,13.8 L218.9,13.6 L218.1,13.4 L216.6,13.2 L215.7,12.8 L215.8,12.5 L216.7,12.4 L216.1,12.0 L214.8,11.7 L213.1,12.0 L211.7,11.7 L209.8,11.6 L207.9,11.4 L207.1,11.4 L205.4,11.3 L205.9,11.7 L204.4,11.9 L202.7,11.7 L200.9,11.7 L199.1,11.6 L197.3,11.6 L195.4,11.6 L194.4,11.4 L192.9,11.3 L191.4,11.2 L189.9,11.4 L188.5,11.5 L187.2,11.6 L184.9,11.8 L183.7,11.8 L183.3,11.6 L181.7,11.7 L180.4,11.9 L178.4,12.2 L176.2,12.4 L174.3,12.8 L171.3,13.0 L170.4,13.3 L172.1,13.2 L172.2,13.4 L170.4,13.7 L168.6,14.1 L167.6,14.3 L166.6,14.6 L164.8,14.9 L163.0,15.3 L160.9,15.7 L157.4,15.8 L153.9,16.1 L153.9,16.1 L154.7,15.8 L156.3,15.4 L154.4,15.8 L152.3,16.2 L151.3,16.5 L150.4,16.7 L150.3,16.7 L153.1,15.9 L154.3,15.6 L155.6,15.3 L168.2,12.7 L181.0,10.9 L193.9,10.1 L206.8,10.1 L219.7,11.0 L232.5,12.8 L245.1,15.4 L257.6,18.9 L269.7,23.3 L281.6,28.4 L293.0,34.3 L304.1,41.0 L304.2,41.1 L304.8,41.5 L304.1,41.1 L305.9,42.3 L305.4,42.0 L305.7,42.3 L304.9,41.9 L305.0,42.1 L307.0,43.5 L307.0,43.8 L308.7,45.0 L306.6,44.1 L304.4,43.2 L303.4,43.1 L302.4,42.4 L304.5,44.0 L306.5,45.7 L307.2,46.5 L305.8,45.7 L305.7,46.2 L306.9,47.3 L304.4,46.1 L304.7,47.2 L306.2,48.5 L307.2,49.8 L308.2,51.0 L309.0,51.8 L310.0,53.6 L311.0,55.4 L312.0,56.3 L313.6,56.9 L314.5,58.1 L315.2,58.4 L316.6,60.1 L318.1,59.9 L319.4,61.0 L319.5,62.1 L320.3,62.9 L319.2,63.1 L319.4,64.5 L320.5,66.3 L319.5,66.5 L318.6,66.8 L317.6,67.1 L317.5,68.6 L318.7,70.5 L319.9,72.5 L321.7,74.1 L319.9,73.8 L322.5,76.8 L323.1,77.0 L324.8,79.2 L326.7,79.8 L326.8,79.1 L328.6,79.9 L329.8,81.1 L330.3,81.0Z"/><path fill="#71323b" d="M223.1,22.1 L222.5,21.9 L221.8,21.8 L222.4,21.3 L223.1,20.8 L223.8,20.4 L225.9,20.1 L226.6,20.3 L227.2,20.5 L227.5,20.8 L227.7,21.1 L227.4,21.6 L225.8,22.0 L225.7,22.3 L224.4,22.2 L223.1,22.1Z"/><path fill="#71323b" d="M223.7,19.7 L223.7,19.4 L223.7,19.0 L224.7,18.9 L225.9,19.2 L227.2,19.5 L228.4,19.8 L224.5,20.0 L223.9,19.9 L223.7,19.7Z"/><path fill="#71323b" d="M204.9,13.7 L203.9,13.6 L202.8,13.6 L201.4,13.4 L199.9,13.2 L200.6,12.8 L202.2,12.8 L203.8,12.9 L205.3,12.8 L206.7,13.2 L206.0,13.6 L204.9,13.7Z"/><path fill="#71323b" d="M197.3,13.1 L196.2,13.1 L195.1,13.0 L196.0,12.8 L197.4,12.8 L199.1,13.0 L198.9,13.2 L197.3,13.1Z"/><path fill="#71323b" d="M204.9,12.1 L203.9,12.3 L202.7,12.3 L201.4,12.1 L201.3,12.0 L202.8,12.0 L203.8,12.0 L204.7,12.1 L204.9,12.1Z"/><path fill="#71323b" d="M230.6,32.4 L230.2,31.9 L230.2,31.5 L231.1,31.6 L230.4,31.4 L229.9,31.1 L230.6,30.9 L231.1,31.0 L231.5,31.4 L231.7,31.7 L232.2,31.8 L232.7,32.2 L231.8,32.3 L230.9,32.0 L230.7,32.2 L230.6,32.4Z"/><path fill="#71323b" d="M293.7,85.1 L291.8,86.4 L290.2,87.0 L289.4,85.8 L290.2,84.1 L291.7,83.8 L292.5,83.8 L293.0,84.6 L293.7,85.1Z"/><path fill="#71323b" d="M253.2,35.3 L251.8,34.4 L250.4,33.6 L248.9,33.4 L248.0,32.8 L247.2,32.2 L246.0,31.4 L244.9,30.7 L244.4,30.1 L243.9,29.5 L242.5,28.8 L241.8,28.1 L242.9,28.1 L244.0,28.4 L245.1,29.1 L246.1,29.8 L247.1,30.5 L248.0,31.1 L249.7,32.0 L251.3,32.9 L254.5,34.2 L257.5,35.7 L260.2,36.4 L262.7,36.3 L263.0,36.6 L262.8,37.3 L262.6,38.0 L261.2,37.7 L260.3,38.2 L258.6,37.7 L257.9,37.1 L256.2,36.6 L253.6,35.0 L253.2,35.3Z"/><path fill="#71323b" d="M152.6,17.4 L151.5,17.5 L150.3,17.8 L152.0,17.6 L150.5,18.1 L149.1,18.6 L145.2,19.6 L145.2,19.4 L146.7,18.8 L144.7,19.1 L144.7,19.0 L145.8,18.6 L147.3,18.2 L149.3,17.6 L150.4,17.4 L151.8,17.0 L152.8,16.6 L154.0,16.3 L154.4,16.4 L155.3,16.0 L154.0,16.2 L153.9,16.1 L157.4,15.8 L160.9,15.7 L159.0,16.0 L157.1,16.4 L154.9,16.9 L152.6,17.4Z"/><path fill="#71323b" d="M163.2,16.1 L164.2,15.8 L165.4,15.8 L165.4,15.9 L164.7,16.1 L162.9,16.4 L162.7,16.4 L163.2,16.1Z"/><path fill="#71323b" d="M322.8,96.7 L322.5,95.9 L323.5,95.7 L323.9,95.5 L324.4,95.9 L324.6,95.8 L324.8,96.0 L325.7,96.2 L326.4,95.1 L327.0,96.1 L326.6,97.6 L326.7,100.3 L325.8,100.3 L325.0,98.9 L323.4,99.2 L323.1,98.6 L323.2,96.9 L322.8,96.7Z"/><path fill="#8e762a" d="M82.2,174.0 L83.3,174.1 L84.7,174.8 L84.5,175.6 L82.0,175.2 L82.2,174.0Z"/><path fill="#8e762a" d="M85.0,174.2 L86.3,176.3 L85.2,178.4 L85.0,177.8 L85.5,176.2 L84.9,174.6 L85.0,174.2Z"/><path fill="#8e762a" d="M82.3,179.6 L83.0,180.0 L83.0,182.9 L82.4,184.8 L81.8,184.7 L81.8,182.7 L81.3,181.4 L82.3,179.6Z"/><path fill="#59406f" d="M148.2,379.9 L149.7,379.8 L151.6,380.4 L152.3,380.2 L154.3,380.9 L154.1,381.1 L151.9,380.9 L150.7,380.4 L149.6,380.5 L148.2,379.9Z"/><path fill="#71323b" d="M226.1,39.8 L225.4,39.3 L225.9,38.9 L227.2,39.2 L228.8,39.3 L230.4,39.5 L230.4,40.0 L230.5,40.6 L232.2,41.8 L232.3,42.2 L234.2,43.6 L233.8,44.0 L232.5,43.7 L231.2,43.5 L230.8,42.8 L229.4,42.7 L226.5,41.8 L224.3,40.7 L224.5,40.2 L224.6,39.7 L225.6,40.1 L226.1,39.8Z"/><path fill="#71323b" d="M260.7,50.0 L261.0,51.4 L260.8,51.9 L259.1,50.6 L257.3,50.5 L257.4,51.7 L259.1,53.2 L259.7,54.4 L258.4,54.4 L257.7,55.0 L255.7,54.6 L255.9,55.3 L255.6,55.6 L257.2,56.9 L255.4,57.4 L256.6,58.5 L255.9,58.9 L257.1,60.6 L258.8,63.2 L260.7,66.8 L261.8,67.4 L262.3,68.4 L261.3,68.8 L262.7,71.2 L265.7,74.1 L267.4,75.0 L269.6,77.8 L270.1,79.9 L270.7,81.5 L268.7,80.3 L268.6,84.1 L267.3,85.4 L264.5,84.8 L262.1,82.3 L259.7,79.6 L257.4,76.9 L257.2,75.0 L257.9,73.5 L258.5,72.0 L258.4,68.8 L257.1,65.1 L256.0,62.6 L254.8,60.1 L254.3,58.0 L253.8,56.3 L253.2,54.6 L253.3,53.8 L253.5,52.9 L254.6,52.4 L253.2,50.4 L254.3,49.7 L254.7,48.7 L256.4,48.6 L258.2,48.5 L258.4,49.5 L260.7,50.0Z"/><path fill="#71323b" d="M229.1,36.8 L230.2,37.8 L229.9,38.2 L229.6,38.6 L228.9,38.8 L228.2,39.0 L227.4,38.6 L226.9,38.9 L225.3,38.5 L225.5,38.0 L225.6,37.6 L226.7,37.6 L226.1,37.0 L226.8,36.9 L227.5,36.8 L229.1,36.8Z"/><path fill="#71323b" d="M234.5,40.2 L234.7,40.7 L234.8,41.3 L233.5,41.4 L233.1,40.9 L232.0,40.6 L232.1,40.2 L232.2,39.8 L233.4,40.2 L234.5,40.2Z"/><path fill="#8e762a" d="M195.0,39.3 L195.9,38.8 L196.7,38.4 L197.4,38.5 L198.1,38.5 L198.7,37.9 L199.3,37.8 L200.0,37.7 L200.7,37.8 L201.4,37.8 L202.2,37.9 L202.9,37.9 L203.6,38.2 L204.4,38.5 L205.1,38.8 L205.9,39.0 L205.4,39.8 L204.6,39.9 L203.8,40.0 L203.0,40.1 L202.2,40.2 L201.4,40.3 L201.7,40.6 L202.5,40.5 L203.2,40.3 L204.0,40.6 L204.8,40.9 L205.5,40.2 L206.1,40.8 L206.0,41.9 L206.5,41.5 L207.0,41.1 L207.6,40.8 L208.2,40.5 L208.8,40.2 L209.6,40.2 L210.4,40.3 L211.1,41.0 L210.8,41.5 L210.4,42.0 L210.0,42.6 L209.9,43.0 L209.2,43.3 L208.4,43.6 L209.0,43.5 L209.7,43.5 L209.7,44.9 L209.8,46.2 L210.8,48.4 L212.2,49.6 L211.1,49.8 L210.1,50.5 L211.9,51.5 L212.8,53.2 L212.0,53.5 L213.9,55.2 L212.9,55.3 L212.0,55.5 L213.3,56.3 L213.3,57.1 L212.1,57.5 L210.8,57.7 L212.5,59.0 L212.8,60.0 L210.6,59.3 L210.2,59.9 L211.7,60.4 L213.4,61.6 L214.4,63.4 L212.6,64.0 L211.6,63.2 L209.9,62.0 L210.7,63.5 L209.7,64.8 L211.1,64.8 L212.6,64.7 L214.1,64.7 L212.9,65.8 L211.7,67.0 L210.3,68.0 L208.8,69.0 L207.1,69.5 L205.3,70.0 L204.0,70.1 L202.7,71.0 L201.0,73.7 L199.6,74.5 L198.2,75.4 L197.2,75.5 L195.4,76.1 L193.4,76.6 L192.0,78.1 L191.8,79.9 L190.9,81.6 L188.1,83.5 L188.4,85.6 L187.4,87.8 L186.2,90.3 L183.9,90.3 L181.9,88.0 L178.8,87.7 L177.6,86.1 L177.4,83.4 L175.8,79.9 L175.7,78.2 L176.3,75.9 L175.4,73.4 L176.5,71.7 L176.1,70.7 L178.4,68.1 L180.5,67.5 L181.3,66.5 L182.2,64.8 L180.6,65.4 L179.9,65.7 L178.7,65.9 L177.7,64.9 L178.3,63.4 L179.3,62.2 L180.3,62.4 L181.2,62.8 L182.2,63.2 L181.0,61.6 L180.4,60.7 L179.3,60.8 L178.7,60.2 L180.8,58.3 L180.7,57.4 L180.7,55.9 L181.0,53.5 L180.4,52.5 L181.0,51.7 L180.4,50.9 L179.8,50.1 L179.1,49.9 L178.4,49.7 L177.5,49.5 L176.5,49.3 L175.6,49.2 L174.7,49.0 L174.6,48.2 L174.7,46.7 L175.7,46.7 L176.8,46.6 L177.5,46.8 L178.1,46.9 L177.4,46.5 L176.7,46.1 L176.1,45.7 L175.8,45.1 L175.6,44.6 L176.5,44.0 L177.9,43.9 L179.4,43.8 L180.8,43.6 L182.1,43.4 L182.9,42.9 L182.6,42.4 L182.2,41.9 L183.3,41.4 L184.7,41.0 L186.1,40.6 L186.9,40.5 L187.4,39.8 L188.1,39.6 L188.8,39.5 L189.5,39.5 L190.2,39.5 L190.9,39.6 L191.5,39.7 L191.7,40.3 L192.5,39.9 L193.4,39.5 L193.7,39.9 L194.1,40.3 L194.7,40.4 L195.0,40.8 L195.4,41.1 L195.0,40.6 L194.7,40.1 L195.0,39.3Z"/><path fill="#59406f" d="M330.3,326.4 L331.8,324.8 L332.1,325.1 L331.9,325.9 L332.6,325.6 L333.5,325.4 L334.5,324.7 L336.7,322.7 L339.0,318.4 L341.1,314.1 L341.4,314.1 L341.3,315.8 L340.4,317.3 L340.4,317.9 L341.7,316.9 L343.0,315.3 L344.2,314.1 L345.2,312.7 L346.2,311.6 L346.7,311.5 L347.1,311.6 L348.3,310.9 L349.5,309.6 L350.1,308.7 L350.9,307.4 L351.8,306.6 L352.7,305.3 L353.9,303.3 L356.1,300.4 L358.8,296.9 L359.3,296.4 L359.8,296.3 L360.3,295.6 L360.9,295.2 L359.8,298.2 L359.2,299.7 L357.6,302.7 L357.2,303.5 L356.9,303.6 L356.4,304.1 L355.9,305.0 L355.1,306.2 L354.6,307.0 L354.6,307.6 L355.4,306.7 L356.3,305.4 L357.1,304.5 L355.8,306.6 L354.5,308.7 L353.6,310.1 L352.0,312.1 L351.6,312.6 L350.3,314.3 L349.2,315.8 L347.5,318.0 L344.5,321.6 L342.6,323.6 L340.9,325.4 L338.9,327.3 L338.2,328.0 L337.6,328.7 L337.0,329.0 L336.0,329.9 L334.8,330.6 L333.7,331.4 L333.2,331.7 L331.0,333.5 L329.5,334.7 L327.9,336.0 L327.2,336.5 L327.0,336.2 L326.5,336.5 L326.5,336.0 L326.2,336.3 L326.4,335.9 L327.3,334.7 L327.7,333.6 L328.5,332.9 L329.5,331.3 L329.7,329.9 L329.9,328.6 L329.9,328.6 L330.3,326.4Z"/><path fill="#59406f" d="M349.4,314.2 L349.4,314.5 L348.3,316.0 L347.6,316.9 L346.7,317.9 L345.9,318.8 L345.3,319.4 L345.5,318.5 L347.1,316.4 L348.4,314.9 L349.3,314.0 L349.4,314.2Z"/><path fill="#8e762a" d="M41.3,116.7 L41.9,117.8 L42.7,119.0 L42.3,119.4 L42.3,122.4 L42.4,124.7 L42.5,127.0 L44.0,129.3 L44.6,130.2 L45.3,129.1 L46.8,131.0 L46.5,132.4 L46.5,133.9 L46.4,135.8 L45.9,137.7 L45.3,139.5 L45.3,141.0 L45.8,142.8 L47.6,141.2 L48.6,142.1 L48.8,144.0 L48.4,146.6 L48.0,148.7 L47.9,151.0 L47.2,153.3 L47.0,155.0 L47.6,156.8 L48.3,158.3 L48.9,158.6 L47.2,160.8 L46.1,162.8 L44.4,166.7 L43.7,168.1 L43.3,169.9 L43.3,171.8 L42.7,174.4 L42.9,177.4 L42.7,179.4 L42.9,181.4 L44.3,183.4 L44.5,185.2 L46.2,185.3 L47.6,185.9 L49.0,186.2 L50.2,186.3 L51.7,185.8 L52.7,184.2 L53.6,181.7 L54.2,181.0 L55.7,180.9 L57.8,181.3 L59.4,182.3 L60.6,182.7 L60.9,183.6 L60.4,185.1 L58.8,186.4 L57.8,188.0 L58.0,188.7 L57.3,189.9 L56.2,192.1 L55.9,191.0 L55.5,190.9 L55.2,190.7 L54.0,192.2 L53.8,191.6 L53.5,191.7 L53.4,192.1 L51.7,191.1 L50.0,190.1 L49.6,191.8 L48.8,191.3 L49.2,192.8 L49.6,193.9 L49.7,194.7 L49.9,195.0 L49.6,196.1 L47.3,194.7 L45.9,196.6 L46.0,197.4 L45.6,198.0 L45.4,198.8 L44.2,194.2 L43.6,192.6 L42.5,190.9 L41.5,190.4 L40.0,190.7 L39.1,190.4 L38.3,188.7 L37.3,187.2 L36.4,184.7 L35.5,183.4 L34.4,180.6 L33.8,178.1 L33.7,177.0 L33.1,176.1 L32.2,173.9 L32.1,172.0 L31.5,169.0 L31.6,166.5 L31.9,164.7 L32.4,164.8 L32.6,163.9 L33.1,163.4 L33.5,162.3 L33.7,160.6 L34.1,159.3 L34.3,157.4 L34.7,153.4 L34.8,149.9 L35.2,147.5 L35.1,145.3 L35.2,144.4 L36.2,142.8 L36.2,141.5 L36.4,139.4 L37.3,137.1 L37.0,136.3 L37.4,134.1 L37.9,132.2 L38.3,131.2 L39.2,128.5 L40.2,126.0 L40.9,125.0 L41.2,123.1 L40.9,122.8 L41.1,121.4 L40.3,122.3 L39.6,123.8 L38.4,125.9 L37.9,127.5 L37.2,130.2 L36.9,131.1 L36.9,131.5 L36.5,132.6 L36.6,132.8 L35.7,134.8 L35.5,135.9 L35.1,137.1 L34.8,139.3 L33.7,142.4 L33.3,144.0 L32.9,145.7 L32.2,147.3 L32.6,148.0 L32.3,149.8 L32.0,151.5 L31.8,152.0 L31.0,152.6 L30.8,152.3 L31.4,150.2 L31.6,147.8 L31.7,145.5 L31.7,144.1 L32.8,142.1 L33.4,140.3 L33.6,138.9 L33.8,136.8 L33.5,137.0 L33.8,135.9 L33.8,134.5 L34.3,132.2 L34.5,132.0 L34.6,132.7 L35.4,132.1 L36.1,130.9 L36.8,128.0 L37.0,126.6 L37.8,124.4 L38.8,122.2 L39.9,119.5 L41.3,116.7Z"/><path fill="#59406f" d="M136.8,350.7 L138.5,350.8 L141.6,352.7 L142.6,352.8 L145.7,354.5 L148.1,355.8 L150.1,357.3 L149.2,358.0 L150.2,359.1 L149.5,360.0 L146.9,360.5 L144.9,359.9 L143.6,359.8 L140.9,358.7 L139.2,358.5 L137.3,357.2 L137.0,356.1 L137.4,355.8 L136.7,354.0 L136.7,352.1 L136.8,350.7Z"/><path fill="#59406f" d="M150.2,359.1 L149.2,358.0 L150.1,357.3 L148.1,355.8 L145.7,354.5 L142.6,352.8 L141.6,352.7 L138.5,350.8 L136.8,350.7 L139.6,348.6 L142.1,347.2 L143.8,346.6 L145.8,345.8 L145.5,344.1 L143.8,342.7 L142.5,342.9 L142.8,341.8 L142.9,340.5 L142.7,339.3 L141.6,338.8 L140.6,339.0 L139.5,338.7 L139.0,337.8 L138.3,335.7 L137.6,334.9 L135.6,334.0 L134.5,334.2 L131.4,333.3 L130.9,330.2 L129.8,328.7 L130.6,328.4 L130.1,326.9 L130.7,326.0 L130.9,324.2 L130.0,322.5 L128.3,321.6 L127.8,320.5 L128.0,319.1 L122.5,318.0 L120.9,314.8 L121.7,314.9 L121.5,313.8 L120.9,312.9 L120.5,311.4 L118.8,310.3 L116.9,309.9 L115.7,308.9 L113.6,307.9 L112.4,306.7 L109.2,305.5 L105.8,302.4 L105.8,300.6 L105.3,299.5 L105.4,297.5 L101.8,297.0 L100.5,297.7 L98.2,298.1 L97.7,298.8 L96.3,298.5 L94.3,297.7 L92.8,297.7 L91.6,297.0 L91.2,292.9 L89.2,293.9 L86.9,293.1 L85.8,291.3 L84.0,290.5 L84.4,289.5 L82.8,287.3 L81.5,284.4 L82.1,284.1 L82.0,282.9 L83.5,282.6 L83.1,281.0 L83.7,280.2 L83.8,278.9 L86.7,277.9 L88.8,278.0 L89.2,277.7 L91.6,278.6 L92.1,274.7 L92.6,270.9 L92.6,269.6 L92.2,267.8 L91.0,266.3 L91.0,264.1 L92.5,264.1 L93.1,264.6 L93.2,263.4 L91.6,262.6 L91.6,260.7 L96.9,262.3 L97.9,261.5 L98.6,262.7 L99.2,264.6 L99.7,264.4 L101.2,266.4 L103.4,266.8 L104.0,266.0 L106.1,265.8 L107.3,265.6 L107.7,264.4 L109.8,264.0 L109.6,263.3 L107.2,262.5 L106.8,260.5 L107.0,258.4 L105.8,257.3 L106.3,257.2 L108.4,258.1 L110.7,259.4 L111.6,258.8 L113.7,258.8 L117.1,258.3 L118.2,257.4 L117.8,256.4 L119.4,256.6 L120.1,257.5 L119.6,258.7 L120.6,259.4 L121.3,261.0 L120.4,261.9 L119.9,264.4 L120.6,266.1 L120.8,267.6 L122.6,269.4 L124.1,269.8 L124.5,269.3 L125.4,269.3 L126.8,269.0 L127.8,268.4 L129.5,268.9 L130.3,268.9 L132.0,269.5 L132.2,268.9 L131.7,268.2 L132.1,267.4 L133.3,267.8 L134.8,267.8 L136.6,268.7 L137.9,269.5 L138.9,268.8 L139.6,269.0 L140.0,270.0 L141.5,270.0 L142.7,269.0 L143.7,266.8 L145.7,264.2 L146.8,264.2 L147.5,266.0 L149.2,271.6 L150.9,272.3 L151.0,274.4 L148.6,276.6 L149.6,277.7 L155.3,278.7 L155.4,281.8 L157.8,280.0 L161.9,281.5 L167.3,283.7 L168.9,285.6 L168.4,287.2 L172.2,286.5 L178.6,288.4 L183.5,288.5 L188.4,291.1 L192.7,294.4 L195.2,295.3 L198.0,295.4 L199.2,296.3 L200.3,299.9 L200.9,301.6 L199.6,306.2 L197.9,308.0 L193.3,311.7 L191.3,314.7 L188.9,316.9 L188.1,317.0 L187.3,318.9 L187.6,323.6 L186.8,327.4 L186.5,329.0 L185.6,330.0 L185.1,333.1 L182.1,336.1 L181.7,338.4 L179.3,339.3 L178.7,340.6 L175.4,340.4 L170.8,340.9 L168.8,341.8 L165.5,342.1 L162.3,343.5 L160.1,345.4 L159.9,346.9 L160.6,348.1 L160.4,350.1 L160.0,351.0 L158.2,351.9 L155.9,354.9 L153.9,356.1 L152.3,356.7 L151.6,358.3 L150.2,359.1Z"/><path fill="#59406f" d="M94.3,297.7 L96.3,298.5 L97.7,298.8 L98.2,298.1 L100.5,297.7 L101.8,297.0 L105.4,297.5 L105.3,299.5 L105.8,300.6 L105.8,302.4 L109.2,305.5 L112.4,306.7 L113.6,307.9 L115.7,308.9 L116.9,309.9 L118.8,310.3 L120.5,311.4 L120.9,312.9 L121.5,313.8 L121.7,314.9 L120.9,314.8 L122.5,318.0 L128.0,319.1 L127.8,320.5 L128.3,321.6 L130.0,322.5 L130.9,324.2 L130.7,326.0 L130.1,326.9 L130.6,328.4 L129.8,328.7 L129.7,327.9 L126.8,326.2 L124.1,325.7 L119.4,325.4 L118.5,327.2 L118.7,328.5 L118.3,331.0 L117.7,330.4 L114.6,329.6 L114.1,331.2 L112.1,329.2 L108.4,327.7 L106.9,329.3 L105.1,329.1 L103.1,325.6 L101.0,322.5 L101.2,320.4 L99.6,319.0 L98.8,317.1 L97.2,315.0 L98.2,312.8 L96.7,310.3 L97.1,309.6 L96.5,308.5 L97.3,307.5 L96.9,305.3 L96.8,303.4 L97.2,302.7 L94.3,297.7Z"/><path fill="#59406f" d="M91.6,278.6 L89.2,277.7 L88.8,278.0 L86.7,277.9 L83.8,278.9 L83.7,280.2 L83.1,281.0 L83.5,282.6 L82.0,282.9 L82.1,284.1 L81.5,284.4 L82.8,287.3 L84.4,289.5 L84.0,290.5 L85.8,291.3 L86.9,293.1 L89.2,293.9 L91.2,292.9 L91.6,297.0 L92.8,297.7 L94.3,297.7 L97.2,302.7 L96.8,303.4 L96.9,305.3 L97.3,307.5 L96.5,308.5 L97.1,309.6 L96.7,310.3 L98.2,312.8 L97.2,315.0 L96.8,316.1 L95.6,316.4 L92.7,314.1 L92.2,313.0 L86.6,308.8 L81.6,304.5 L79.4,302.2 L77.9,299.6 L78.2,299.0 L75.5,294.7 L72.3,288.7 L69.3,282.2 L68.2,280.5 L67.3,278.1 L65.3,275.5 L63.5,273.6 L64.2,272.7 L62.9,269.4 L63.4,267.7 L65.2,266.6 L65.5,267.9 L64.9,268.4 L65.0,269.5 L66.0,269.6 L66.9,270.4 L68.0,272.2 L69.3,271.6 L69.6,269.8 L71.0,267.8 L73.9,267.8 L76.5,265.7 L77.3,264.0 L76.9,261.6 L77.6,261.6 L79.3,263.6 L80.1,265.3 L81.3,266.5 L82.9,270.1 L84.9,271.1 L86.3,270.8 L87.3,271.6 L88.9,271.8 L91.0,273.9 L89.4,276.3 L90.2,276.6 L91.6,278.6Z"/><path fill="#59406f" d="M99.7,264.4 L99.2,264.6 L98.6,262.7 L97.9,261.5 L96.9,262.3 L91.6,260.7 L91.6,262.6 L93.2,263.4 L93.1,264.6 L92.5,264.1 L91.0,264.1 L91.0,266.3 L92.2,267.8 L92.6,269.6 L92.6,270.9 L92.1,274.7 L91.6,278.6 L90.2,276.6 L89.4,276.3 L91.0,273.9 L88.9,271.8 L87.3,271.6 L86.3,270.8 L84.9,271.1 L82.9,270.1 L81.3,266.5 L80.1,265.3 L79.3,263.6 L77.6,261.6 L76.9,261.6 L75.8,260.5 L74.6,259.1 L73.9,259.3 L71.8,258.1 L71.2,256.6 L70.8,256.4 L68.4,253.7 L68.1,252.7 L69.0,252.8 L68.9,251.2 L69.5,250.4 L70.7,250.6 L71.8,249.1 L72.8,247.9 L72.0,246.8 L72.5,245.2 L72.2,242.1 L72.7,241.5 L72.6,238.8 L71.7,236.7 L72.2,235.3 L72.9,235.9 L73.5,235.1 L73.1,233.0 L73.5,232.7 L74.7,233.3 L76.8,231.8 L77.8,231.8 L78.0,230.8 L78.8,228.3 L80.4,227.3 L82.0,227.8 L82.3,227.2 L84.2,228.2 L86.4,227.3 L87.5,226.9 L89.0,225.7 L89.9,226.2 L90.4,227.3 L89.8,228.2 L88.1,228.2 L87.2,229.6 L86.1,230.1 L85.2,231.1 L84.6,233.2 L83.7,234.8 L85.0,235.5 L85.2,237.0 L85.7,237.9 L85.8,239.2 L85.4,240.3 L85.4,241.0 L86.1,241.4 L86.6,242.7 L90.0,243.5 L91.6,244.3 L93.3,247.6 L94.4,247.6 L96.4,248.3 L98.0,248.4 L98.9,249.2 L98.3,250.7 L97.7,251.6 L97.3,253.7 L97.8,255.9 L98.6,257.1 L98.6,257.8 L97.2,258.9 L98.2,259.9 L98.9,261.1 L99.7,264.4Z"/><path fill="#8e762a" d="M73.5,232.7 L73.1,233.0 L73.5,235.1 L72.9,235.9 L72.2,235.3 L71.7,236.7 L71.0,235.5 L70.7,233.6 L71.3,233.0 L70.8,232.6 L70.4,231.4 L69.4,230.0 L68.3,229.8 L67.7,230.7 L66.7,231.1 L66.2,231.0 L65.9,231.5 L66.8,233.7 L66.1,233.8 L65.8,234.1 L64.7,233.8 L64.5,231.8 L64.1,232.2 L63.4,231.7 L63.1,230.2 L62.2,229.6 L61.6,229.0 L60.7,228.5 L60.5,229.2 L60.3,228.6 L60.5,228.0 L60.8,227.5 L60.8,226.9 L61.1,226.6 L60.7,226.0 L60.9,224.7 L61.8,224.8 L62.4,226.3 L62.3,227.0 L63.2,227.5 L63.4,227.3 L63.9,228.4 L65.1,228.6 L66.1,228.3 L67.6,228.2 L68.5,227.6 L69.8,228.4 L69.7,228.6 L71.0,229.3 L72.0,230.2 L72.6,231.5 L73.5,232.7Z"/><path fill="#8e762a" d="M61.8,224.8 L60.9,224.7 L60.7,226.0 L61.1,226.6 L60.8,226.9 L60.8,227.5 L60.5,228.0 L60.3,228.6 L59.2,227.3 L58.9,226.5 L59.2,226.0 L59.2,225.3 L58.7,224.3 L57.9,223.3 L57.2,222.5 L57.2,221.5 L56.8,220.7 L56.8,221.7 L56.2,222.2 L55.9,221.1 L55.3,220.4 L55.1,219.7 L55.2,218.7 L55.6,217.9 L55.1,217.1 L55.7,216.8 L56.1,216.5 L57.3,218.1 L57.9,217.9 L58.5,218.5 L58.7,219.3 L59.3,219.8 L59.9,219.4 L60.2,221.4 L60.9,223.0 L61.8,224.8Z"/><path fill="#8e762a" d="M59.9,219.4 L59.3,219.8 L58.7,219.3 L58.5,218.5 L57.9,217.9 L57.3,218.1 L56.1,216.5 L55.7,216.8 L55.1,215.4 L54.4,213.7 L54.1,212.4 L53.5,210.9 L52.7,209.0 L53.1,208.6 L53.3,209.3 L53.5,209.1 L54.1,209.3 L54.5,208.8 L54.8,208.9 L55.1,207.3 L55.5,207.5 L56.0,207.8 L56.6,207.2 L57.0,208.1 L57.3,207.8 L57.8,207.6 L58.7,207.1 L58.8,206.5 L59.0,206.6 L59.4,206.0 L59.7,206.0 L59.9,206.7 L60.3,207.0 L60.9,206.9 L61.4,207.1 L62.2,207.1 L62.6,206.8 L63.3,207.2 L63.1,207.4 L62.8,208.1 L62.8,209.3 L62.1,210.2 L61.6,211.3 L61.3,212.7 L61.3,213.5 L61.1,215.0 L60.7,215.1 L60.3,216.4 L60.3,217.2 L59.7,217.8 L59.7,218.7 L59.9,219.4Z"/><path fill="#8e762a" d="M63.3,207.2 L62.6,206.8 L62.2,207.1 L61.4,207.1 L60.9,206.9 L60.3,207.0 L59.9,206.7 L59.7,206.0 L59.4,206.0 L59.0,206.6 L58.8,206.5 L58.7,207.1 L57.8,207.6 L57.3,207.8 L57.0,208.1 L56.6,207.2 L56.0,207.8 L55.5,207.5 L55.1,207.3 L54.8,208.9 L54.5,208.8 L54.1,209.3 L53.5,209.1 L53.3,208.0 L52.8,207.4 L53.2,206.2 L53.0,205.7 L52.6,205.3 L51.7,205.2 L51.7,204.7 L51.2,203.9 L51.0,203.0 L50.5,202.4 L51.0,201.9 L51.0,201.2 L51.3,200.6 L52.4,200.3 L53.5,199.6 L53.7,199.8 L54.2,199.5 L54.8,199.8 L54.9,200.1 L55.2,200.1 L56.1,200.9 L57.0,201.3 L57.7,201.3 L58.1,201.1 L58.7,201.6 L59.1,202.0 L59.7,202.2 L60.1,202.2 L61.0,203.1 L61.3,203.3 L61.8,204.2 L62.2,205.2 L62.9,206.1 L63.3,207.2Z"/><path fill="#8e762a" d="M50.5,202.4 L51.0,203.0 L51.2,203.9 L51.7,204.7 L51.7,205.2 L52.6,205.3 L53.0,205.7 L53.2,206.2 L52.8,207.4 L52.4,208.0 L51.3,207.3 L50.7,206.6 L50.0,205.5 L49.0,204.7 L48.6,203.7 L48.8,203.3 L49.6,202.9 L50.0,202.8 L50.0,202.4 L50.5,202.4Z"/><path fill="#8e762a" d="M45.4,198.8 L45.6,198.0 L46.0,197.4 L45.9,196.6 L47.3,194.7 L49.6,196.1 L49.9,195.0 L49.7,194.7 L49.6,193.9 L49.2,192.8 L48.8,191.3 L49.6,191.8 L50.0,190.1 L51.7,191.1 L53.4,192.1 L52.7,194.6 L51.7,198.0 L52.3,198.3 L52.8,199.3 L53.0,198.9 L53.5,199.6 L52.4,200.3 L51.3,200.6 L51.0,201.2 L51.0,201.9 L50.5,202.4 L50.0,202.4 L50.0,202.8 L49.6,202.9 L48.8,203.3 L48.6,203.7 L47.8,202.6 L46.7,201.9 L46.0,200.7 L45.4,198.8Z"/><path fill="#8e762a" d="M53.4,192.1 L53.5,191.7 L53.8,191.6 L54.0,192.2 L55.2,190.7 L55.5,190.9 L55.4,191.3 L55.8,191.5 L55.5,192.4 L54.9,193.6 L54.9,194.1 L54.4,195.1 L54.5,195.5 L53.9,196.9 L53.3,197.6 L52.9,197.5 L52.3,198.3 L51.7,198.0 L52.7,194.6 L53.4,192.1Z"/><path fill="#59406f" d="M117.8,256.4 L118.2,257.4 L117.1,258.3 L113.7,258.8 L111.6,258.8 L110.7,259.4 L108.4,258.1 L106.3,257.2 L105.8,257.3 L107.0,258.4 L106.8,260.5 L107.2,262.5 L109.6,263.3 L109.8,264.0 L107.7,264.4 L107.3,265.6 L106.1,265.8 L104.0,266.0 L103.4,266.8 L101.2,266.4 L99.7,264.4 L98.9,261.1 L98.2,259.9 L97.2,258.9 L98.6,257.8 L98.6,257.1 L97.8,255.9 L97.3,253.7 L97.7,251.6 L98.3,250.7 L98.9,249.2 L98.0,248.4 L96.4,248.3 L94.4,247.6 L93.3,247.6 L91.6,244.3 L90.0,243.5 L86.6,242.7 L86.1,241.4 L85.4,241.0 L85.4,240.3 L85.8,239.2 L85.7,237.9 L85.2,237.0 L85.0,235.5 L83.7,234.8 L84.6,233.2 L85.2,231.1 L86.1,230.1 L87.2,229.6 L88.1,228.2 L89.8,228.2 L89.6,228.9 L88.1,228.8 L88.7,230.5 L88.5,232.1 L87.2,233.6 L87.9,236.4 L89.0,236.6 L89.9,234.5 L89.2,233.1 L89.3,230.7 L92.7,230.4 L92.6,228.8 L93.6,228.1 L94.3,230.6 L96.2,231.2 L97.7,233.4 L97.7,234.5 L100.2,235.2 L103.2,235.7 L104.7,237.5 L106.8,238.4 L108.5,237.8 L108.6,237.0 L112.1,237.6 L115.6,238.4 L113.0,238.8 L113.9,240.5 L116.2,241.2 L118.3,243.2 L118.6,245.9 L120.2,246.1 L121.3,247.1 L118.8,248.5 L118.5,249.6 L119.4,250.9 L118.7,251.4 L116.8,251.5 L116.8,253.0 L115.9,253.7 L117.8,256.4Z"/><path fill="#59406f" d="M130.3,268.9 L129.5,268.9 L127.8,268.4 L126.8,269.0 L125.4,269.3 L124.5,269.3 L124.1,269.8 L122.6,269.4 L120.8,267.6 L120.6,266.1 L119.9,264.4 L120.4,261.9 L121.3,261.0 L120.6,259.4 L119.6,258.7 L120.1,257.5 L119.4,256.6 L117.8,256.4 L115.9,253.7 L116.8,253.0 L116.8,251.5 L118.7,251.4 L119.4,250.9 L118.5,249.6 L118.8,248.5 L121.3,247.1 L123.2,248.6 L124.9,251.0 L124.9,252.7 L126.0,252.9 L127.6,254.8 L128.8,256.0 L128.2,258.8 L126.3,259.3 L126.4,260.0 L125.8,261.5 L127.1,264.0 L128.1,264.2 L128.4,266.0 L130.3,268.9Z"/><path fill="#59406f" d="M136.6,268.7 L134.8,267.8 L133.3,267.8 L132.1,267.4 L131.7,268.2 L132.2,268.9 L132.0,269.5 L130.3,268.9 L128.4,266.0 L128.1,264.2 L127.1,264.0 L125.8,261.5 L126.4,260.0 L126.3,259.3 L128.2,258.8 L128.8,256.0 L132.4,257.3 L132.8,256.8 L135.3,256.9 L138.6,258.3 L136.9,260.7 L137.1,262.9 L138.2,264.9 L137.7,266.1 L137.4,267.5 L136.6,268.7Z"/><path fill="#71323b" d="M145.7,264.2 L143.7,266.8 L142.7,269.0 L141.5,270.0 L140.0,270.0 L139.6,269.0 L138.9,268.8 L137.9,269.5 L136.6,268.7 L137.4,267.5 L137.7,266.1 L138.2,264.9 L137.1,262.9 L136.9,260.7 L138.6,258.3 L139.6,258.8 L141.9,259.8 L145.2,262.9 L145.7,264.2Z"/><path fill="#71323b" d="M281.3,108.4 L282.5,108.8 L285.1,108.5 L285.5,110.7 L286.5,112.7 L286.3,113.4 L285.4,113.4 L285.9,114.1 L285.5,116.1 L286.2,117.4 L286.8,116.7 L288.1,117.7 L288.4,118.5 L289.5,119.4 L289.4,120.5 L291.1,122.6 L292.2,122.6 L292.7,123.9 L291.9,126.1 L287.9,126.7 L285.6,128.6 L286.3,130.4 L284.2,131.5 L281.4,130.9 L280.9,131.7 L276.6,131.4 L275.4,130.5 L275.6,128.4 L273.4,122.4 L270.1,119.9 L268.0,118.8 L264.6,118.5 L263.5,116.4 L265.6,115.1 L269.1,115.0 L266.9,112.0 L269.2,112.7 L270.7,111.0 L272.2,109.3 L271.4,106.9 L272.6,105.9 L273.4,106.7 L274.2,106.5 L275.6,107.4 L277.5,108.3 L278.2,107.8 L280.4,108.5 L280.9,108.6 L281.3,108.4Z"/><path fill="#71323b" d="M296.7,126.1 L297.2,124.5 L298.8,126.9 L299.4,129.3 L298.3,129.1 L296.9,127.3 L296.7,126.1Z"/><path fill="#59406f" d="M76.9,261.6 L77.3,264.0 L76.5,265.7 L73.9,267.8 L71.0,267.8 L69.6,269.8 L69.3,271.6 L68.0,272.2 L66.9,270.4 L66.0,269.6 L65.0,269.5 L64.9,268.4 L65.5,267.9 L65.2,266.6 L66.3,264.9 L65.8,263.4 L64.9,264.4 L63.5,262.5 L63.9,261.9 L63.5,259.0 L64.3,258.9 L64.7,257.2 L65.6,255.7 L65.4,254.4 L66.7,254.3 L68.4,253.7 L70.8,256.4 L71.2,256.6 L71.8,258.1 L73.9,259.3 L74.6,259.1 L75.8,260.5 L76.9,261.6Z"/><path fill="#8e762a" d="M106.4,210.4 L107.8,211.0 L108.2,211.8 L107.3,212.4 L105.3,211.9 L103.7,211.6 L103.8,210.2 L104.3,209.8 L106.4,210.4Z"/><path fill="#8e762a" d="M78.1,201.5 L79.6,202.4 L80.7,203.6 L80.9,204.6 L79.2,204.0 L78.4,204.3 L77.2,203.3 L76.1,201.6 L76.6,201.0 L77.6,201.2 L78.1,201.5Z"/><path fill="#8e762a" d="M71.7,182.3 L73.4,183.3 L75.1,184.1 L76.8,186.0 L77.4,187.5 L79.5,188.0 L80.1,189.1 L81.5,191.8 L82.6,193.8 L83.3,194.0 L84.6,195.2 L84.2,196.0 L85.9,196.7 L87.4,198.7 L87.0,199.3 L85.3,199.2 L83.6,198.8 L82.1,197.9 L78.7,197.0 L80.7,195.8 L79.9,194.6 L78.5,193.8 L78.0,192.6 L77.9,190.6 L76.6,190.2 L74.8,188.5 L74.3,187.5 L71.7,185.8 L71.2,184.9 L72.2,184.5 L70.2,183.4 L68.2,184.3 L67.4,183.9 L66.9,184.6 L65.8,184.4 L65.0,183.7 L66.3,183.3 L67.1,182.3 L68.2,182.1 L69.5,182.0 L71.1,182.4 L71.7,182.3Z"/><path fill="#59406f" d="M360.9,295.2 L360.3,295.6 L359.8,296.3 L359.3,296.4 L358.8,296.9 L358.5,296.5 L357.6,297.0 L357.8,295.7 L358.2,294.8 L357.7,295.0 L357.1,293.4 L357.2,292.3 L357.0,292.1 L357.1,290.4 L358.8,289.4 L359.1,289.3 L359.7,288.8 L361.1,286.5 L363.0,283.2 L363.6,282.6 L364.0,281.5 L365.2,279.7 L366.3,278.4 L366.1,279.3 L367.2,278.3 L367.6,278.3 L367.7,278.7 L368.2,278.3 L368.5,278.5 L367.4,281.9 L366.5,284.1 L365.7,286.1 L365.6,286.7 L364.8,288.4 L364.5,288.8 L363.4,291.0 L360.9,295.2Z"/><path fill="#59406f" d="M358.8,296.9 L356.1,300.4 L353.9,303.3 L352.7,305.3 L351.8,306.6 L350.9,307.4 L350.1,308.7 L349.5,309.6 L348.3,310.9 L347.1,311.6 L346.7,311.5 L346.2,311.6 L345.2,312.7 L344.2,314.1 L343.0,315.3 L341.7,316.9 L340.4,317.9 L340.4,317.3 L341.3,315.8 L341.4,314.1 L341.1,314.1 L342.8,310.5 L344.3,306.9 L346.0,305.8 L347.8,301.3 L349.4,296.7 L350.8,295.8 L353.7,293.1 L354.0,293.8 L355.3,292.0 L355.8,291.6 L356.9,290.4 L357.1,290.4 L357.0,292.1 L357.2,292.3 L357.1,293.4 L357.7,295.0 L358.2,294.8 L357.8,295.7 L357.6,297.0 L358.5,296.5 L358.8,296.9Z"/><path fill="#59406f" d="M341.1,314.1 L339.0,318.4 L336.7,322.7 L334.5,324.7 L333.5,325.4 L332.6,325.6 L331.9,325.9 L332.1,325.1 L331.8,324.8 L330.3,326.4 L329.9,325.4 L330.0,324.2 L330.7,322.2 L331.0,320.7 L332.0,317.4 L333.1,314.6 L333.4,313.4 L333.0,312.7 L332.7,311.2 L332.6,308.7 L332.6,307.4 L331.7,305.7 L332.1,303.8 L333.3,302.8 L334.7,301.8 L336.0,301.2 L336.9,301.8 L337.3,301.4 L340.1,300.0 L342.8,298.6 L345.4,297.1 L346.3,297.6 L348.4,296.5 L350.5,295.3 L354.0,292.2 L355.6,290.6 L356.6,290.0 L357.0,290.2 L356.9,290.4 L355.8,291.6 L355.3,292.0 L354.0,293.8 L353.7,293.1 L350.8,295.8 L349.4,296.7 L347.8,301.3 L346.0,305.8 L344.3,306.9 L342.8,310.5 L341.1,314.1Z"/><path fill="#59406f" d="M257.9,233.6 L256.5,231.3 L254.9,230.3 L256.2,229.5 L257.5,227.1 L258.0,225.3 L259.0,224.1 L260.5,224.1 L261.9,223.2 L263.5,222.9 L265.1,223.7 L267.1,224.2 L269.2,226.3 L271.3,228.2 L271.7,230.1 L272.4,231.9 L273.6,232.6 L274.0,233.8 L273.9,234.8 L273.5,235.1 L271.9,235.1 L271.7,235.5 L271.0,235.7 L268.8,235.3 L267.4,235.5 L261.7,236.2 L260.9,236.7 L259.9,236.8 L258.3,237.5 L257.7,235.1 L260.5,234.8 L261.1,234.2 L261.7,234.1 L262.8,233.2 L264.1,233.7 L265.4,233.5 L266.7,232.6 L266.0,231.8 L265.0,232.5 L264.1,232.6 L262.8,232.0 L261.9,232.2 L261.3,233.1 L257.9,233.6Z"/><path fill="#59406f" d="M273.9,234.8 L274.0,233.8 L273.6,232.6 L272.4,231.9 L271.7,230.1 L271.3,228.2 L272.3,227.4 L272.6,225.4 L273.5,225.1 L275.6,225.7 L277.2,224.7 L278.3,224.7 L278.7,223.9 L282.5,223.1 L286.3,222.2 L290.1,221.3 L290.4,218.9 L289.8,218.7 L288.7,214.1 L287.5,209.6 L286.3,205.0 L285.0,200.4 L283.7,195.9 L282.3,191.3 L286.3,190.3 L291.5,192.7 L296.6,195.1 L301.6,197.3 L306.6,199.5 L307.5,200.9 L309.2,201.3 L310.5,201.4 L311.0,203.5 L313.6,202.2 L314.4,205.9 L315.1,209.6 L314.1,212.2 L314.3,214.2 L312.1,215.5 L308.7,216.8 L307.9,218.3 L306.3,218.9 L304.6,219.4 L303.9,219.0 L302.5,219.9 L300.2,221.9 L299.8,223.0 L297.9,225.0 L297.6,226.0 L296.5,226.9 L295.1,226.8 L294.5,227.8 L294.3,230.1 L292.4,233.3 L292.6,234.3 L291.9,235.9 L292.3,237.7 L291.2,238.4 L290.5,239.0 L290.0,237.7 L289.2,238.3 L288.7,238.3 L288.2,239.4 L286.0,239.9 L285.2,239.5 L284.8,239.9 L283.8,239.2 L283.9,238.2 L283.5,237.9 L282.9,238.4 L282.9,237.3 L283.5,236.4 L282.2,235.3 L281.7,234.5 L281.0,233.9 L280.4,233.9 L279.8,234.5 L278.8,235.1 L278.1,236.0 L276.8,236.0 L275.9,235.3 L275.4,235.3 L274.7,235.9 L274.2,236.0 L273.9,234.8Z"/><path fill="#59406f" d="M254.6,209.6 L255.1,208.4 L260.9,207.6 L266.5,206.7 L265.3,202.1 L265.7,200.3 L268.3,199.5 L267.6,195.3 L266.8,191.1 L271.3,190.4 L275.8,189.6 L274.8,184.7 L280.6,187.5 L286.3,190.3 L282.3,191.3 L283.7,195.9 L285.0,200.4 L286.3,205.0 L287.5,209.6 L288.7,214.1 L289.8,218.7 L290.4,218.9 L290.1,221.3 L286.3,222.2 L282.5,223.1 L278.7,223.9 L278.3,224.7 L277.2,224.7 L275.6,225.7 L273.5,225.1 L272.6,225.4 L272.3,227.4 L271.3,228.2 L269.2,226.3 L267.1,224.2 L265.1,223.7 L263.5,222.9 L261.9,223.2 L260.5,224.1 L259.0,224.1 L258.0,225.3 L257.6,223.6 L258.3,221.8 L258.4,218.7 L257.7,215.5 L257.2,213.9 L257.3,212.3 L256.3,210.8 L254.6,209.6Z"/><path fill="#59406f" d="M315.5,244.4 L313.3,245.4 L312.5,243.5 L312.3,239.9 L312.0,236.3 L311.4,235.8 L311.2,234.3 L310.1,233.5 L309.2,232.8 L309.4,231.0 L310.2,230.4 L310.6,228.8 L311.8,228.1 L312.3,227.0 L313.0,225.8 L313.9,225.5 L316.1,226.6 L316.2,227.7 L317.0,229.4 L316.6,230.9 L317.0,231.6 L316.0,234.0 L315.3,235.2 L315.0,237.3 L315.2,239.3 L315.5,244.4Z"/><path fill="#59406f" d="M333.8,180.8 L335.8,185.4 L336.8,185.9 L337.1,186.8 L338.2,187.5 L338.2,189.0 L338.7,192.4 L339.1,195.8 L340.0,199.9 L338.0,204.2 L337.9,208.8 L339.0,209.5 L339.4,211.5 L340.8,210.9 L340.8,212.5 L340.3,213.0 L340.4,214.0 L340.0,214.3 L337.9,211.5 L337.4,211.7 L336.0,214.2 L334.2,214.1 L332.9,214.4 L332.4,215.1 L331.0,215.6 L329.9,217.5 L328.7,218.1 L325.6,217.6 L324.6,218.8 L323.4,219.2 L322.3,218.4 L319.7,218.1 L317.1,219.4 L316.5,220.3 L316.4,222.2 L315.9,223.8 L316.1,226.6 L313.9,225.5 L313.0,225.8 L312.3,227.0 L312.0,224.8 L308.9,225.0 L308.6,223.5 L306.9,221.9 L306.3,220.5 L306.3,218.9 L307.9,218.3 L308.7,216.8 L312.1,215.5 L314.3,214.2 L314.1,212.2 L315.1,209.6 L314.4,205.9 L313.6,202.2 L316.7,199.6 L319.3,195.2 L321.8,190.8 L324.7,186.2 L327.5,181.6 L331.1,181.5 L332.8,182.7 L333.8,180.8Z"/><path fill="#59406f" d="M315.5,244.4 L315.2,239.3 L315.0,237.3 L315.3,235.2 L316.0,234.0 L317.0,231.6 L316.6,230.9 L317.0,229.4 L316.2,227.7 L316.1,226.6 L315.9,223.8 L316.4,222.2 L316.5,220.3 L317.1,219.4 L319.7,218.1 L322.3,218.4 L323.4,219.2 L324.6,218.8 L325.6,217.6 L328.7,218.1 L329.9,217.5 L331.0,215.6 L332.4,215.1 L332.9,214.4 L334.2,214.1 L336.0,214.2 L337.4,211.7 L337.9,211.5 L340.0,214.3 L340.4,214.0 L341.4,214.9 L341.3,215.5 L341.4,216.6 L339.9,219.9 L339.7,222.2 L339.6,224.0 L339.2,224.9 L339.0,227.3 L338.0,229.1 L337.8,230.8 L337.4,232.3 L337.4,233.7 L335.9,235.4 L334.5,234.7 L333.6,235.1 L332.4,237.5 L331.7,237.8 L330.8,241.3 L330.3,243.7 L327.9,245.8 L327.0,246.0 L326.0,247.1 L324.1,247.7 L322.6,246.3 L321.6,244.3 L319.7,242.9 L317.8,243.6 L315.5,244.4Z"/><path fill="#59406f" d="M340.8,212.5 L342.0,214.1 L342.5,216.1 L342.8,218.2 L344.3,220.5 L343.2,221.0 L342.6,221.6 L341.6,221.7 L341.3,223.4 L342.8,224.6 L343.8,224.7 L344.2,225.8 L345.2,227.6 L344.9,228.6 L344.2,232.3 L343.7,233.1 L343.7,235.6 L344.0,236.8 L343.9,237.8 L345.1,238.9 L345.3,239.9 L346.2,241.1 L347.2,241.6 L347.3,242.9 L347.6,243.7 L347.5,245.4 L345.8,245.5 L344.0,245.6 L341.3,246.8 L341.0,246.8 L339.7,247.8 L338.3,248.0 L337.2,248.7 L333.4,250.2 L333.7,247.7 L332.7,246.0 L331.6,246.0 L331.0,244.8 L330.4,244.6 L330.3,243.7 L330.8,241.3 L331.7,237.8 L332.4,237.5 L333.6,235.1 L334.5,234.7 L335.9,235.4 L337.4,233.7 L337.4,232.3 L337.8,230.8 L338.0,229.1 L339.0,227.3 L339.2,224.9 L339.6,224.0 L339.7,222.2 L339.9,219.9 L341.4,216.6 L341.3,215.5 L341.4,214.9 L340.4,214.0 L340.3,213.0 L340.8,212.5Z"/><path fill="#59406f" d="M309.4,231.0 L309.2,232.8 L310.1,233.5 L311.2,234.3 L311.4,235.8 L312.0,236.3 L312.3,239.9 L312.5,243.5 L313.3,245.4 L311.2,246.8 L310.6,245.9 L309.7,244.1 L309.4,242.6 L309.7,239.6 L309.0,238.7 L308.5,236.3 L308.2,234.0 L306.9,232.7 L307.0,231.6 L309.4,231.0Z"/><path fill="#59406f" d="M307.0,231.6 L306.9,232.7 L308.2,234.0 L308.5,236.3 L309.0,238.7 L309.7,239.6 L309.4,242.6 L309.7,244.1 L310.6,245.9 L311.2,246.8 L307.1,249.9 L305.7,251.4 L303.2,252.9 L300.7,252.7 L300.8,251.5 L299.4,249.1 L299.9,245.4 L300.9,242.5 L299.7,238.2 L299.1,235.9 L299.0,234.1 L303.7,232.6 L305.0,232.5 L305.8,231.7 L307.0,231.6Z"/><path fill="#59406f" d="M284.8,239.9 L285.2,239.5 L286.0,239.9 L288.2,239.4 L288.7,238.3 L289.2,238.3 L290.0,237.7 L290.5,239.0 L291.2,238.4 L292.3,237.7 L293.6,238.1 L294.2,239.0 L295.6,239.3 L296.5,238.3 L297.8,237.8 L299.7,238.2 L300.9,242.5 L299.9,245.4 L299.4,249.1 L300.8,251.5 L300.7,252.7 L299.4,253.1 L297.4,253.0 L295.6,253.5 L292.2,254.9 L290.3,256.2 L287.4,258.0 L286.9,258.0 L287.0,255.4 L287.2,255.0 L287.1,253.8 L285.8,252.8 L284.8,252.7 L283.9,252.1 L284.5,250.5 L284.1,249.1 L284.2,248.1 L284.7,248.0 L284.7,246.6 L284.5,246.1 L284.7,245.6 L285.8,245.0 L284.9,242.6 L284.1,241.4 L284.2,240.3 L284.8,239.9Z"/><path fill="#59406f" d="M267.4,235.5 L268.8,235.3 L271.0,235.7 L271.7,235.5 L271.9,235.1 L273.5,235.1 L273.9,234.8 L274.2,236.0 L274.7,235.9 L275.4,235.3 L275.9,235.3 L276.8,236.0 L278.1,236.0 L278.8,235.1 L279.8,234.5 L280.4,233.9 L281.0,233.9 L281.7,234.5 L282.2,235.3 L283.5,236.4 L282.9,237.3 L282.9,238.4 L283.5,237.9 L283.9,238.2 L283.8,239.2 L284.8,239.9 L284.2,240.3 L284.1,241.4 L284.9,242.6 L285.8,245.0 L284.7,245.6 L284.5,246.1 L284.7,246.6 L284.7,248.0 L284.2,248.1 L283.4,248.2 L282.8,249.6 L282.0,249.8 L281.4,249.2 L281.5,247.9 L280.1,246.2 L279.4,246.8 L278.8,247.0 L277.9,247.3 L277.9,246.1 L277.4,245.4 L277.4,244.5 L276.7,243.2 L275.7,242.3 L273.3,242.7 L272.7,243.4 L271.9,243.6 L271.4,244.4 L271.1,245.4 L269.6,247.0 L268.1,245.4 L266.9,244.3 L266.0,244.0 L265.2,243.5 L264.8,242.2 L264.3,241.5 L263.4,241.1 L264.6,239.4 L265.6,239.3 L266.3,238.6 L267.0,238.5 L267.4,238.0 L267.1,237.0 L267.4,236.6 L267.4,235.5Z"/><path fill="#59406f" d="M258.3,237.5 L259.9,236.8 L260.9,236.7 L261.7,236.2 L267.4,235.5 L267.4,236.6 L267.1,237.0 L267.4,238.0 L267.0,238.5 L266.3,238.6 L265.6,239.3 L264.6,239.4 L263.4,241.1 L261.7,240.0 L260.3,240.0 L259.6,239.2 L259.6,238.7 L258.6,238.2 L258.3,237.5Z"/><path fill="#59406f" d="M284.2,248.1 L284.1,249.1 L284.5,250.5 L283.9,252.1 L284.8,252.7 L285.8,252.8 L287.1,253.8 L287.2,255.0 L287.0,255.4 L286.9,258.0 L286.1,258.2 L283.0,257.4 L280.2,255.6 L277.5,254.4 L275.4,252.7 L276.1,251.6 L276.2,250.7 L277.5,248.7 L278.8,247.0 L279.4,246.8 L280.1,246.2 L281.5,247.9 L281.4,249.2 L282.0,249.8 L282.8,249.6 L283.4,248.2 L284.2,248.1Z"/><path fill="#59406f" d="M269.6,247.0 L271.1,245.4 L271.4,244.4 L271.9,243.6 L272.7,243.4 L273.3,242.7 L275.7,242.3 L276.7,243.2 L277.4,244.5 L277.4,245.4 L277.9,246.1 L277.9,247.3 L278.8,247.0 L277.5,248.7 L276.2,250.7 L276.1,251.6 L275.4,252.7 L274.6,252.7 L272.3,251.8 L270.7,250.4 L270.1,249.3 L269.6,247.0Z"/><path fill="#59406f" d="M292.3,237.7 L291.9,235.9 L292.6,234.3 L292.4,233.3 L294.3,230.1 L294.5,227.8 L295.1,226.8 L296.5,226.9 L297.6,226.0 L297.9,225.0 L299.8,223.0 L300.2,221.9 L302.5,219.9 L303.9,219.0 L304.6,219.4 L306.3,218.9 L306.3,220.5 L306.9,221.9 L308.6,223.5 L308.9,225.0 L312.0,224.8 L312.3,227.0 L311.8,228.1 L310.6,228.8 L310.2,230.4 L309.4,231.0 L307.0,231.6 L305.8,231.7 L305.0,232.5 L303.7,232.6 L299.0,234.1 L299.1,235.9 L299.7,238.2 L297.8,237.8 L296.5,238.3 L295.6,239.3 L294.2,239.0 L293.6,238.1 L292.3,237.7Z"/><path fill="#59406f" d="M367.6,221.4 L367.2,222.1 L366.1,222.8 L364.9,223.4 L364.3,224.1 L364.1,225.1 L363.6,225.5 L362.9,225.4 L361.1,228.2 L360.3,228.5 L360.1,228.9 L359.7,231.0 L358.3,231.3 L356.9,231.9 L355.7,231.5 L354.0,231.4 L353.1,233.0 L352.4,235.0 L352.4,237.2 L351.1,237.8 L349.7,238.0 L348.5,240.3 L347.6,243.7 L347.3,242.9 L347.2,241.6 L346.2,241.1 L345.3,239.9 L345.1,238.9 L343.9,237.8 L344.0,236.8 L343.7,235.6 L343.7,233.1 L344.2,232.3 L344.9,228.6 L346.6,227.5 L346.9,226.5 L347.3,226.4 L347.8,226.8 L350.2,224.3 L350.9,222.6 L351.8,220.9 L351.5,219.9 L352.0,219.3 L353.8,218.4 L355.4,215.9 L356.2,211.7 L356.8,209.9 L357.9,208.6 L358.3,209.8 L359.6,211.1 L359.8,212.3 L359.7,213.8 L360.0,214.7 L360.7,215.2 L362.1,215.6 L363.2,216.2 L363.3,217.2 L364.6,218.0 L365.4,218.8 L366.0,220.3 L367.3,220.6 L367.6,221.4Z"/><path fill="#59406f" d="M352.4,237.2 L352.3,239.1 L351.8,241.1 L351.5,243.2 L351.3,246.0 L351.4,247.6 L351.1,248.9 L351.0,250.0 L350.8,251.1 L349.4,253.3 L348.4,255.3 L347.4,258.7 L347.4,261.0 L346.8,262.3 L345.5,264.3 L344.1,266.8 L343.3,266.7 L343.3,265.9 L342.1,266.4 L341.3,267.9 L340.7,267.9 L339.9,267.3 L339.2,268.1 L338.2,269.8 L336.6,267.5 L338.4,265.1 L337.6,263.5 L338.4,262.4 L340.0,261.4 L340.2,260.0 L341.3,260.9 L343.2,260.1 L344.0,258.3 L344.3,256.2 L344.1,254.0 L343.1,252.7 L344.0,248.8 L343.4,248.4 L341.8,249.5 L341.1,248.2 L341.3,246.8 L344.0,245.6 L345.8,245.5 L347.5,245.4 L347.6,243.7 L348.5,240.3 L349.7,238.0 L351.1,237.8 L352.4,237.2Z"/><path fill="#59406f" d="M337.2,248.7 L338.3,248.0 L339.7,247.8 L341.0,246.8 L341.3,246.8 L341.1,248.2 L341.8,249.5 L343.4,248.4 L344.0,248.8 L343.1,252.7 L344.1,254.0 L344.3,256.2 L344.0,258.3 L343.2,260.1 L341.3,260.9 L340.2,260.0 L340.0,261.4 L338.4,262.4 L337.6,263.5 L338.4,265.1 L336.6,267.5 L334.3,265.6 L332.9,263.8 L331.5,261.3 L331.6,260.3 L332.1,259.1 L332.7,256.7 L333.1,254.2 L333.9,253.7 L337.3,252.3 L337.2,248.7Z"/><path fill="#59406f" d="M333.4,250.2 L337.2,248.7 L337.3,252.3 L333.9,253.7 L333.1,254.2 L332.7,254.0 L333.4,250.2Z"/><path fill="#59406f" d="M371.4,257.6 L371.8,257.8 L372.3,257.8 L373.0,257.5 L373.6,257.6 L373.9,258.3 L373.8,260.4 L373.4,261.4 L372.7,264.0 L372.4,266.1 L371.8,267.4 L370.8,270.4 L371.2,270.5 L369.0,273.5 L366.7,276.6 L366.3,278.4 L365.2,279.7 L364.0,281.5 L363.6,282.6 L363.0,283.2 L361.1,286.5 L359.7,288.8 L359.1,289.3 L358.8,289.4 L357.1,290.4 L356.9,290.4 L357.0,290.2 L356.6,290.0 L355.6,290.6 L354.0,292.2 L353.4,291.3 L352.9,289.8 L354.1,285.5 L355.2,281.1 L357.0,280.0 L358.8,278.8 L358.8,277.9 L359.3,276.7 L359.3,275.6 L359.8,274.1 L359.8,273.4 L360.3,273.0 L360.2,273.8 L361.0,273.2 L362.0,272.7 L362.3,273.6 L363.5,273.0 L364.6,271.4 L364.6,272.6 L365.7,272.0 L365.9,272.8 L366.1,273.8 L367.2,272.9 L367.8,270.0 L367.3,270.8 L366.5,270.6 L366.3,270.4 L367.0,267.4 L367.9,263.8 L367.8,262.9 L368.5,260.7 L368.9,260.0 L370.9,257.8 L371.4,257.6Z"/><path fill="#59406f" d="M373.6,257.6 L374.7,256.9 L374.8,257.4 L374.9,258.3 L374.5,261.9 L373.6,264.4 L373.1,267.7 L373.5,267.2 L373.6,267.6 L373.5,269.1 L372.5,272.6 L371.9,273.7 L371.0,276.0 L370.8,275.2 L371.3,273.3 L371.9,271.7 L372.2,270.7 L371.9,270.5 L371.5,271.1 L371.2,270.5 L370.8,270.4 L371.8,267.4 L372.4,266.1 L372.7,264.0 L373.4,261.4 L373.8,260.4 L373.9,258.3 L373.6,257.6Z"/><path fill="#59406f" d="M374.5,261.9 L375.3,260.7 L376.4,259.9 L376.8,259.2 L377.5,258.2 L378.0,256.9 L378.6,256.2 L379.8,253.6 L380.8,250.9 L380.8,250.9 L380.8,250.9 L380.7,251.9 L380.0,254.9 L379.5,257.2 L378.4,261.6 L378.2,262.8 L377.3,265.2 L376.4,267.6 L375.3,270.2 L374.2,272.4 L372.7,275.2 L370.5,279.5 L369.9,280.5 L368.5,283.3 L367.8,284.4 L366.9,286.4 L366.6,287.8 L366.1,289.1 L365.8,289.9 L366.0,289.5 L364.8,292.1 L364.1,293.5 L364.1,293.6 L363.4,294.9 L362.5,296.3 L361.2,298.1 L359.2,300.9 L358.2,302.3 L357.8,303.3 L358.0,303.2 L357.1,304.5 L356.3,305.4 L356.8,304.4 L357.2,303.5 L357.6,302.7 L359.2,299.7 L359.8,298.2 L360.9,295.2 L363.4,291.0 L364.5,288.8 L364.8,288.4 L365.6,286.7 L365.7,286.1 L366.5,284.1 L367.4,281.9 L368.5,278.5 L368.2,278.3 L367.7,278.7 L367.6,278.3 L367.2,278.3 L366.1,279.3 L366.3,278.4 L366.7,276.6 L369.0,273.5 L371.2,270.5 L371.5,271.1 L371.9,270.5 L372.2,270.7 L371.9,271.7 L371.3,273.3 L370.8,275.2 L371.0,276.0 L371.9,273.7 L372.5,272.6 L373.5,269.1 L373.6,267.6 L373.5,267.2 L373.1,267.7 L373.6,264.4 L374.5,261.9Z"/><path fill="#59406f" d="M356.3,305.4 L355.4,306.7 L354.6,307.6 L354.6,307.0 L355.1,306.2 L355.9,305.0 L356.4,304.1 L356.9,303.6 L357.2,303.5 L356.8,304.4 L356.3,305.4Z"/><path fill="#59406f" d="M340.7,267.9 L339.8,268.9 L339.4,269.8 L339.3,271.1 L338.7,271.7 L338.2,269.8 L339.2,268.1 L339.9,267.3 L340.7,267.9Z"/><path fill="#59406f" d="M338.9,272.4 L339.8,271.6 L340.5,271.4 L341.3,270.7 L344.5,269.1 L347.6,267.5 L347.9,269.4 L348.3,270.8 L348.6,271.5 L349.2,272.6 L350.5,271.6 L351.2,270.9 L352.3,270.7 L352.6,269.8 L353.3,267.8 L354.5,267.0 L354.7,266.4 L355.6,265.8 L355.3,267.0 L357.6,265.5 L357.4,267.3 L357.6,268.2 L357.1,270.1 L356.9,271.8 L357.3,272.4 L356.6,275.8 L357.1,275.3 L357.9,274.9 L359.0,273.7 L359.8,273.4 L359.8,274.1 L359.3,275.6 L359.3,276.7 L358.8,277.9 L358.8,278.8 L357.0,280.0 L355.2,281.1 L354.1,285.5 L352.9,289.8 L353.4,291.3 L354.0,292.2 L350.5,295.3 L348.4,296.5 L346.3,297.6 L345.4,297.1 L342.8,298.6 L340.1,300.0 L337.3,301.4 L336.9,301.8 L336.0,301.2 L334.7,301.8 L333.3,302.8 L332.1,303.8 L332.3,302.2 L333.2,299.8 L334.6,297.0 L334.9,295.8 L336.2,293.1 L336.9,291.7 L338.5,289.4 L339.5,287.8 L340.1,285.7 L340.2,284.1 L339.7,283.5 L339.4,282.0 L339.1,280.6 L339.3,280.0 L340.1,278.5 L339.8,276.1 L339.6,274.4 L338.6,273.1 L338.9,272.4Z"/><path fill="#59406f" d="M372.7,240.6 L372.7,241.7 L373.0,242.1 L372.9,243.0 L372.6,243.9 L371.9,246.0 L371.3,247.5 L370.7,248.2 L370.9,244.7 L370.6,243.7 L371.5,243.1 L372.0,241.0 L372.7,240.6Z"/><path fill="#71323b" d="M350.9,129.3 L351.3,130.3 L350.7,130.3 L351.6,132.4 L352.0,132.5 L352.0,133.1 L352.4,133.9 L352.6,133.0 L353.3,134.1 L355.3,139.2 L354.8,138.6 L352.0,135.1 L352.0,135.1 L352.0,135.1 L351.7,133.8 L351.6,133.7 L351.1,132.1 L350.0,129.8 L349.7,128.9 L349.7,128.9 L350.0,128.5 L349.8,127.9 L350.0,127.6 L350.7,128.7 L350.9,129.3 L350.9,129.3Z"/><path fill="#71323b" d="M350.0,127.6 L349.8,127.9 L350.0,128.5 L349.7,128.9 L348.6,126.2 L347.8,123.7 L347.8,123.6 L348.3,123.3 L349.1,124.2 L349.3,125.8 L350.0,127.6Z"/><path fill="#59406f" d="M371.6,281.6 L372.4,279.8 L373.4,277.7 L373.9,276.6 L374.3,275.7 L375.4,273.0 L376.2,271.1 L376.5,270.1 L377.1,268.6 L377.9,266.2 L378.7,264.2 L379.4,262.2 L379.7,261.4 L380.2,260.1 L380.5,259.1 L380.7,258.5 L381.5,256.1 L382.4,253.3 L382.9,251.4 L383.2,250.4 L383.3,250.1 L383.8,248.3 L383.8,248.2 L383.8,248.1 L383.8,248.0 L383.9,247.9 L383.9,247.7 L383.9,247.6 L384.0,247.5 L384.0,247.4 L384.0,247.3 L384.1,247.2 L384.1,247.1 L384.1,246.9 L384.4,245.6 L384.9,243.9 L384.8,244.0 L384.0,247.3 L383.1,250.6 L382.2,253.9 L381.2,257.1 L380.2,260.3 L379.1,263.6 L377.9,266.8 L376.7,269.9 L375.4,273.1 L374.0,276.2 L372.7,279.3 L371.2,282.4 L371.6,281.6Z"/><path fill="#71323b" d="M352.6,133.0 L352.4,133.9 L352.0,133.1 L352.0,132.5 L351.6,132.4 L350.7,130.3 L351.3,130.3 L352.3,132.0 L352.6,133.0Z"/><path fill="#59406f" d="M257.9,233.6 L261.3,233.1 L261.9,232.2 L262.8,232.0 L264.1,232.6 L265.0,232.5 L266.0,231.8 L266.7,232.6 L265.4,233.5 L264.1,233.7 L262.8,233.2 L261.7,234.1 L261.1,234.2 L260.5,234.8 L257.7,235.1 L257.9,233.6Z"/><path fill="#59406f" d="M314.9,162.6 L311.9,157.4 L310.2,156.6 L309.9,155.9 L307.5,154.7 L306.3,152.5 L306.9,150.3 L306.3,147.6 L304.7,144.8 L304.4,143.1 L305.9,141.1 L307.4,140.9 L308.0,142.4 L309.1,140.6 L309.5,141.1 L309.3,143.0 L309.9,144.4 L310.9,144.9 L311.8,147.6 L311.2,149.7 L312.3,151.2 L313.3,150.8 L314.5,152.0 L315.4,152.2 L316.3,154.6 L315.7,155.8 L315.5,157.1 L314.6,158.9 L315.3,160.0 L315.7,161.4 L314.9,162.6Z"/><path fill="#59406f" d="M274.8,184.7 L274.7,184.0 L274.7,183.8 L273.8,180.0 L277.4,176.7 L279.8,175.6 L281.7,174.3 L282.2,172.4 L284.7,170.4 L284.2,168.1 L285.5,167.4 L286.2,166.0 L289.1,164.6 L289.2,163.2 L288.3,162.7 L286.5,159.6 L285.7,157.7 L284.2,156.0 L285.8,153.7 L288.0,152.4 L288.9,150.7 L290.7,149.2 L294.0,147.5 L297.3,146.0 L298.5,146.1 L299.9,144.2 L302.0,143.4 L303.1,143.8 L304.4,143.1 L304.7,144.8 L306.3,147.6 L306.9,150.3 L306.3,152.5 L307.5,154.7 L309.9,155.9 L310.2,156.6 L311.9,157.4 L314.9,162.6 L316.6,165.0 L317.3,166.4 L317.8,169.1 L318.5,170.5 L318.8,172.3 L319.6,174.2 L319.2,175.9 L321.2,177.6 L321.7,178.9 L323.0,180.4 L323.8,179.4 L325.9,180.1 L327.5,181.6 L324.7,186.2 L321.8,190.8 L319.3,195.2 L316.7,199.6 L313.6,202.2 L311.0,203.5 L310.5,201.4 L309.2,201.3 L307.5,200.9 L306.6,199.5 L301.6,197.3 L296.6,195.1 L291.5,192.7 L286.3,190.3 L280.6,187.5 L274.8,184.7Z"/><path fill="#71323b" d="M351.3,130.3 L350.9,129.3 L352.6,129.1 L352.4,124.0 L354.8,126.9 L354.9,127.5 L354.5,129.3 L354.1,131.2 L356.5,132.8 L356.5,133.7 L356.9,134.8 L356.5,136.1 L356.8,137.4 L356.9,138.7 L355.6,139.6 L355.3,139.2 L353.3,134.1 L352.6,133.0 L352.3,132.0 L351.3,130.3Z"/><path fill="#71323b" d="M372.9,133.7 L372.9,133.3 L373.3,134.0 L373.2,132.6 L373.3,131.6 L373.4,130.9 L372.5,128.2 L371.6,125.5 L370.7,123.0 L371.1,123.7 L372.3,125.7 L372.3,126.3 L373.2,128.2 L373.4,128.3 L373.7,129.5 L374.2,130.6 L374.8,132.1 L375.3,133.3 L375.5,134.1 L375.2,135.3 L374.7,136.6 L373.3,134.2 L372.9,133.7Z"/><path fill="#71323b" d="M372.1,133.2 L371.0,131.3 L370.3,129.5 L370.2,128.9 L370.8,129.4 L371.6,130.9 L372.4,132.8 L372.4,133.4 L372.1,133.2Z"/><path fill="#71323b" d="M363.3,122.5 L364.1,123.4 L364.5,124.1 L365.8,125.8 L365.6,126.7 L364.7,125.7 L364.2,126.5 L363.0,123.1 L363.3,122.5Z"/><path fill="#71323b" d="M354.8,126.9 L352.4,124.0 L352.3,121.3 L352.1,118.7 L350.1,115.1 L348.7,113.2 L348.5,112.0 L347.6,109.8 L347.5,109.0 L348.4,108.0 L349.1,108.3 L349.0,107.3 L351.6,109.7 L352.5,109.7 L353.6,111.1 L354.0,112.6 L355.4,114.9 L357.4,116.6 L358.9,116.6 L360.4,118.0 L361.6,120.1 L361.7,119.7 L362.6,121.1 L363.6,121.9 L363.3,122.5 L363.0,123.1 L364.2,126.5 L363.2,128.6 L360.8,127.5 L358.3,126.4 L356.1,126.2 L354.8,126.9Z"/><path fill="#71323b" d="M375.3,133.3 L374.8,132.1 L374.2,130.6 L373.7,129.5 L373.4,128.3 L373.2,128.2 L372.3,126.3 L372.3,125.7 L373.2,126.9 L373.6,127.2 L373.7,126.6 L373.8,126.4 L374.4,127.3 L374.8,127.9 L374.9,127.8 L375.2,128.4 L376.0,130.5 L376.4,131.5 L376.8,132.9 L377.7,135.3 L377.7,135.8 L378.0,136.7 L378.6,138.3 L379.4,140.1 L379.5,140.5 L379.6,141.1 L380.0,143.0 L380.5,144.5 L380.8,145.4 L380.8,146.2 L381.1,147.5 L381.5,148.6 L381.7,150.1 L381.6,150.5 L381.9,152.4 L381.9,153.2 L381.2,151.6 L379.4,147.9 L379.0,144.5 L378.5,141.1 L377.4,137.9 L376.2,134.6 L375.3,133.3Z"/><path fill="#71323b" d="M371.1,123.7 L370.7,123.0 L370.1,121.7 L370.3,121.8 L370.9,123.0 L371.1,123.7Z"/><path fill="#71323b" d="M304.2,41.1 L304.1,41.0 L304.1,41.0 L304.1,41.1 L304.1,41.1 L304.1,41.1 L304.2,41.1 L304.2,41.1 L304.2,41.1 L304.2,41.1 L304.2,41.1 L304.2,41.2 L304.3,41.2 L304.3,41.2 L304.2,41.1Z"/><path fill="#71323b" d="M368.8,112.8 L368.2,111.8 L369.5,114.6 L370.3,116.6 L371.0,118.8 L369.2,115.2 L367.9,112.1 L367.2,111.0 L367.2,111.2 L365.8,109.0 L365.5,109.0 L364.7,108.0 L364.0,107.2 L364.2,106.5 L363.6,104.9 L363.5,104.5 L363.1,103.7 L362.9,103.1 L361.5,100.5 L360.1,98.4 L358.8,96.3 L358.4,95.5 L357.8,94.7 L357.1,93.5 L357.0,93.3 L356.3,92.1 L355.3,90.8 L354.0,88.9 L353.1,87.6 L352.2,86.5 L351.5,85.5 L350.7,84.4 L350.0,83.6 L348.9,82.1 L348.0,81.1 L347.4,80.4 L346.2,78.8 L344.9,77.2 L343.7,75.8 L342.9,74.8 L342.2,74.0 L342.3,74.1 L344.9,77.1 L347.4,80.1 L349.9,83.2 L352.3,86.4 L354.6,89.6 L356.9,92.8 L359.1,96.1 L361.2,99.5 L363.3,102.8 L365.3,106.3 L367.2,109.7 L369.0,113.3 L368.8,112.8Z"/><path fill="#71323b" d="M348.0,82.8 L347.7,82.2 L347.7,81.8 L347.7,81.7 L346.7,80.3 L346.8,80.3 L345.7,79.0 L345.3,78.4 L345.0,77.9 L344.1,76.9 L343.1,75.7 L343.2,75.6 L343.8,76.4 L343.7,76.2 L345.4,78.1 L345.7,78.4 L345.1,77.5 L344.5,76.8 L343.2,75.2 L342.7,74.7 L341.8,73.6 L342.2,74.0 L342.9,74.8 L343.7,75.8 L344.9,77.2 L346.2,78.8 L347.4,80.4 L348.0,81.1 L348.9,82.1 L350.0,83.6 L350.7,84.4 L351.5,85.5 L352.2,86.5 L353.1,87.6 L354.0,88.9 L355.3,90.8 L356.3,92.1 L357.0,93.3 L357.1,93.5 L357.8,94.7 L358.4,95.5 L358.8,96.3 L360.1,98.4 L361.5,100.5 L362.9,103.1 L363.1,103.7 L363.5,104.5 L363.6,104.9 L364.2,106.5 L364.0,107.2 L362.2,103.8 L361.1,102.3 L361.0,102.8 L360.0,101.3 L358.6,99.8 L357.5,97.9 L357.4,98.1 L356.0,96.0 L353.5,92.6 L353.9,92.3 L353.4,91.1 L352.4,89.9 L351.8,88.6 L351.0,87.3 L349.3,85.3 L348.6,83.9 L347.8,82.9 L348.1,83.0 L348.0,82.8Z"/><path fill="#71323b" d="M347.7,81.8 L345.3,79.0 L344.0,77.6 L343.9,77.9 L342.9,76.7 L342.5,75.9 L341.0,74.2 L339.5,72.6 L338.2,70.7 L339.3,71.9 L339.7,72.3 L339.4,71.8 L340.3,72.9 L340.7,73.6 L341.9,74.9 L341.0,73.6 L340.8,73.0 L339.0,70.8 L340.6,72.4 L340.2,71.9 L340.1,71.7 L340.9,72.5 L341.8,73.6 L342.7,74.7 L343.2,75.2 L344.5,76.8 L345.1,77.5 L345.7,78.4 L345.4,78.1 L343.7,76.2 L343.8,76.4 L343.2,75.6 L343.1,75.7 L344.1,76.9 L345.0,77.9 L345.3,78.4 L345.7,79.0 L346.8,80.3 L346.7,80.3 L347.7,81.7 L347.7,81.8Z"/><path fill="#71323b" d="M335.2,67.8 L334.1,66.8 L333.3,65.8 L332.8,64.9 L331.5,63.6 L330.6,62.7 L330.3,62.1 L329.8,61.5 L328.3,60.0 L327.1,58.8 L327.3,59.0 L327.0,58.7 L327.1,58.8 L327.2,58.9 L327.3,58.9 L327.4,59.0 L327.5,59.1 L327.5,59.2 L327.6,59.2 L327.7,59.3 L327.8,59.4 L327.9,59.5 L328.0,59.5 L328.0,59.6 L330.3,61.7 L331.4,62.8 L332.9,64.3 L334.5,65.9 L335.2,66.7 L336.2,67.8 L338.0,69.7 L338.3,70.0 L339.0,70.8 L340.8,73.0 L341.0,73.6 L341.9,74.9 L340.7,73.6 L340.3,72.9 L339.4,71.8 L339.1,71.3 L336.6,68.5 L336.4,68.7 L337.4,69.9 L337.1,69.9 L335.2,67.7 L335.2,67.8Z"/><path fill="#71323b" d="M341.5,87.9 L340.8,86.7 L340.5,85.0 L341.1,84.9 L342.8,86.0 L342.7,85.3 L342.6,84.1 L341.5,83.1 L340.7,81.5 L339.2,79.4 L340.2,79.1 L341.9,80.7 L342.3,80.8 L341.9,79.5 L342.2,79.6 L344.2,81.3 L345.3,81.6 L346.0,81.9 L346.5,81.9 L346.7,81.4 L348.0,82.8 L348.1,83.0 L347.8,82.9 L348.6,83.9 L349.3,85.3 L351.0,87.3 L351.8,88.6 L352.4,89.9 L353.4,91.1 L353.9,92.3 L353.5,92.6 L351.9,90.7 L352.0,91.5 L350.5,90.7 L350.4,91.3 L349.5,91.3 L349.4,91.9 L349.8,92.8 L349.8,93.5 L351.0,95.7 L351.3,97.1 L349.9,95.6 L347.7,93.0 L347.0,93.0 L345.5,91.1 L345.4,91.7 L343.6,89.5 L344.2,89.1 L343.5,87.4 L342.2,86.8 L340.9,85.8 L341.4,87.2 L343.0,89.0 L341.5,87.9Z"/><path fill="#71323b" d="M363.6,121.9 L362.6,121.1 L361.7,119.7 L361.6,120.1 L360.4,118.0 L358.9,116.6 L357.4,116.6 L355.4,114.9 L354.0,112.6 L353.6,111.1 L352.5,109.7 L351.6,109.7 L349.0,107.3 L349.0,107.3 L347.1,105.9 L346.6,104.9 L344.1,102.4 L343.8,100.9 L344.7,101.7 L345.9,102.3 L346.4,101.9 L346.5,101.4 L345.4,98.3 L345.4,97.8 L346.1,98.1 L347.0,99.7 L348.2,100.3 L348.2,99.9 L349.8,101.4 L350.4,100.9 L351.6,101.3 L352.2,100.2 L351.8,97.8 L351.3,97.1 L351.0,95.7 L349.8,93.5 L349.8,92.8 L349.4,91.9 L349.5,91.3 L350.4,91.3 L350.5,90.7 L352.0,91.5 L351.9,90.7 L353.5,92.6 L356.0,96.0 L357.4,98.1 L357.5,97.9 L358.6,99.8 L360.0,101.3 L361.0,102.8 L361.1,102.3 L362.2,103.8 L364.0,107.2 L364.7,108.0 L365.5,109.0 L365.8,109.0 L367.2,111.2 L367.2,111.0 L367.9,112.1 L369.2,115.2 L371.0,118.8 L371.1,120.4 L371.0,121.1 L371.0,122.2 L369.2,119.5 L369.0,119.6 L369.3,121.0 L370.1,123.6 L369.5,124.2 L368.2,123.4 L367.7,123.8 L366.0,122.1 L363.7,119.4 L363.8,120.5 L363.1,120.4 L363.6,121.9Z"/><path fill="#71323b" d="M350.9,129.3 L350.9,129.3 L350.7,128.7 L350.0,127.6 L349.3,125.8 L349.1,124.2 L348.3,123.3 L347.8,123.6 L346.3,121.6 L345.8,120.3 L345.6,119.4 L345.4,118.5 L344.4,116.9 L345.1,117.1 L345.4,115.2 L346.2,115.1 L346.8,114.2 L346.8,112.0 L347.2,111.5 L347.6,109.8 L348.5,112.0 L348.7,113.2 L350.1,115.1 L352.1,118.7 L352.3,121.3 L352.4,124.0 L352.6,129.1 L350.9,129.3Z"/><path fill="#71323b" d="M346.5,101.4 L346.4,101.9 L345.1,100.9 L344.8,100.5 L344.6,101.0 L343.9,100.6 L343.8,100.9 L343.1,100.6 L342.2,100.8 L341.2,99.5 L340.4,98.8 L340.7,97.0 L341.3,97.4 L341.9,97.4 L342.3,98.2 L343.3,98.5 L343.8,99.6 L344.6,99.8 L345.1,99.7 L346.5,101.4Z"/><path fill="#71323b" d="M270.7,81.5 L270.1,79.9 L269.6,77.8 L267.4,75.0 L265.7,74.1 L262.7,71.2 L261.3,68.8 L262.3,68.4 L261.8,67.4 L260.7,66.8 L258.8,63.2 L257.1,60.6 L255.9,58.9 L256.6,58.5 L255.4,57.4 L257.2,56.9 L255.6,55.6 L255.9,55.3 L258.1,55.6 L260.9,56.2 L264.9,59.0 L266.2,59.5 L265.6,60.9 L266.7,62.8 L268.3,63.9 L269.0,66.3 L269.3,69.1 L271.9,72.5 L274.2,73.7 L276.5,74.4 L278.1,77.5 L277.6,78.6 L280.8,82.7 L282.2,85.3 L280.6,85.8 L281.5,88.1 L280.2,88.9 L277.9,86.7 L274.5,84.5 L270.7,81.5Z"/><path fill="#71323b" d="M294.4,77.1 L295.9,76.9 L296.6,77.4 L296.7,76.7 L298.1,76.6 L299.3,77.5 L299.8,78.3 L301.9,79.2 L302.7,79.3 L303.1,79.8 L304.1,79.7 L304.9,80.0 L305.2,80.8 L304.5,81.4 L304.5,81.7 L305.5,82.3 L307.3,83.6 L307.3,83.6 L306.7,84.4 L307.0,85.1 L308.1,86.3 L307.5,86.4 L306.8,87.3 L306.1,86.9 L306.1,87.6 L305.4,87.6 L304.7,88.1 L303.0,88.4 L301.8,89.0 L301.1,89.6 L301.1,90.7 L300.7,91.1 L299.7,90.1 L298.3,89.2 L298.5,88.2 L297.6,87.3 L296.5,86.6 L295.4,85.6 L296.4,84.9 L296.6,83.2 L295.5,81.8 L295.5,80.5 L294.3,79.5 L294.4,78.7 L294.4,77.1Z"/><path fill="#71323b" d="M307.3,83.6 L307.7,83.4 L307.3,82.6 L307.7,82.5 L308.2,81.5 L310.1,82.2 L310.4,82.9 L311.2,83.5 L311.9,83.0 L313.2,83.7 L313.6,84.1 L315.4,83.8 L315.5,82.8 L317.0,83.4 L317.3,82.8 L319.0,82.3 L319.7,82.9 L320.7,84.5 L322.2,85.5 L322.9,86.4 L322.5,87.5 L322.8,88.6 L323.8,89.6 L323.5,90.5 L323.8,91.9 L323.2,92.9 L323.4,94.6 L324.6,95.8 L324.4,95.9 L323.9,95.5 L323.5,95.7 L322.5,95.9 L322.8,96.7 L322.5,96.6 L320.5,97.3 L319.6,96.5 L319.1,97.6 L319.9,99.3 L320.7,101.8 L319.9,101.8 L319.8,102.6 L318.9,102.6 L319.0,102.1 L318.4,101.0 L318.0,100.0 L317.5,99.6 L317.6,99.2 L318.0,99.5 L318.6,99.0 L318.7,98.6 L318.3,98.5 L318.1,98.1 L317.2,97.8 L316.1,96.8 L315.4,96.8 L314.7,95.9 L313.7,95.6 L313.2,95.8 L311.8,95.7 L311.3,96.5 L311.4,97.0 L310.9,97.4 L311.2,98.2 L310.6,99.0 L310.5,99.7 L309.5,99.4 L308.7,99.9 L307.8,100.1 L307.7,101.0 L307.1,100.4 L305.9,100.1 L305.2,99.0 L305.0,98.1 L305.4,98.1 L304.1,97.1 L303.4,94.3 L303.7,93.7 L303.2,92.9 L300.7,91.1 L301.1,90.7 L301.1,89.6 L301.8,89.0 L303.0,88.4 L304.7,88.1 L305.4,87.6 L306.1,87.6 L306.1,86.9 L306.8,87.3 L307.5,86.4 L308.1,86.3 L307.0,85.1 L306.7,84.4 L307.3,83.6Z"/><path fill="#71323b" d="M295.4,85.6 L296.5,86.6 L297.6,87.3 L298.5,88.2 L298.3,89.2 L299.7,90.1 L300.7,91.1 L303.2,92.9 L303.7,93.7 L303.4,94.3 L304.1,97.1 L305.4,98.1 L305.0,98.1 L303.1,97.8 L302.5,98.7 L301.7,98.8 L301.4,99.8 L300.1,99.3 L299.8,99.9 L299.7,99.8 L298.1,98.9 L297.0,99.3 L296.2,98.5 L295.1,98.7 L295.4,99.5 L294.3,99.3 L293.8,98.6 L292.7,98.9 L291.4,98.4 L289.6,97.0 L289.0,96.1 L287.6,94.9 L286.4,94.2 L286.3,93.3 L284.9,92.2 L285.2,91.0 L286.2,88.9 L286.9,87.3 L288.4,87.0 L289.0,87.6 L290.2,87.0 L291.8,86.4 L293.7,85.1 L294.5,85.0 L295.4,85.6Z"/><path fill="#71323b" d="M299.9,104.8 L300.6,105.9 L299.8,106.4 L300.5,106.8 L301.3,108.8 L301.3,109.4 L300.1,110.1 L299.8,111.1 L298.4,111.5 L295.8,111.8 L294.8,111.0 L293.6,112.2 L293.7,112.8 L292.5,112.8 L291.7,113.1 L290.6,112.8 L290.4,112.1 L290.1,111.6 L290.5,111.2 L291.7,111.7 L291.5,110.9 L293.0,110.4 L293.7,109.4 L294.5,109.1 L295.3,109.5 L295.2,108.9 L293.8,107.3 L294.1,106.7 L293.7,105.2 L295.4,105.6 L295.4,104.1 L295.8,103.6 L297.4,103.9 L298.0,103.4 L299.0,103.6 L299.1,104.0 L299.9,104.8Z"/><path fill="#71323b" d="M305.9,100.1 L307.1,100.4 L307.7,101.0 L307.4,102.1 L308.2,104.2 L308.8,106.5 L308.2,107.6 L307.2,108.0 L306.7,109.3 L306.7,109.3 L306.5,110.0 L305.0,110.1 L303.1,109.5 L302.4,109.4 L301.5,108.7 L301.3,108.8 L300.5,106.8 L299.8,106.4 L300.6,105.9 L299.9,104.8 L301.1,105.1 L301.8,105.1 L302.7,104.2 L302.4,103.6 L302.9,103.2 L303.2,102.4 L303.4,102.5 L303.8,101.8 L303.6,101.0 L303.9,100.6 L305.8,100.6 L305.9,100.1Z"/><path fill="#71323b" d="M311.4,97.0 L311.3,96.5 L311.8,95.7 L313.2,95.8 L313.7,95.6 L314.7,95.9 L315.4,96.8 L316.1,96.8 L317.2,97.8 L318.1,98.1 L318.3,98.5 L318.7,98.6 L318.6,99.0 L318.0,99.5 L317.6,99.2 L317.5,99.6 L318.0,100.0 L318.4,101.0 L319.0,102.1 L318.9,102.6 L317.8,101.5 L317.0,100.4 L316.0,99.3 L314.1,98.3 L312.9,97.5 L311.9,97.0 L311.4,97.0Z"/><path fill="#71323b" d="M318.9,102.6 L319.8,102.6 L319.9,101.8 L320.7,101.8 L321.3,102.5 L321.3,103.5 L320.8,103.5 L323.0,106.9 L322.1,107.1 L320.6,106.8 L319.7,108.5 L319.7,109.6 L317.8,110.7 L316.5,111.0 L316.2,111.5 L315.0,110.7 L314.4,110.3 L314.4,109.7 L313.8,109.6 L313.9,110.4 L312.6,110.1 L311.7,109.1 L310.4,109.0 L309.6,108.2 L308.2,107.6 L308.8,106.5 L308.2,104.2 L307.4,102.1 L307.7,101.0 L307.8,100.1 L308.7,99.9 L309.5,99.4 L310.5,99.7 L310.6,99.0 L311.2,98.2 L310.9,97.4 L311.4,97.0 L311.9,97.0 L312.9,97.5 L314.1,98.3 L316.0,99.3 L317.0,100.4 L317.8,101.5 L318.9,102.6Z"/><path fill="#71323b" d="M294.3,79.5 L295.5,80.5 L295.5,81.8 L296.6,83.2 L296.4,84.9 L295.4,85.6 L294.5,85.0 L293.7,85.1 L293.0,84.6 L292.5,83.8 L291.7,83.8 L290.2,84.1 L288.1,82.2 L288.5,80.8 L290.3,79.8 L291.0,78.9 L291.6,79.3 L292.3,79.1 L294.3,79.5Z"/><path fill="#71323b" d="M290.4,74.9 L291.4,75.1 L292.7,76.1 L294.4,77.1 L294.4,78.7 L294.3,79.5 L292.3,79.1 L291.6,79.3 L291.0,78.9 L290.3,79.8 L288.5,80.8 L288.1,82.2 L286.4,80.5 L285.4,78.7 L285.5,77.4 L288.0,78.5 L288.8,78.0 L287.1,76.1 L287.4,75.2 L288.1,75.2 L289.7,75.4 L290.4,74.9Z"/><path fill="#71323b" d="M286.0,70.2 L286.0,70.2 L286.5,70.5 L287.4,72.1 L290.0,73.9 L290.4,74.9 L289.7,75.4 L288.1,75.2 L287.4,75.2 L287.1,76.1 L285.8,74.8 L285.7,75.3 L284.3,74.9 L282.8,73.7 L283.3,72.3 L284.0,71.2 L285.2,70.9 L286.0,70.2 L286.0,70.2Z"/><path fill="#71323b" d="M284.9,92.2 L286.3,93.3 L286.4,94.2 L287.6,94.9 L289.0,96.1 L289.6,97.0 L291.4,98.4 L291.0,98.9 L290.4,98.8 L290.5,99.5 L289.8,100.5 L289.8,101.4 L289.2,102.4 L290.0,103.1 L290.9,104.1 L292.1,104.4 L293.7,105.2 L294.1,106.7 L293.8,107.3 L295.2,108.9 L295.3,109.5 L294.5,109.1 L293.7,109.4 L293.0,110.4 L291.5,110.9 L291.7,111.7 L290.5,111.2 L290.1,111.6 L287.8,111.5 L287.9,112.2 L286.5,112.7 L285.5,110.7 L285.1,108.5 L282.5,108.8 L281.3,108.4 L280.7,107.2 L280.0,106.7 L279.0,104.8 L277.0,102.0 L277.9,101.7 L277.6,100.5 L276.4,98.0 L275.5,97.2 L275.4,96.5 L276.5,95.9 L277.2,96.4 L277.3,94.7 L276.2,93.9 L275.1,92.4 L276.4,92.3 L277.0,91.6 L277.8,92.6 L279.6,92.6 L280.2,93.5 L281.2,92.4 L281.4,91.4 L283.7,91.7 L284.9,92.2Z"/><path fill="#71323b" d="M315.0,110.7 L316.2,111.5 L316.5,111.0 L317.8,110.7 L319.7,109.6 L319.7,108.5 L320.6,106.8 L322.1,107.1 L323.0,106.9 L323.3,108.4 L324.3,110.6 L325.8,111.9 L324.5,112.3 L324.0,114.1 L324.9,115.4 L324.0,116.5 L322.4,116.2 L321.9,117.7 L320.9,118.3 L319.6,116.5 L318.3,116.1 L318.3,115.5 L317.9,115.3 L317.5,114.3 L317.4,113.1 L316.0,112.4 L315.1,111.5 L315.0,110.7Z"/><path fill="#71323b" d="M336.0,132.0 L336.3,132.9 L334.5,134.6 L334.3,134.1 L332.3,134.8 L331.8,133.4 L333.1,133.8 L334.1,132.9 L335.2,132.3 L335.5,132.9 L336.0,132.0Z"/><path fill="#71323b" d="M320.9,118.3 L321.9,117.7 L322.4,116.2 L324.0,116.5 L324.9,115.4 L324.0,114.1 L325.1,114.3 L325.9,116.3 L325.8,116.8 L325.0,117.3 L324.2,117.5 L323.1,119.4 L325.1,120.3 L324.7,121.2 L324.0,121.7 L322.3,120.8 L322.5,121.5 L323.8,123.0 L325.4,123.8 L325.2,124.8 L326.8,125.6 L328.0,125.9 L329.0,127.5 L327.3,127.6 L328.6,128.8 L327.8,129.7 L329.9,131.9 L328.9,132.5 L327.0,132.0 L325.2,130.1 L323.8,128.4 L322.4,127.4 L320.7,126.3 L320.1,125.5 L319.9,123.7 L319.4,122.8 L319.6,122.1 L319.2,121.3 L319.9,120.5 L320.1,119.6 L320.8,119.1 L320.7,118.5 L320.9,118.3Z"/><path fill="#71323b" d="M349.0,107.3 L349.1,108.3 L348.4,108.0 L347.5,109.0 L347.6,109.8 L347.2,111.5 L346.8,112.0 L346.8,114.2 L346.2,115.1 L345.4,115.2 L345.1,117.1 L344.4,116.9 L345.4,118.5 L345.6,119.4 L345.8,120.3 L344.6,119.4 L344.3,118.0 L343.9,118.9 L342.7,119.2 L343.1,121.4 L341.8,123.3 L340.0,122.7 L338.8,123.7 L339.3,125.1 L338.7,126.1 L336.6,125.6 L335.4,126.8 L332.9,124.6 L331.0,123.8 L330.2,121.2 L328.5,120.4 L328.0,116.8 L329.7,115.2 L328.7,112.8 L331.0,111.3 L330.8,108.4 L331.3,106.6 L332.7,104.9 L335.6,105.0 L337.5,104.5 L338.0,103.0 L338.7,102.3 L338.3,99.8 L338.8,98.6 L340.4,98.8 L341.2,99.5 L342.2,100.8 L343.1,100.6 L343.8,100.9 L344.1,102.4 L346.6,104.9 L347.1,105.9 L349.0,107.3 L349.0,107.3Z"/><path fill="#71323b" d="M324.0,114.1 L324.5,112.3 L325.8,111.9 L326.7,112.8 L328.3,112.8 L328.6,113.6 L327.3,114.9 L327.4,116.1 L327.5,118.4 L326.2,117.4 L325.8,116.8 L325.9,116.3 L325.1,114.3 L324.0,114.1Z"/><path fill="#71323b" d="M319.2,121.3 L319.6,122.1 L319.4,122.8 L319.9,123.7 L320.1,125.5 L319.7,125.5 L319.3,124.9 L317.9,124.4 L317.0,123.1 L315.9,121.2 L315.5,120.2 L315.0,119.9 L315.0,119.9 L314.3,119.1 L314.0,117.3 L314.5,117.8 L314.7,117.3 L315.5,117.9 L316.0,118.0 L316.8,118.9 L316.8,118.9 L317.2,120.0 L318.2,121.0 L319.2,121.3Z"/><path fill="#71323b" d="M302.4,109.4 L303.1,109.5 L305.0,110.1 L306.5,110.0 L306.7,109.3 L307.8,110.1 L308.8,110.7 L309.0,112.0 L307.9,111.7 L307.0,112.3 L305.4,112.6 L304.8,113.0 L304.9,113.7 L303.9,113.4 L304.4,114.7 L305.9,115.6 L306.8,116.3 L308.2,116.9 L309.1,117.2 L310.4,118.1 L312.4,118.4 L312.6,119.0 L312.6,119.0 L310.5,118.7 L309.0,118.2 L307.1,118.1 L304.5,116.7 L304.7,116.3 L303.3,115.5 L302.6,114.6 L301.4,114.6 L301.7,116.1 L300.6,115.4 L300.0,114.4 L300.1,114.3 L301.2,113.9 L301.2,113.3 L302.0,113.5 L302.6,113.2 L302.1,112.5 L302.4,111.9 L301.8,110.8 L302.4,109.4Z"/><path fill="#71323b" d="M290.1,111.6 L290.4,112.1 L290.6,112.8 L291.7,113.1 L292.5,112.8 L293.1,114.0 L292.7,114.7 L291.3,114.9 L291.6,116.2 L290.8,116.6 L290.3,116.3 L289.9,117.6 L289.1,118.0 L288.1,117.7 L286.8,116.7 L286.2,117.4 L285.5,116.1 L285.9,114.1 L285.4,113.4 L286.3,113.4 L286.5,112.7 L287.9,112.2 L287.8,111.5 L290.1,111.6Z"/><path fill="#71323b" d="M280.0,106.7 L280.7,107.2 L281.3,108.4 L280.9,108.6 L280.4,108.5 L279.6,106.9 L280.0,106.7Z"/><path fill="#71323b" d="M279.0,104.8 L280.0,106.7 L279.6,106.9 L280.4,108.5 L278.2,107.8 L277.5,108.3 L275.6,107.4 L274.2,106.5 L273.4,106.7 L272.6,105.9 L273.6,104.9 L273.6,104.9 L273.6,104.9 L274.9,104.7 L276.0,103.6 L277.8,104.4 L279.0,104.8Z"/><path fill="#71323b" d="M275.5,97.2 L276.4,98.0 L277.6,100.5 L277.9,101.7 L277.0,102.0 L279.0,104.8 L277.8,104.4 L276.0,103.6 L274.9,104.7 L273.6,104.9 L273.6,104.9 L274.0,103.8 L272.9,99.4 L274.2,97.6 L275.5,97.2Z"/><path fill="#71323b" d="M261.9,138.8 L262.5,137.8 L263.2,137.2 L264.3,138.6 L265.6,138.3 L265.8,137.8 L267.1,137.7 L268.3,139.1 L267.5,140.1 L268.3,142.5 L268.1,143.1 L268.5,144.6 L267.6,145.0 L269.1,146.7 L269.1,148.9 L270.2,149.6 L270.1,150.6 L269.6,151.9 L270.1,152.9 L269.4,153.9 L268.0,153.8 L266.9,154.4 L266.5,151.8 L265.8,149.9 L264.6,149.9 L263.7,148.8 L263.3,146.7 L263.9,145.4 L263.7,144.1 L263.6,142.1 L263.2,140.8 L262.4,139.8 L261.9,138.8Z"/><path fill="#71323b" d="M270.1,152.9 L269.6,151.9 L270.1,150.6 L270.2,149.6 L269.1,148.9 L269.1,146.7 L267.6,145.0 L268.5,144.6 L268.1,143.1 L268.3,142.5 L267.5,140.1 L268.3,139.1 L267.1,137.7 L265.8,137.8 L265.6,138.3 L264.3,138.6 L263.2,137.2 L262.5,137.8 L261.9,138.8 L261.4,136.6 L260.0,135.4 L262.4,132.6 L265.2,132.6 L268.0,131.9 L270.4,131.9 L272.0,131.3 L275.4,130.5 L276.6,131.4 L280.9,131.7 L281.4,130.9 L284.2,131.5 L286.3,130.4 L287.2,132.1 L286.2,134.7 L283.9,136.1 L284.1,137.2 L283.6,139.3 L283.7,142.0 L285.2,143.5 L284.5,145.2 L284.8,147.3 L283.4,148.4 L282.7,151.3 L279.8,152.1 L277.6,152.6 L276.5,154.0 L276.0,155.4 L274.8,155.4 L273.6,154.6 L272.4,152.9 L270.1,152.9Z"/><path fill="#71323b" d="M254.0,102.4 L255.2,104.3 L255.0,107.1 L252.5,109.5 L249.7,109.6 L250.0,106.4 L247.9,103.7 L249.3,101.0 L250.0,99.5 L251.1,100.9 L251.4,102.4 L252.4,102.1 L254.0,102.4Z"/><path fill="#71323b" d="M325.9,57.7 L324.7,56.6 L322.0,54.4 L319.1,52.0 L318.1,51.2 L313.5,47.7 L312.1,46.6 L312.0,46.5 L311.8,46.4 L311.6,46.2 L311.5,46.1 L311.3,46.0 L311.1,45.9 L310.9,45.8 L310.8,45.6 L310.6,45.5 L310.4,45.4 L310.3,45.3 L310.1,45.1 L308.3,43.9 L307.1,43.1 L304.8,41.5 L304.2,41.1 L304.3,41.2 L307.8,43.5 L311.2,45.9 L314.6,48.4 L317.9,51.0 L321.2,53.7 L324.4,56.4 L327.5,59.2 L330.6,62.0 L333.6,64.9 L336.6,67.9 L339.5,71.0 L342.3,74.1 L342.2,74.0 L341.8,73.6 L340.9,72.5 L340.1,71.7 L340.2,71.9 L340.6,72.4 L339.0,70.8 L338.3,70.0 L338.0,69.7 L336.2,67.8 L335.2,66.7 L334.5,65.9 L332.9,64.3 L331.4,62.8 L330.3,61.7 L328.0,59.6 L327.9,59.5 L327.8,59.4 L327.7,59.3 L327.6,59.2 L327.5,59.2 L327.4,59.1 L327.3,59.0 L327.2,58.9 L327.1,58.8 L327.0,58.7 L326.9,58.6 L326.8,58.5 L325.9,57.7Z"/><path fill="#71323b" d="M292.5,112.8 L293.7,112.8 L293.6,112.2 L294.8,111.0 L295.8,111.8 L298.4,111.5 L299.1,112.9 L300.2,113.9 L298.8,114.1 L298.1,115.7 L299.1,117.0 L299.4,117.9 L300.8,119.1 L303.1,119.8 L305.3,121.7 L308.5,123.1 L309.7,122.5 L310.4,122.9 L310.3,123.7 L312.4,124.0 L314.0,124.3 L316.2,125.0 L316.7,125.4 L317.0,126.6 L315.4,125.8 L313.7,126.0 L314.2,128.2 L315.9,128.7 L316.6,130.3 L316.0,130.8 L316.5,133.8 L316.0,134.3 L315.5,133.4 L315.0,131.7 L315.0,130.9 L313.4,129.6 L312.1,128.4 L311.2,128.4 L310.0,127.4 L308.7,127.4 L307.3,126.5 L306.0,126.9 L303.9,126.2 L301.3,125.1 L299.2,123.9 L297.1,121.3 L296.1,121.3 L294.2,121.0 L293.6,121.7 L293.3,123.4 L292.7,123.9 L292.2,122.6 L291.1,122.6 L289.4,120.5 L289.5,119.4 L288.4,118.5 L288.1,117.7 L289.1,118.0 L289.9,117.6 L290.3,116.3 L290.8,116.6 L291.6,116.2 L291.3,114.9 L292.7,114.7 L293.1,114.0 L292.5,112.8Z"/><path fill="#71323b" d="M314.1,134.4 L315.2,133.5 L315.8,136.1 L316.6,136.9 L317.0,138.6 L315.1,138.2 L314.1,138.3 L310.8,137.9 L310.3,136.3 L312.5,135.6 L314.1,134.4Z"/><path fill="#71323b" d="M299.2,131.1 L299.7,129.9 L301.8,131.5 L303.5,135.5 L302.6,135.6 L302.3,136.9 L301.3,136.4 L299.4,132.9 L298.2,131.4 L299.2,131.1Z"/><path fill="#71323b" d="M277.0,91.6 L276.4,92.3 L275.1,92.4 L273.5,91.2 L271.6,88.7 L271.3,87.9 L271.1,87.0 L272.1,86.4 L272.0,85.5 L272.5,84.4 L273.4,85.7 L273.7,86.6 L274.4,87.3 L275.4,87.3 L275.8,88.4 L275.2,88.3 L275.7,90.5 L277.0,91.6Z"/><path fill="#71323b" d="M277.9,87.4 L279.4,88.4 L280.2,90.8 L277.7,90.0 L276.7,89.0 L277.9,87.4Z"/><path fill="#71323b" d="M254.0,102.4 L252.4,102.1 L251.4,102.4 L251.1,100.9 L250.0,99.5 L251.4,99.0 L254.0,100.3 L254.0,102.4Z"/><path fill="#71323b" d="M259.9,102.4 L259.9,102.4 L259.3,100.7 L257.3,99.3 L257.3,99.3 L255.0,99.3 L254.3,98.7 L254.3,97.3 L253.3,96.7 L253.1,98.2 L251.7,95.6 L250.2,94.5 L249.4,91.6 L249.4,89.2 L250.7,89.1 L252.4,88.4 L252.4,91.6 L253.7,90.9 L255.4,90.5 L256.2,92.7 L256.2,95.4 L257.9,95.2 L258.1,95.4 L261.3,98.2 L262.7,98.3 L265.4,101.1 L266.5,102.0 L268.7,101.9 L269.5,103.7 L269.1,104.8 L270.6,106.0 L269.9,107.9 L267.6,108.6 L265.0,110.2 L263.9,109.9 L263.3,111.5 L261.5,111.6 L260.7,113.0 L259.4,112.7 L260.8,109.0 L262.1,108.0 L262.0,108.0 L259.0,108.3 L258.0,107.3 L259.5,105.9 L257.8,104.7 L257.2,102.8 L259.9,102.4Z"/><path fill="#71323b" d="M226.6,72.2 L227.0,73.8 L229.1,75.2 L228.2,77.4 L226.6,78.5 L224.9,79.7 L223.9,80.3 L221.9,80.1 L219.8,79.9 L217.7,79.7 L218.8,78.5 L217.1,78.0 L215.4,77.5 L217.8,76.8 L217.5,76.1 L216.0,75.9 L214.5,75.8 L215.1,74.1 L216.9,73.5 L219.5,75.0 L221.0,73.4 L222.9,73.9 L224.4,72.3 L226.6,72.2Z"/><path fill="#71323b" d="M339.9,94.0 L340.1,93.8 L341.7,94.5 L341.9,94.2 L341.4,93.5 L340.7,91.9 L342.0,92.6 L343.7,93.7 L343.9,93.3 L344.5,93.6 L344.5,94.7 L346.1,96.8 L346.8,97.8 L347.2,98.8 L348.2,99.9 L348.2,100.3 L347.0,99.7 L346.1,98.1 L345.4,97.8 L345.4,98.3 L346.5,101.4 L345.1,99.7 L344.6,99.8 L343.8,99.6 L343.3,98.5 L342.3,98.2 L341.9,97.4 L341.3,97.4 L340.7,97.0 L340.4,96.3 L341.3,96.2 L341.7,95.8 L341.5,95.4 L340.1,94.6 L339.9,94.0Z"/><path fill="#71323b" d="M346.4,101.9 L345.9,102.3 L344.7,101.7 L343.8,100.9 L343.9,100.6 L344.6,101.0 L344.8,100.5 L345.1,100.9 L346.4,101.9Z"/><path fill="#71323b" d="M333.2,96.7 L333.1,96.3 L333.9,95.9 L335.1,94.8 L336.9,94.6 L337.4,94.9 L337.3,93.9 L338.1,93.5 L339.2,94.1 L339.9,94.0 L340.1,94.6 L341.5,95.4 L341.7,95.8 L341.3,96.2 L340.4,96.3 L340.7,97.0 L340.4,98.8 L338.8,98.6 L338.3,99.8 L337.5,98.6 L335.9,97.2 L334.7,96.9 L334.1,97.1 L333.2,96.7Z"/><path fill="#71323b" d="M298.4,111.5 L299.8,111.1 L300.1,110.1 L301.3,109.4 L301.3,108.8 L301.5,108.7 L302.4,109.4 L301.8,110.8 L302.4,111.9 L302.1,112.5 L302.6,113.2 L302.0,113.5 L301.2,113.3 L301.2,113.9 L300.1,114.3 L300.2,113.9 L299.1,112.9 L298.4,111.5Z"/><path fill="#71323b" d="M260.8,51.9 L262.7,53.2 L265.3,53.6 L266.9,55.3 L270.7,56.7 L272.6,58.6 L275.2,59.5 L276.7,60.9 L279.5,61.3 L280.6,62.5 L281.6,64.2 L282.5,66.1 L283.4,68.0 L283.4,68.0 L283.4,68.0 L282.2,69.3 L281.7,71.1 L280.8,72.6 L279.0,71.7 L277.3,71.6 L275.1,69.4 L272.5,67.7 L271.5,66.3 L270.7,64.5 L270.2,62.9 L269.6,61.2 L269.5,60.5 L268.3,59.7 L266.2,59.5 L264.9,59.0 L260.9,56.2 L258.1,55.6 L255.9,55.3 L255.7,54.6 L257.7,55.0 L258.4,54.4 L259.7,54.4 L259.1,53.2 L257.4,51.7 L257.3,50.5 L259.1,50.6 L260.8,51.9Z"/><path fill="#71323b" d="M305.0,98.1 L305.2,99.0 L305.9,100.1 L305.8,100.6 L303.9,100.6 L303.6,101.0 L303.8,101.8 L303.4,102.5 L303.2,102.4 L302.9,103.2 L302.4,103.6 L302.7,104.2 L301.8,105.1 L301.1,105.1 L299.9,104.8 L299.1,104.0 L299.0,103.6 L298.7,102.9 L299.3,102.6 L299.6,102.1 L299.4,101.8 L299.6,101.6 L299.2,100.9 L299.4,100.6 L299.3,100.1 L299.7,99.8 L299.8,99.9 L300.1,99.3 L301.4,99.8 L301.7,98.8 L302.5,98.7 L303.1,97.8 L305.0,98.1Z"/><path fill="#71323b" d="M291.4,98.4 L292.7,98.9 L293.8,98.6 L294.3,99.3 L295.4,99.5 L295.1,98.7 L296.2,98.5 L297.0,99.3 L298.1,98.9 L299.7,99.8 L299.3,100.1 L299.4,100.6 L299.2,100.9 L299.6,101.6 L299.4,101.8 L299.6,102.1 L299.3,102.6 L298.7,102.9 L299.0,103.6 L298.0,103.4 L297.4,103.9 L295.8,103.6 L295.4,104.1 L295.4,105.6 L293.7,105.2 L292.1,104.4 L290.9,104.1 L290.0,103.1 L289.2,102.4 L289.8,101.4 L289.8,100.5 L290.5,99.5 L290.4,98.8 L291.0,98.9 L291.4,98.4Z"/><path fill="#59406f" d="M374.4,181.9 L374.0,180.8 L373.2,175.8 L372.7,173.7 L372.7,172.4 L373.3,170.9 L373.2,168.6 L374.8,171.3 L375.9,173.7 L376.8,174.4 L378.6,175.5 L379.5,176.5 L380.3,177.5 L380.8,178.1 L381.4,178.3 L381.3,179.5 L381.0,179.8 L380.5,179.3 L379.8,178.0 L379.2,177.7 L378.7,177.0 L377.7,176.9 L377.1,177.8 L376.7,177.5 L376.4,178.9 L375.5,178.4 L375.7,181.0 L374.4,181.9Z"/><path fill="#59406f" d="M129.8,328.7 L130.9,330.2 L131.4,333.3 L134.5,334.2 L135.6,334.0 L137.6,334.9 L138.3,335.7 L139.0,337.8 L139.5,338.7 L140.6,339.0 L141.6,338.8 L142.7,339.3 L142.9,340.5 L142.8,341.8 L142.5,342.9 L142.5,344.7 L140.4,345.9 L138.3,345.9 L135.1,345.0 L132.2,344.0 L134.1,341.3 L133.4,340.2 L130.4,338.9 L126.6,336.6 L124.3,335.8 L118.3,331.0 L118.7,328.5 L118.5,327.2 L119.4,325.4 L124.1,325.7 L126.8,326.2 L129.7,327.9 L129.8,328.7Z"/><path fill="#71323b" d="M379.4,147.9 L381.2,151.6 L381.9,153.2 L382.1,154.9 L382.5,156.5 L382.8,157.5 L383.0,160.1 L383.0,163.6 L383.2,166.9 L383.1,167.7 L383.0,167.9 L383.0,169.9 L382.9,171.3 L382.5,172.6 L382.4,173.1 L382.5,174.2 L382.4,174.8 L382.5,175.8 L382.2,176.4 L382.1,177.2 L381.7,178.0 L381.1,176.6 L380.7,174.9 L380.3,174.2 L379.6,172.3 L379.1,171.4 L379.2,171.0 L378.7,169.8 L378.6,169.1 L378.2,167.8 L378.2,166.3 L377.7,165.2 L377.4,163.4 L377.9,163.6 L378.0,163.0 L378.6,161.4 L378.8,161.5 L379.4,160.5 L379.5,159.8 L380.0,160.5 L380.0,159.4 L379.3,155.4 L379.1,152.8 L379.3,150.4 L379.4,147.9Z"/><path fill="#71323b" d="M355.6,139.6 L356.9,138.7 L356.8,137.4 L356.5,136.1 L356.9,134.8 L356.5,133.7 L356.5,132.8 L354.1,131.2 L354.5,129.3 L354.9,127.5 L354.8,126.9 L356.1,126.2 L358.3,126.4 L360.8,127.5 L363.2,128.6 L364.2,126.5 L364.7,125.7 L365.6,126.7 L365.8,125.8 L367.3,127.7 L367.8,127.7 L368.3,128.4 L369.1,128.7 L369.8,129.8 L370.2,130.8 L370.7,131.6 L371.2,132.0 L371.7,132.7 L372.1,133.2 L372.4,133.4 L372.4,132.8 L372.9,133.7 L373.3,134.2 L374.7,136.6 L375.2,135.3 L375.5,134.1 L375.3,133.3 L376.2,134.6 L377.4,137.9 L378.5,141.1 L379.0,144.5 L379.4,147.9 L379.3,150.4 L379.1,152.8 L379.3,155.4 L380.0,159.4 L380.0,160.5 L379.5,159.8 L379.4,160.5 L378.8,161.5 L378.6,161.4 L378.0,163.0 L377.9,163.6 L377.4,163.4 L377.7,165.2 L378.2,166.3 L378.2,167.8 L377.7,166.7 L377.2,166.2 L376.8,165.2 L376.1,164.8 L374.8,163.0 L373.8,160.9 L372.5,159.8 L371.9,159.9 L370.3,157.9 L369.4,156.0 L368.7,154.2 L366.8,151.7 L365.9,151.1 L365.2,151.2 L364.1,149.9 L363.9,149.2 L362.9,148.0 L362.3,147.7 L360.9,146.1 L359.2,144.5 L357.7,143.1 L357.2,143.7 L356.5,141.9 L356.1,140.9 L355.6,139.6Z"/><path fill="#71323b" d="M343.8,125.8 L343.8,125.7 L343.6,124.9 L344.3,124.1 L344.6,122.3 L344.8,124.2 L345.2,124.7 L345.0,124.7 L345.0,125.1 L344.8,125.2 L344.8,125.4 L344.6,125.1 L344.4,125.0 L344.2,125.2 L344.1,125.7 L343.8,125.8Z"/><path fill="#71323b" d="M343.8,125.8 L344.1,125.7 L344.2,125.2 L344.4,125.0 L344.6,125.1 L344.8,125.4 L344.8,125.2 L345.0,125.1 L345.0,124.7 L345.2,124.7 L345.3,124.9 L345.0,127.1 L344.3,127.2 L343.4,126.4 L343.8,125.8Z"/><path fill="#59406f" d="M284.2,156.0 L285.7,157.7 L286.5,159.6 L288.3,162.7 L289.2,163.2 L289.1,164.6 L286.2,166.0 L285.5,167.4 L284.2,168.1 L284.7,170.4 L282.2,172.4 L281.7,174.3 L279.8,175.6 L277.4,176.7 L273.8,180.0 L274.7,183.8 L274.3,183.9 L274.7,185.6 L273.1,186.1 L272.3,187.0 L271.1,187.2 L270.1,187.0 L267.9,187.8 L267.4,190.5 L266.6,190.9 L266.0,195.2 L262.7,199.4 L262.4,204.1 L261.4,205.7 L261.2,207.0 L257.9,207.6 L254.6,208.2 L254.6,208.2 L254.6,206.7 L255.6,205.6 L256.3,203.8 L256.0,202.7 L256.7,200.2 L258.0,197.9 L258.9,197.2 L259.3,195.2 L259.1,193.4 L259.8,191.3 L261.5,189.8 L262.7,186.1 L262.7,186.1 L263.9,184.6 L266.3,183.8 L268.0,181.2 L269.1,180.1 L270.7,176.9 L269.2,173.0 L269.5,170.1 L269.4,168.3 L270.5,165.8 L272.6,163.8 L274.1,162.1 L274.7,158.4 L274.9,156.3 L276.6,155.9 L278.5,156.9 L280.6,156.1 L283.2,156.2 L284.2,156.0Z"/><path fill="#59406f" d="M367.4,158.7 L365.4,161.1 L363.2,163.5 L360.9,165.8 L358.4,168.1 L356.5,169.7 L354.6,171.2 L352.6,172.7 L350.5,167.1 L348.3,161.6 L346.0,156.2 L343.6,150.9 L342.0,148.9 L341.5,146.8 L340.6,145.7 L340.4,143.9 L342.2,142.5 L343.9,142.2 L345.6,142.0 L346.5,142.0 L346.9,140.2 L347.0,138.9 L347.9,137.7 L348.9,137.3 L350.0,138.4 L349.7,137.2 L351.0,137.0 L351.9,136.3 L352.0,135.1 L352.0,135.1 L354.8,138.6 L355.3,139.2 L355.6,140.7 L356.6,143.1 L357.0,144.9 L357.0,145.7 L356.2,145.1 L355.1,144.4 L352.2,141.0 L352.2,141.4 L354.2,144.0 L356.4,146.2 L359.3,149.8 L360.5,151.0 L361.6,152.3 L363.9,154.4 L363.9,155.2 L364.8,157.1 L367.0,158.3 L367.4,158.7Z"/><path fill="#59406f" d="M352.6,172.7 L354.6,178.8 L352.8,180.1 L353.2,181.4 L349.0,180.7 L344.5,179.9 L340.0,179.0 L335.2,178.1 L333.8,180.8 L332.8,182.7 L331.1,181.5 L327.5,181.6 L325.9,180.1 L323.8,179.4 L323.0,180.4 L321.7,178.9 L321.2,177.6 L319.2,175.9 L319.6,174.2 L318.8,172.3 L318.5,170.5 L317.8,169.1 L317.3,166.4 L316.6,165.0 L314.9,162.6 L315.7,161.4 L315.3,160.0 L314.6,158.9 L315.5,157.1 L315.7,155.8 L316.3,154.6 L315.4,152.2 L318.1,152.2 L318.7,151.6 L320.5,151.3 L323.5,151.5 L325.6,153.8 L327.4,153.5 L330.4,153.4 L332.9,153.9 L333.4,152.6 L333.5,150.8 L332.1,148.7 L331.9,147.0 L332.3,144.9 L333.2,143.8 L335.5,143.1 L336.7,144.0 L337.3,143.7 L338.0,143.8 L339.6,143.2 L340.4,143.9 L340.6,145.7 L341.5,146.8 L342.0,148.9 L343.6,150.9 L346.0,156.2 L348.3,161.6 L350.5,167.1 L352.6,172.7Z"/><path fill="#59406f" d="M386.7,186.0 L386.6,192.5 L386.4,198.9 L385.6,200.8 L385.2,204.2 L384.7,205.1 L384.6,206.4 L384.1,207.4 L383.7,206.9 L383.0,209.4 L382.8,211.1 L382.2,211.7 L382.0,211.7 L381.8,212.1 L381.5,212.5 L380.0,211.6 L379.3,212.5 L378.8,212.0 L378.7,210.2 L378.1,210.4 L377.0,207.9 L376.4,207.8 L376.1,206.8 L375.3,206.0 L374.5,206.5 L374.7,204.4 L375.3,203.6 L375.3,202.5 L374.9,199.8 L374.6,196.2 L375.0,194.7 L374.9,193.3 L374.9,190.5 L375.2,188.2 L374.9,184.7 L374.4,181.9 L375.7,181.0 L375.5,178.4 L376.4,178.9 L376.7,177.5 L377.1,177.8 L377.7,176.9 L378.7,177.0 L379.2,177.7 L379.8,178.0 L380.5,179.3 L381.0,179.8 L381.0,181.6 L381.1,183.4 L381.3,184.2 L381.5,185.0 L381.9,184.3 L382.1,183.8 L382.3,184.1 L382.4,185.4 L383.0,186.6 L383.5,187.5 L383.9,188.1 L385.2,187.6 L386.3,187.2 L386.7,186.0Z"/><path fill="#59406f" d="M381.0,179.8 L381.3,179.5 L381.4,178.3 L381.7,178.9 L382.0,180.2 L381.8,181.7 L382.2,181.9 L382.3,184.1 L382.1,183.8 L381.9,184.3 L381.5,185.0 L381.3,184.2 L381.1,183.4 L381.0,181.6 L381.0,179.8Z"/><path fill="#59406f" d="M385.2,174.2 L385.2,174.2 L385.2,174.3 L385.5,175.5 L386.1,178.5 L386.4,180.1 L386.5,182.5 L386.7,186.0 L386.3,187.2 L385.2,187.6 L383.9,188.1 L383.5,187.5 L383.0,186.6 L382.4,185.4 L382.3,184.1 L382.2,181.9 L382.6,182.1 L383.0,183.0 L383.5,183.7 L383.8,183.0 L384.2,181.0 L384.6,179.1 L384.8,177.0 L385.0,176.1 L385.0,175.1 L385.2,174.2 L385.2,174.2Z"/><path fill="#59406f" d="M377.2,231.8 L376.0,233.2 L374.7,234.6 L373.2,236.0 L372.7,236.8 L371.9,238.5 L371.6,238.5 L371.6,236.2 L371.9,234.8 L372.0,232.3 L372.3,230.6 L372.8,228.6 L373.3,227.3 L373.7,225.8 L373.1,225.9 L373.0,222.3 L373.0,222.3 L373.5,220.9 L374.4,220.8 L375.4,219.0 L376.3,218.1 L376.9,215.9 L377.6,217.4 L377.8,218.8 L378.5,221.7 L378.1,224.4 L377.6,227.0 L377.3,228.6 L377.2,231.8Z"/><path fill="#59406f" d="M372.7,236.8 L373.2,238.0 L373.1,239.8 L372.7,240.6 L372.7,240.6 L372.0,241.0 L371.5,243.1 L370.6,243.7 L370.8,241.9 L371.0,241.5 L371.1,239.7 L371.6,238.5 L371.9,238.5 L372.7,236.8Z"/><path fill="#71323b" d="M312.4,118.4 L310.4,118.1 L309.1,117.2 L308.2,116.9 L306.8,116.3 L305.9,115.6 L304.4,114.7 L303.9,113.4 L304.9,113.7 L304.8,113.0 L305.4,112.6 L307.0,112.3 L307.9,111.7 L309.0,112.0 L309.0,112.0 L309.5,111.7 L309.9,113.1 L311.3,113.7 L312.0,115.1 L311.8,115.5 L311.7,115.9 L311.6,116.8 L312.4,118.4Z"/><path fill="#71323b" d="M318.3,116.1 L319.6,116.5 L320.9,118.3 L320.7,118.5 L320.8,119.1 L320.1,119.6 L319.9,120.5 L319.2,121.3 L318.2,121.0 L317.2,120.0 L316.8,118.9 L316.8,118.9 L316.9,118.8 L316.6,118.2 L317.2,117.3 L317.4,117.0 L317.7,116.5 L318.3,116.1Z"/><path fill="#71323b" d="M306.7,109.3 L306.7,109.3 L307.2,108.0 L308.2,107.6 L309.6,108.2 L310.4,109.0 L311.7,109.1 L312.6,110.1 L313.9,110.4 L313.8,109.6 L314.4,109.7 L314.4,110.3 L315.0,110.7 L315.1,111.5 L316.0,112.4 L317.4,113.1 L317.5,114.3 L317.9,115.3 L318.3,115.5 L318.3,116.1 L317.7,116.5 L317.4,117.0 L317.2,116.8 L317.1,116.4 L316.8,115.6 L316.7,115.7 L316.1,115.4 L315.7,115.4 L315.3,115.1 L314.9,115.1 L314.4,114.8 L314.3,115.1 L314.7,116.1 L314.5,116.5 L314.5,116.2 L313.6,116.0 L312.9,116.0 L312.5,115.7 L311.8,115.5 L312.0,115.1 L311.3,113.7 L309.9,113.1 L309.5,111.7 L309.0,112.0 L309.0,112.0 L308.8,110.7 L307.8,110.1 L306.7,109.3Z"/><path fill="#71323b" d="M314.7,117.3 L314.5,117.8 L314.0,117.3 L314.3,119.1 L315.0,119.9 L314.5,119.8 L313.6,119.2 L312.6,119.0 L312.4,118.4 L311.6,116.8 L311.7,115.9 L311.8,115.5 L312.5,115.7 L312.9,116.0 L313.6,116.0 L314.5,116.2 L314.5,116.5 L314.7,117.3Z"/><path fill="#71323b" d="M316.8,118.9 L316.0,118.0 L315.5,117.9 L314.7,117.3 L314.5,116.5 L314.7,116.1 L314.3,115.1 L314.4,114.8 L314.9,115.1 L315.3,115.1 L315.7,115.4 L316.1,115.4 L316.7,115.7 L316.8,115.6 L317.1,116.4 L317.2,116.8 L317.4,117.0 L317.2,117.3 L316.6,118.2 L316.9,118.8 L316.8,118.9Z"/><path fill="#8e762a" d="M116.2,238.3 L117.9,238.3 L118.5,238.5 L118.2,240.9 L115.7,240.7 L115.2,240.3 L116.1,239.6 L116.2,238.3Z"/><path fill="#59406f" d="M373.0,222.3 L371.7,221.4 L371.2,220.4 L370.5,221.7 L369.8,222.1 L369.5,222.9 L368.8,223.1 L367.6,221.4 L367.3,220.6 L366.0,220.3 L365.4,218.8 L364.6,218.0 L363.3,217.2 L363.2,216.2 L362.1,215.6 L360.8,215.2 L361.3,214.5 L361.8,213.5 L361.8,210.5 L362.0,208.7 L363.1,207.4 L363.5,208.1 L364.6,209.2 L365.1,209.2 L365.6,208.2 L366.7,207.4 L367.0,207.9 L368.4,206.6 L368.4,206.0 L369.0,204.8 L369.0,203.7 L369.4,202.6 L370.9,203.4 L371.5,202.4 L371.8,199.6 L372.1,197.2 L371.7,195.5 L371.2,194.9 L371.9,194.0 L371.8,193.2 L372.4,192.8 L372.8,195.2 L373.3,197.3 L374.2,197.8 L374.5,198.7 L374.7,200.2 L374.9,200.1 L375.3,202.5 L375.3,203.6 L374.7,204.4 L374.5,206.5 L375.3,206.0 L376.1,206.8 L376.4,207.8 L377.0,207.9 L378.1,210.4 L377.5,213.3 L376.9,215.9 L376.3,218.1 L375.4,219.0 L374.4,220.8 L373.5,220.9 L373.0,222.3Z"/><rect x="373.5" y="244.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="96.1" y="64.3" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="60.7" y="120.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="321.5" y="58.4" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="338.1" y="74.4" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="123.5" y="357.1" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="356.6" y="252.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="384.3" y="192.9" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="378.2" y="220.2" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="362.6" y="184.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="344.0" y="197.9" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="88.5" y="201.6" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="93.4" y="204.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="225.0" y="34.9" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="343.4" y="313.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="36.4" y="156.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="140.0" y="352.6" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="150.2" y="314.2" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="109.6" y="313.2" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="74.3" y="284.6" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="81.6" y="248.6" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="60.7" y="226.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="56.3" y="220.2" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="53.9" y="208.3" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="51.6" y="201.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="47.9" y="201.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="46.6" y="194.1" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="101.4" y="246.4" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="275.3" y="115.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="66.8" y="260.7" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="102.9" y="208.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="75.7" y="200.3" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="77.0" y="189.1" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="358.9" y="286.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="348.0" y="300.7" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="334.8" y="310.3" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="260.7" y="226.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="298.9" y="207.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="267.7" y="203.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="310.6" y="232.4" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="324.7" y="199.9" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="324.6" y="228.4" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="338.2" y="228.1" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="307.8" y="235.7" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="302.0" y="239.6" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="289.2" y="243.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="277.1" y="238.7" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="260.5" y="235.4" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="277.7" y="250.2" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="270.9" y="244.4" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="300.1" y="225.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="352.5" y="221.9" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="344.5" y="249.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="335.0" y="255.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="357.9" y="274.6" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="369.3" y="264.7" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="366.2" y="277.6" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="347.1" y="278.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="368.8" y="241.3" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="349.1" y="131.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="346.0" y="123.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="348.5" y="128.3" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="257.0" y="231.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="306.3" y="148.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="294.6" y="174.1" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="350.8" y="129.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="370.2" y="126.2" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="368.3" y="128.1" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="361.4" y="122.3" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="352.2" y="117.4" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="344.1" y="84.4" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="357.5" y="106.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="346.2" y="116.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="340.5" y="97.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="264.5" y="68.7" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="297.0" y="79.9" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="311.3" y="89.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="292.0" y="90.6" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="294.5" y="103.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="301.5" y="102.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="312.8" y="95.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="310.3" y="101.6" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="290.3" y="79.4" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="286.4" y="75.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="283.5" y="70.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="281.4" y="97.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="318.0" y="109.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="320.4" y="122.6" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="336.9" y="110.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="314.0" y="118.1" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="301.6" y="112.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="286.2" y="111.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="274.1" y="103.2" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="272.7" y="98.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="262.7" y="142.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="273.1" y="139.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="248.6" y="101.0" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="300.4" y="120.4" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="270.8" y="85.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="257.9" y="96.6" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="341.3" y="94.1" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="334.8" y="92.9" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="297.5" y="108.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="268.1" y="56.6" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="299.2" y="98.3" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="291.8" y="98.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="372.6" y="174.1" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="126.9" y="332.3" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="378.2" y="160.2" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="367.3" y="139.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="341.6" y="123.3" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="267.6" y="178.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="349.8" y="150.1" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="331.7" y="164.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="377.0" y="191.2" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="382.0" y="180.1" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="372.5" y="223.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="369.1" y="236.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="306.6" y="112.5" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="315.6" y="115.4" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="310.1" y="109.3" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="313.0" y="113.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="114.3" y="236.2" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/><rect x="366.1" y="207.8" width="6" height="6" fill="#080808" stroke="#999" stroke-width=".45"/></g><circle cx="200" cy="200" r="190" fill="url(#c17-earth-shade)"/></svg><div class="c17-control-glass"></div><button class="c17-control-nav right" aria-label="Exit">×</button><button class="c17-control-scanner" aria-label="Simulated species scanner"><span class="c17-control-sweep" aria-hidden="true"></span></button><div class="c17-control-result" role="status"></div><div class="c17-control-lock" role="status" hidden>${veshMarkup("LOCKED")}</div>`;
  document.body.appendChild(panel);
  panel.showModal();
  const scanner = panel.querySelector('.c17-control-scanner'), result = panel.querySelector('.c17-control-result');
  const lock = panel.querySelector('.c17-control-lock');
  let timer, state = 'idle', attempts = 0;
  const later = (fn, ms) => { clearTimeout(timer); timer = setTimeout(fn, ms); };
  const setStage = stage => { state = stage; scanner.dataset.stage = stage; };
  const idle = () => { setStage('idle'); result.textContent = ''; };
  const lockdown = () => {
    setStage('locked'); scanner.disabled = true; result.textContent = '';
    panel.classList.add('c17-control-shutdown');
    later(() => { panel.classList.add('c17-control-locked'); lock.hidden = false; panel.querySelector('.c17-control-nav').focus(); }, 650);
  };
  const press = () => {
    if (state !== 'idle') return;
    attempts++; setStage('reading');
    later(() => {
      setStage('denied'); result.innerHTML = 'ACCESS DENIED<small>SPECIES NOT RECOGNIZED</small>';
      later(attempts >= 3 ? lockdown : idle, 1100);
    }, 780);
  };
  scanner.addEventListener('pointerdown', e => { if (e.isPrimary && e.button === 0) press(); });
  scanner.addEventListener('click', e => { if (e.detail === 0) press(); });
  const close = () => {clearTimeout(timer); document.removeEventListener('keydown',escape); if (panel.open) panel.close(); panel.remove();};
  const escape = e=>{if(e.key==='Escape')close();};
  panel.oncancel = event => { event.preventDefault(); close(); };
  panel.querySelector('.c17-control-nav').onclick=close; document.addEventListener('keydown',escape); idle();
}

function syncTawnyaDossierToVisibleScreen() {
  if (!tawnyaProfileOverlay || !tawnyaProfileOverlay.isConnected) return;
  const viewport = window.visualViewport;
  // Native pinch magnifies a stable document. Do not resize/reflow the
  // dossier into the shrinking visual viewport or chase its pan offsets.
  if (viewport && Math.abs(viewport.scale - 1) > 0.01) return;
  const width = document.documentElement.clientWidth || window.innerWidth;
  const height = window.innerHeight;
  if (tawnyaProfileOverlay.style.width === `${width}px` &&
      tawnyaProfileOverlay.style.height === `${height}px`) return;
  tawnyaProfileOverlay.style.setProperty("left", "0px", "important");
  tawnyaProfileOverlay.style.setProperty("top", "0px", "important");
  tawnyaProfileOverlay.style.setProperty("right", "auto", "important");
  tawnyaProfileOverlay.style.setProperty("bottom", "auto", "important");
  tawnyaProfileOverlay.style.setProperty("width", `${width}px`, "important");
  tawnyaProfileOverlay.style.setProperty("height", `${height}px`, "important");
}

function openTawnyaProfile() {
  const overlay = ensureTawnyaProfileOverlay();
  syncTawnyaDossierToVisibleScreen();
  overlay.classList.add("open");
  // Measure the six visible friend slots after the profile becomes visible.
  requestAnimationFrame(() => {
    const strip = overlay.querySelector('.c17-friends-swipe');
    if (strip) strip.style.setProperty('--c17-friends-viewport-width', `${strip.clientWidth}px`);
  });
  overlay.setAttribute("aria-hidden", "false");
  document.documentElement.classList.add("tawnya-dossier-open");
  document.body.classList.add("tawnya-dossier-open");
  overlay.scrollTop = 0;

  if (!overlay.dataset.viewportSyncBound) {
    overlay.dataset.viewportSyncBound = "true";
    window.addEventListener("resize", syncTawnyaDossierToVisibleScreen, { passive: true });
    window.addEventListener("orientationchange", syncTawnyaDossierToVisibleScreen, { passive: true });

  }
}

function retireTawnyaHeart() {
  if (!tawnyaRevealNode || !tawnyaRevealNode.isConnected) return;

  tawnyaRetired = true;
  window.clearTimeout(tawnyaHoldTimer);
  tawnyaHoldTimer = null;
  tawnyaHoldPointerId = null;

  const image = tawnyaRevealNode.querySelector("img");
  if (image) {
    // The dossier closes back onto the plain cracked frozen heart.
    // LMT is already a transparent PNG, so assign it directly instead of
    // routing the return state through a canvas conversion that can briefly
    // expose a broken-image box on mobile Safari.
    image.dataset.c17RequestedAsset = FROZEN_STORY_HEART_ASSET;
    image.onerror = () => { image.onerror = null; image.src = "heart.grey.PNG"; };
    image.src = FROZEN_STORY_HEART_ASSET;
    image.removeAttribute("srcset");
    image.alt = "";
    image.style.setProperty("opacity", "1", "important");
    image.style.setProperty("visibility", "visible", "important");
    image.style.setProperty("filter", "none", "important");
    image.style.setProperty("clip-path", "none", "important");
    image.style.setProperty("transform", "none", "important");
  }

  tawnyaRevealNode.classList.remove(
    "tawnya-holding",
    "tawnya-thawed",
    "tawnya-rewriting"
  );
  tawnyaRevealNode.classList.add("tawnya-retired", "tawnya-complete");
  tawnyaRevealNode.setAttribute("aria-label", "frozen cracked heart");
  tawnyaRevealNode.disabled = true;
  tawnyaRevealNode.style.setProperty("pointer-events", "none", "important");
}

// Vesh English Edition: exact spelling, one approved glyph per English letter.
// SH/TH/ZH are reserved separate signs; never silently combine English pairs.
function veshMarkup(value, className = "") {
  const glyphs = veshMarkup.glyphs || (veshMarkup.glyphs = {"A":["M19 150 C22 113 37 57 68 34 C84 22 92 40 76 52 C62 63 44 58 38 76 M34 111 Q59 102 81 108",[]],"E":["M17 111 C34 120 73 125 83 103 C93 80 67 79 56 94 C48 106 49 126 62 140 C71 150 83 154 88 153",[]],"I":["M66 27 C39 60 78 80 56 108 C40 126 25 134 24 155 M39 68 Q51 63 62 63",[]],"L":["M28 29 C50 48 79 58 77 87 C75 109 58 116 55 143 C54 158 62 166 72 168 M42 83 Q58 83 67 76",[]],"Q":["M53 8 C62 39 77 82 66 108 C60 123 45 130 45 140 C44 153 55 167 63 180 M32 98 Q54 120 78 135",[[47,86]]],"SH":["M16 145 C28 129 59 112 70 90 C85 59 57 44 49 69 C43 89 56 111 83 120 M24 51 Q32 48 39 49",[]],"TH":["M75 58 C83 88 54 127 23 120 C10 116 15 99 30 96 M50 81 Q71 87 87 73",[[22,59],[22,73]]],"B":["M27 28 C37 60 73 69 72 97 C71 126 39 143 18 127 M19 82 Q46 88 67 77",[]],"C":["M19 112 C31 89 60 99 75 78 C89 58 65 40 49 55 C37 68 50 83 61 79 M27 132 Q43 130 50 121",[]],"D":["M29 157 C42 126 71 112 76 80 C81 45 55 16 36 30 C16 46 37 71 55 63",[]],"F":["M21 64 C44 86 79 80 80 57 C81 37 59 40 57 65 C55 98 46 131 28 153",[]],"G":["M18 116 C30 124 51 119 62 104 C78 82 70 61 54 62 C35 63 35 84 48 87 C65 92 82 73 85 57",[]],"H":["M25 29 C19 69 34 93 55 91 C80 88 81 60 68 56 C54 53 51 86 57 140",[]],"J":["M24 34 C48 29 64 51 61 79 C59 104 35 116 39 142 C42 160 61 162 78 150 M19 94 Q34 93 42 84",[]],"K":["M68 32 C43 45 29 77 32 104 C35 131 62 145 83 130 M18 112 Q39 113 54 101",[]],"M":["M14 102 C34 73 68 74 85 102 M30 60 C26 93 40 125 67 138",[]],"N":["M17 132 C34 111 25 69 40 62 C57 54 45 112 62 121 C72 127 81 113 87 100",[]],"O":["M50 86 A17 17 0 1 0 50 120 A17 17 0 1 0 50 86 M50 52 V154",[]],"P":["M30 27 C52 48 63 76 51 103 C42 124 26 144 25 163 M12 83 Q45 98 87 76 M14 103 Q47 123 87 100",[]],"R":["M18 72 C41 87 75 76 77 57 M51 79 C48 100 26 105 29 124 C33 147 65 149 83 130",[]],"S":["M17 110 C23 90 44 82 60 91 C81 104 65 127 51 114 C36 99 60 67 79 54",[]],"T":["M24 51 C46 41 76 53 75 79 C74 104 50 127 23 120 C10 116 15 99 30 96 M50 81 Q71 87 87 73",[[22,72]]],"U":["M71 45 C60 79 20 97 25 123 C29 145 54 140 51 120 C47 95 25 72 33 49",[]],"V":["M18 51 C23 76 49 88 67 105 C83 122 67 147 47 137",[[71,53]]],"W":["M16 118 C36 109 73 91 82 63 C91 33 55 36 51 61 C47 86 61 103 85 108 L70 128",[]],"X":["M30 30 C20 60 35 80 60 95 C85 110 85 138 66 152",[[32,105],[79,88]]],"Y":["M25 34 C39 57 67 62 74 82 C81 104 58 121 40 110 C22 97 39 81 51 94 C66 112 56 143 38 158",[[78,131]]],"Z":["M18 61 C40 38 79 50 70 74 C63 93 28 100 29 121 C30 138 60 146 83 130 M37 94 Q53 98 64 94",[]],"ZH":["M18 61 C40 38 79 50 70 74 C63 93 28 100 29 121 C30 138 60 146 83 130 M37 94 Q53 98 64 94",[[78,91]]]});
  const escape = text => String(text).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const words = String(value).split(/\s+/).filter(Boolean).map(word => {
    const marks = [...word].map((character, index) => {
      const form = glyphs[character.toUpperCase()];
      if (!form) return `<text x="${index * 96 + 30}" y="145" fill="currentColor" stroke="none" font-family="monospace" font-size="60">${escape(character)}</text>`;
      const [path, dots] = form;
      return `<g transform="translate(${index * 96} 0)" data-vesh-letter="${character.toUpperCase()}"><path d="${path}"/>${dots.map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="currentColor" stroke="none"/>`).join("")}</g>`;
    }).join("");
    const width = [...word].length * 96;
    return `<svg class="c17-vesh-word" viewBox="0 0 ${width} 195" style="width:${width / 195 * 1.8}em" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="butt" stroke-linejoin="round">${marks}</svg>`;
  }).join(" ");
  return `<span class="c17-vesh ${escape(className)}" lang="en" data-script="vesh" role="img" aria-label="${escape(value)}">${words}</span>`;
}

function pothSelfDoodleMarkup() {
  return `<svg viewBox="0 -260 1136 1640" role="img" aria-label="POTH self-doodle smoking a pre-roll, red smoke curling upward" class="poth-self-doodle"><defs><clipPath id="pothHeadCrop"><rect x="0" y="0" width="1136" height="890"/></clipPath><filter id="pothDeepInk"><feFlood flood-color="#a52e36"/><feComposite in2="SourceAlpha" operator="in"/></filter></defs><image width="1136" height="1380" href="T.Snail.PothDoodle.PNG" clip-path="url(#pothHeadCrop)" filter="url(#pothDeepInk)"/><g fill="none" stroke="#a52e36" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M242 855 L906 803 L851 1269 L214 1362 Z M246 866 L894 815 M211 1351 L868 1255"/><path d="M551 737 L647 707 L651 720 L557 749 Z M638 712 L643 721"/><path d="M650 707 C765 645 588 573 716 509 S856 384 762 301 S831 198 816 128 C803 74 731 73 781 19 S865 -53 812 -83 M657 704 C788 618 653 581 742 518 S882 384 796 296 S865 195 840 126"/><path d="M813 -83 C876 -117 823 -203 747 -172 C687 -238 607 -195 572 -164 C480 -199 409 -167 439 -113 C346 -65 443 -23 525 -46 C580 10 658 -9 694 -41 C771 -7 851 -34 813 -83 M799 -94 C840 -148 766 -194 716 -164 C663 -221 570 -154 538 -165 C454 -188 417 -98 493 -93 C418 -34 568 -25 589 -62 C624 -6 735 -49 710 -76 C824 -19 882 -92 799 -94 M459 -91 C553 -152 715 -120 792 -94 M490 -130 C586 -181 748 -128 798 -62 M493 -54 C571 -111 693 -154 782 -136 M556 -169 C546 -94 653 -32 736 -60"/></g></svg>`;
}

function pothWorkInProgressMarkup() {
  return `<section class="poth-wip" aria-label="Poth’s unfinished email and working notes">
    <header class="poth-work-head"><span>INTERNAL CORRESPONDENCE</span><b>WORKING COPY</b><small>GRIEVANCE GENERATOR / REV. 0.3</small></header>
    <div class="poth-draft"><small>[SENDER IDENTITY — UNASSIGNED]</small><p>Fuck you, Tawnya.</p><p>Don’t call me. Don’t message me—<span class="poth-caret" aria-hidden="true">▏</span></p><span class="poth-red poth-human-note">MAKE THIS SOUND HUMAN.<br><small>Unfortunately.</small></span></div>
    <section class="poth-notes"><h3>POTH — WORKING NOTES</h3>
      <p>Why is this person angry? Establish grievance before adding more profanity.</p>
      <p class="poth-red poth-grievance">“She knows what she did.”<br><small>I still need to decide what she did.</small></p>
      <p>Supervisor requested “a believable antagonist.” Supervisor supplied no believable instructions.</p>
      <div class="poth-margin-row"><figure class="poth-boss-doodle"><svg viewBox="0 0 240 180" role="img" aria-label="Red pen caricature of Biffe with an enormous head and a tiny penis-shaped clipboard"><g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M56 15 Q24 16 25 52 Q18 89 65 93 Q109 96 108 57 Q113 19 70 14 M32 29 l-12 -8 m23 1 l-1 -14 m23 9 l10 -10 M49 48 l10 2 m19 -2 l10 -3 M61 65 q12 7 23 -2 M65 94 l-3 39 -24 29 m24 -29 l27 30 m-27 -50 l-24 15 m28 -17 l55 19 M44 166 l-16 0 m63 0 l12 0 M132 127 l0 -22 q0 -10 6 -10 q6 0 6 10 l0 22 m-12 0 q-10 -7 -11 1 q-1 8 10 8 q6 0 7 -5 q2 9 10 5 q10 -5 0 -10 M133 108 l9 0 M128 142 l34 6"/></g><text x="117" y="72" fill="currentColor" font-size="16" font-family="PothNotes, cursive" transform="rotate(-7 117 72)">VISIONARY.</text><path d="M148 78 q-12 2 -22 -10 m0 0 1 9 m-1 -9 8 3" fill="none" stroke="currentColor" stroke-width="2"/></svg><figcaption class="poth-red">Enormous head.<br>Tiny fucking brief.</figcaption></figure>
      <div class="poth-break-note poth-red"><s>BREAK: 7 MINUTES.</s><p>TIME IS A LOCAL<br>CONSTRUCT.</p><small>essential containment<br>maintenance</small></div></div>
      <div class="poth-alien-note poth-red"><p>${veshMarkup("Biffe thinks: work is sacred. I need a break.")}</p></div>
      <p class="poth-red poth-opinion"><span aria-hidden="true">☐</span> Remove personal opinions before submission.</p>
      <p class="poth-release">DO NOT RELEASE. SUBJECT CAN READ.</p>
    </section>
    <footer class="poth-work-footer"><figure class="poth-stall-doodle">${pothSelfDoodleMarkup()}</figure>
      <p class="poth-personal-quote poth-red">${veshMarkup("In the world so deep with color, my mind can think of only one.")}</p>
      <div class="poth-birthday"><img src="T.Snail.PP.HappyBirthday.PNG" alt="November 2, 2026, in Poth’s numerals … Happy Birthday" decoding="async"></div>
    </footer>
  </section>`;
}

function parcelPossumEmailMarkup() {
  const escapeHtml = value => String(value || "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  // Prices are fictional inventory values, stored in cents. The original art
  // deliberately has no numeric price and never contributes zero to a total.
  const items = [
    ["Thongs", "Barely There™ Economy Thongs — Bulk Case", "Why pay more? You’re selling them anyway.", 499],
    ["Gum", "Watermelon Chewing Gum — 3-Pack", "For a mouth with a lot to answer for.", 75],
    ["Picks", "Folding Lockout Multitool", "For when opportunity doesn’t knock.", 2500],
    ["Deck", "Custom Blind Skate Deck", "A little bedtime mischief. Supervision was apparently optional.", 15000],
    ["Bulbs", "Ordinary Light Bulbs — 6-Pack", "Six chances to have a bright idea. No pressure.", 99],
    ["Slippers", "Dorothy’s Slip-Ons (Procured)", "Previous owner unavailable for comment.", 350000000],
    ["DTWT", "DTWT — Do the Wrong Things", "Original owner still seems to be looking for them. Hot / Do not wear in Brockton.", 32000],
    ["smoke", "Smoke Detector", "Finally, someone in this apartment with boundaries.", 200],
    ["Alibi", "Premium Alibi Planner", "A busy woman needs somewhere to keep the stories straight.", 4999],
    ["ILYD", "i love you daddy", "Artist: Little Known. One of a kind. Framed.", null],
    ["Rags", "UTC Under-the-Counter Tampons — 24-Pack", "Twenty-four opportunities to tell someone you’re fine.", 300],
    ["Brady", "Tom Brady’s Game-Worn Jersey", "He doesn’t even know we have it.", 50000000],
    ["Paint", "Ninja Paint — Lifetime Supply", "For when the family resemblance needs a little help.", 1299],
    ["Gravity", "Prototype Gravity Bong", "One small pull for mankind. There goes your fucking afternoon.", 75000],
    ["Mice", "Georgia’s Best — Live Feeder Mice", "Please have someone home to sign. Preferably someone with a pulse.", 500],
    ["Wonka", "Wonka — Guaranteed Golden Ticket", "Financial planning, with chocolate.", 2500000],
    ["Bongo", "Baby Raccoon — Bongo", "House-trained. Just not your house.", 80000]
  ];
  const money = cents => (cents / 100).toLocaleString('en-US', {style:'currency', currency:'USD'});
  const subtotal = items.reduce((sum, item) => sum + (item[3] ?? 0), 0);
  return `<section class="pp-email" aria-label="Parcel Possum shipment">
    <header class="pp-letterhead"><img src="T.Snail.Possum.PNG" alt="Parcel Possum"><h2>Best. News. Evah!</h2></header>
    <div class="pp-sarcasm"><p>Estimated arrival: eventually.</p><p>Driver has 47 stops before yours.</p><p>Please stop refreshing. It does not make the truck move faster.</p></div>
    <p class="pp-check-copy">If you really need to check, though… track your shit here.</p>
    <button class="pp-track-button" type="button" data-pp-track aria-controls="pp-tracking-result" aria-expanded="false"><span data-pp-button-label>Track Package</span><span class="pp-recycle" aria-hidden="true">♻</span></button>
    <div class="pp-travel" data-pp-travel><img src="T.Snail.PP.Delivery.PNG" alt="Freight truck on its way"></div>
    <ol class="pp-stages" aria-label="Shipment progress"><li class="is-done"><span>1</span>Received</li><li class="is-current" aria-current="step" data-pp-forwarded><span>2</span>Forwarded</li><li data-pp-delivered><span>3</span>Delivered</li></ol>
    <p class="pp-tracking-status" data-pp-status role="status" aria-live="polite"></p>
    <section id="pp-tracking-result" class="pp-result" data-pp-result hidden aria-label="Pickup location in Egypt">
      <div class="pp-map"><img loading="lazy" decoding="async" src="T.Snail.PP.Egypt.PNG" alt="Egypt pickup map with pyramids, the Sphinx and a red X on the freight warehouse">
        <svg class="pp-marker-pulse" viewBox="0 0 120 140" aria-hidden="true"><path d="M12 12 L108 128 M108 12 L12 128" fill="none" stroke="#e43a42" stroke-width="13" stroke-linecap="round"/></svg>
      </div>
      <p class="pp-delivery-status"><strong>Delivered / Pickup pending</strong><small class="pp-discretion">Proof of delivery withheld as proof of discretion.</small><span lang="ar" dir="rtl">تم التسليم — في انتظار الاستلام</span></p>
    </section>
    <div class="pp-letter"><p>Dear Tawnya,</p><p>Your items of interest have been deposited in a very peculiar place. Our forwarding department assures us this was intentional.</p><p>Delivery is complete. Collection remains your responsibility.</p><p>Upon arrival, proceed as though you have been there before. If you find yourself needing water, ask for Phil three times. These must be three separate requests. Phil has been advised.</p><p>Your order is itemized below for identification purposes. We recommend familiarizing yourself with its contents before anyone asks.</p><p>Thank you for trusting Parcel Possum.</p><p>We move your shit for $.</p><p>– Mr. E.</p></div>
    <section class="pp-order" aria-label="Order details"><header class="pp-order-head"><h3>Your items of interest</h3><span>17 items</span></header>
      <div class="pp-order-scroll" tabindex="0" role="region" aria-label="Scroll through all 17 order items"><ol class="pp-items">${items.map(([asset, title, description, cents]) => `<li class="pp-item"><img data-pp-src="T.Snail.PP.${asset}.PNG" alt="${escapeHtml(title)}" width="90" height="90" decoding="async"><div class="pp-item-copy"><h4>${escapeHtml(title)}</h4><p>${escapeHtml(description)}</p><small>Qty: 1</small></div><strong class="pp-price">${cents === null ? 'Priced separately as discussed' : money(cents)}</strong></li>`).join('')}</ol></div>
      <dl class="pp-totals"><div><dt>Priced merchandise subtotal (16 items)</dt><dd>${money(subtotal)}</dd></div><div><dt>Original artwork</dt><dd>Priced separately as discussed</dd></div><div><dt>Freight forwarding</dt><dd>${money(4700)}</dd></div><div><dt>Tax</dt><dd>Included</dd></div><div class="pp-total"><dt>Priced total</dt><dd>${money(subtotal + 4700)} + artwork priced separately</dd></div></dl>
    </section>
  </section>`;
}

function observeParcelPossumImages(container) {
  const root = container.querySelector('.pp-order-scroll');
  if (!root) return () => {};
  const images = [...root.querySelectorAll('img[data-pp-src]')];
  const load = image => { image.src = image.dataset.ppSrc; };
  if (!('IntersectionObserver' in window)) {
    images.forEach(load);
    return () => images.forEach(image => image.removeAttribute('src'));
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(({target, isIntersecting}) => {
      if (isIntersecting) load(target);
      else target.removeAttribute('src');
    });
  }, {root, rootMargin: '160px 0px'});
  images.forEach(image => observer.observe(image));
  return () => {
    observer.disconnect();
    images.forEach(image => image.removeAttribute('src'));
  };
}

function startParcelPossumTracking(button) {
  const email = button.closest('.pp-email');
  if (!email || button.disabled) return;
  button.disabled = true;
  button.classList.add('is-loading');
  button.setAttribute('aria-busy', 'true');
  email.querySelector('[data-pp-button-label]').textContent = 'Locating Package…';
  email.querySelector('[data-pp-status]').textContent = 'Consulting the forwarding department…';
  window.setTimeout(() => {
    // Message navigation replaces the DOM. Never update a different message
    // or a newly opened instance after this request has been abandoned.
    if (!email.isConnected) return;
    button.classList.remove('is-loading');
    button.removeAttribute('aria-busy');
    button.setAttribute('aria-expanded', 'true');
    email.querySelector('[data-pp-button-label]').textContent = 'Package Located';
    email.querySelector('[data-pp-status]').textContent = 'Delivered / Pickup pending — Egypt';
    email.querySelector('[data-pp-travel]').hidden = true;
    email.querySelector('[data-pp-result]').hidden = false;
    const forwarded = email.querySelector('[data-pp-forwarded]');
    forwarded.className = 'is-done';
    forwarded.removeAttribute('aria-current');
    const delivered = email.querySelector('[data-pp-delivered]');
    delivered.className = 'is-current is-done';
    delivered.setAttribute('aria-current', 'step');
  }, 2200);
}


function ensureTawnyaSnail() {
  let snail = document.querySelector(".c17-snail-overlay");
  if (snail) return snail;

  const p = (...lines) => lines.map(line => `<p>${line}</p>`).join("");
  const folders = {
    inbox: [
      {id:"eugene", sender:"(Eww..)Gene", address:"eugene4real@snail.com", subject:"I think it's finally time", preview:"So I know this is probably going to come completely out of nowhere for you…", date:"SEP 27", avatar:"T.Eugene.Snail.PNG", unread:true, body:p("Hey Tawnya,","So I know this is probably going to come completely out of nowhere for you, but for me it actually goes back pretty far.","I've been in love with you since 10th grade.","I almost told you at Jessica Martin's Halloween party, but you were dating Kyle, and honestly I respected that. Then junior year I thought about saying something after chemistry, but you left before I could catch up with you.","After graduation I figured eventually there would just be a moment where we'd both know.","There hasn't been.","So I'm creating the moment.","Dinner. Just you and me. Think about it.","— Eugene","P.S. I'm off Tuesday and Thursday, but I can probably get Wednesday covered if Wednesday feels more natural for you.")},
      {id:"rmv", sender:"Massachusetts Registry of Motor Vehicles", avatar:"T.Snail.Govseal.PNG", address:"mass.rmv@snail.com/notices", subject:"Registration canceled — insurance lapse", preview:"Your vehicle registration has been canceled following an insurance cancellation notice.", date:"SEP 23", unread:true, body:`<div class="c17-snail-official"><div class="c17-snail-gov-letterhead"><img src="T.Snail.Govseal.PNG" alt=""></div><b>REGISTRATION STATUS NOTICE</b><p>Our records indicate that the insurance associated with your vehicle registration is no longer active.</p><p><strong>STATUS: CANCELED</strong></p><p>Do not operate the vehicle until insurance and registration requirements have been resolved.</p></div>`},
      {id:"keisha", sender:"Keisha", address:"Keisha31@snail.com", subject:"...", preview:"bitch you better pray i dont run into your punk ass…", date:"SEP 30", avatar:"T.Snail.Keisha.PNG", unread:true, body:p("bitch you better pray i dont run into your punk ass if i see you or that skank felicia imma beat both yalls asses bet")},
      {id:"bm-menu", sender:"GreenQueen1971", address:"greenqueen1971@snail.com", subject:"This week's garden 🌿", preview:"THE HERBOLOGIST — WEEKLY MENU", date:"SEP 22", body:`<p class="c17-snail-menu-title">THE HERBOLOGIST — WEEKLY MENU</p>${p("🌿 Bayou Blessing — 35 — Soft, slow & don't make no plans.","🍯 Mama's Honey Jar — 50 — Sweet going in. Mind your business coming out.","🌙 Midnight Moss — 45 — For after the children and respectable people have gone to bed.","🔥 Devil's Houseplant — 60 — Don't call me tomorrow saying I didn't warn you.","Cash keeps everybody honest. — BM")}`},
      {id:"gregory", sender:"Gregory P.", address:"gregory.p83@snail.com", subject:"RE: order #88104", preview:"These were advertised as USED. I am extremely disappointed.", date:"SEP 21", body:p("Hello,","I don't normally complain, but these were advertised as USED and what arrived was frankly nowhere near the condition I expected.","I paid extra for authenticity. These smell like laundry detergent.","I would like either a replacement with the advertised level of wear or a partial refund.","This is honestly about principle at this point.","Gregory P.")},
      {id:"deposit-sf", sender:"DesiredDischarge", address:"payouts.desireddischarge@snail.com", avatar:"T.Snail.Discharge.PNG", subject:"Deposit received — DesiredDischarge", preview:"Badkitty creator payout deposited to checking •••• 4319", date:"SEP 20", body:"<p class='c17-snail-deposit'>+$3,417.82</p><p>Creator payout deposited to checking •••• 4319</p>"},
      {id:"oda-rain", sender:"GooGooJuice", avatar:"T.Friends.Oda.PNG", address:"googoojuice@snail.com", subject:"Don't answer it", preview:"Baby, if somebody knocks three times tonight, don't answer the door…", date:"SEP 18", body:p("Baby, if somebody knocks three times tonight, don't answer the door.","Unless it's UPS. My package says delivered and I accidentally used your address again.","whispers in the rain.","— Oda")},
      {id:"deposit-feet", sender:"SoakedSocks89", address:"payouts.soakedsocks89@snail.com", avatar:"T.Snail.Socks.PNG", subject:"Deposit received — SoakedSocks89", preview:"Funkprincess27 creator payout deposited to checking •••• 4319", date:"SEP 15", body:"<p class='c17-snail-deposit'>+$1,286.40</p><p>Creator payout deposited to checking •••• 4319</p>"},
      {id:"someday", sender:"TICKET DESK", address:"someday.boxoffice@snail.com", subject:"Your SOMEDⒶY tickets are confirmed", preview:"Your tickets are in. Keep this message for entry.", date:"SEP 12", body:p("Your SOMEDⒶY tickets are confirmed.","Keep this message for entry. Doors and ticket details are attached to the recovered account record.")},
      {id:"subpoena", sender:"COURT NOTICE", address:"court.efile@snail.com", subject:"NOTICE TO APPEAR — SUMMONS/SUBPOENA", preview:"Electronic notice available for review.", date:"SEP 08", body:"<p class='c17-snail-artifact-note'>[COURT DOCUMENT RESERVED — CONTENT NOT YET WRITTEN.]</p>"},
      {id:"enemy", sender:"UNKNOWN", address:"FuckyouBiffe@snail.com(FIX B4 SUBMIT)", subject:"YOU KNOW EXACTLY WHY I'M EMAILING YOU", preview:"[SENDER IDENTITY — UNASSIGNED] / POTH — WORKING NOTES", date:"NOV 02", body:pothWorkInProgressMarkup()},
      {id:"mom", sender:"Mom", address:"StarBooBoo@snail.com", subject:"NEVER AGAIN", preview:"What the HELL was in that gummy?!", date:"SEP 24", avatar:"T.Snail.Mom.PNG", unread:true, body:p("Tawnya,","What the HELL was in that gummy?!","ONE. I took ONE because you said it would help me sleep.","My shoe dropped and woke me up, and I had NO IDEA where I was. I thought I was in a hotel. I couldn’t figure out whether I rented the room or if I had SNUCK INTO THE DAMN PLACE.","There were people in the hallway. I didn’t know if they were coming in. The room wouldn’t stop spinning, and at one point I thought I was going to go THROUGH THE FLOOR.","And I couldn’t figure out how to get my shoe so I could get the hell OUT.","I WAS IN MY OWN BED, TAWNYA.","You gave me a bedtime gummy and I spent the night wondering if I was trespassing.","NEVER. AGAIN.","— Mom")},
      {id:"reset", sender:"SNAIL Security", avatar:"T.Snail.Privacy.PNG", address:"snail.auth-daemon_0x7f.a91c@snail.com", subject:"New sign-in to your account", preview:"A new device signed in near Worcester, MA.", date:"AUG 29", body:p("New sign-in detected.","Device: iPhone","Location estimate: Worcester, MA","If this was you, no action is required. If it wasn't, maybe stop using the same password everywhere.","— SNAIL Security")},
      {id:"scott-tripp", address:"TrippWire@snail.com", sender:"Scott Tripp", subject:"IT’S COMING…", preview:"Yo ninja… We Gathering this year?!?!", date:"SEP 29", avatar:"T.Snail.Scott.PNG", unread:true, body:p("Yo ninja…","We Gathering this year?!?!","Been too fuckin long. WHOOP WHOOP <img class='c17-snail-inline-emoji' src='T.Snail.Clown.PNG' alt='clown'>")},
      {id:"shipping", sender:"Parcel Possum", avatar:"T.Snail.Possum.PNG", address:"dead.drop@snail.com", subject:"Your package is out for delivery", preview:"Driver has 47 stops before yours. Please stop refreshing.", date:"AUG 27", body:parcelPossumEmailMarkup()}
    ],
    spam: [
      {id:"pivs", address:"identity.collection@snail.com", sender:"Personal Information Verification Solutions, LLC", subject:"FINAL NOTICE — Sorry We Took So Long To Respond", preview:"Please provide all personal information so we can finish verifying you.", date:"SEP 29", unread:true, body:p("Hello Tawnya,","We sincerely apologize for taking so long to respond.","To complete your identity verification, please reply with your full legal name, date of birth, Social Security number, current and previous addresses, mother's maiden name, first pet, elementary school, banking institution, routing and account numbers, debit/credit card numbers with expiration dates and security codes, email username and password, photographs of the front and back of your ID, and a selfie holding that ID.","Please also include your normal work schedule and the hours your home is usually empty.","Failure to provide complete information may prevent us from successfully verifying and/or becoming you.","Thank you for choosing Personal Information Verification Solutions, LLC.","Securing You Through Information™")},
      {id:"spam1", sender:"MYSTERY PRIZE CENTER", address:"definitely.real.prizes@snail.com", subject:"TAWNYA YOU HAVE BEEN SELECTED!!!", preview:"Claim your $7,400 gift card before midnight.", date:"SEP 26", body:p("CONGRATULATIONS TAWNYA!!!","You have been selected from several billion extremely lucky people.","Reply with your mother's maiden name, first pet, and a photograph of both sides of your debit card.","This is definitely normal.")},
      {id:"spam2", sender:"Local Singles Alert", address:"localsingles.phishing.scam@snail.com", subject:"Local Singles - Your box is stuffed!!", subjectIcon:"T.Snail.Localsingles.PNG", preview:"One of them claims to own a boat!", date:"SEP 19", body:p("Hey Skatergirl89@snail.com,","There are about 10 new scumpas showing up in Winchetucky, only 34 miles from your current location. One of them claims to own a boat!","<em>Our people have not verified the legitimacy of this claim</em>")},
      {id:"spam3", sender:"Extended Warranty Department", address:"AdamLovesHisJetSki82@snail.com", subject:"FINAL FINAL FINAL NOTICE", preview:"We have been trying to reach you since the invention of the automobile.", date:"SEP 10", body:p("This is your FINAL FINAL FINAL notice.","We have been trying to reach you about your vehicle's extended warranty since approximately the invention of the automobile.")}
    ],
    sent: [
      {id:"wink-sent", sender:"Tawnya Grey", displayName:"The Winkinator", recipient:"Walter “Wink” Winkler <Winkinator@snail.com>", subject:"you left this here", preview:"Found your hoodie. Again.", date:"SEP 27", avatar:"T.Snail.Wink.PNG", body:p("Wink —","Found your hoodie. Again.","I'm putting it on the chair by the door because apparently my apartment is your lost and found now.","Also tell me why your contact photo still makes me laugh every single time.","— T")},
      {id:"sent-oda", sender:"Tawnya Grey", displayName:"GooGooJuice", recipient:"Oda <googoojuice@snail.com>", subject:"RE: Don't answer it", preview:"If it is a ghost I'm giving it your package.", date:"SEP 18", body:p("If it is a ghost I'm giving it your package.","And stop shipping things to my house.","Love you, swamp goblin.","— T")},
      {id:"sent-greg", sender:"Tawnya Grey", displayName:"Gregory P.", recipient:"Gregory P. <gregory.p83@snail.com>", subject:"RE: order #88104", preview:"Gregory, I don't know how to say this professionally…", date:"SEP 21", body:p("Gregory,","I don't know how to say this professionally, so I won't.","You ordered underwear from a stranger on the internet and you're emailing quality control because they smell too clean.","Refund issued. Please go outside.","— Tawnya")}
    ],
    drafts: [
      {id:"draft1", sender:"DRAFT", recipient:"Mom <StarBooBoo@snail.com>", subject:"RE: Call me when you wake up", preview:"I DID check that cabinet…", date:"SEP 24", body:p("I DID check that cabinet.","[draft not sent]")},
      {id:"draft2", sender:"DRAFT", recipient:"UNKNOWN <FuckyouBiffe@snail.com(FIX B4 SUBMIT)>", subject:"You don't get to—", preview:"Actually no. Fuck this.", date:"SEP 05", body:p("You don't get to disappear for six months and then—","Actually no. Fuck this.","[draft not sent]")}
    ],
    trash: [
      {id:"braidyn-p", sender:"Braidyn P.", address:"UzlesspHatfuk0@snail.com", subject:"yo u still got the hookup", preview:"yo tawnya i just got outta juvie dont ask what happened…", date:"OCT 13", avatar:"T.Snail.OBCD.PNG", unread:true, body:p("yo tawnya i just got outta juvie dont ask what happened its all bullshit anyway","listen i know its been a minute but u still doing that fall off the truck special","i need like 4 boxes of twinkies and them ho hos bad","not the little packs either i mean the BOXES","they barely gave us shit in there and i been thinking about them cream filled ones for like three weeks straight","i got 11 dollars right now but my aunt said i can probably get another 6 when she gets paid unless she remembers i owe her money","please dont tax me either tawnya im literally fresh out","if u got zebra cakes too throw them in and ill owe u","dont tell nobody im back yet","your favorite")},
      {id:"trey", address:"TreyAfterDark@snail.com", sender:"Trey", subject:"Damn.. Sup girl!", preview:"Got yo info from Lesley…", date:"SEP 21", avatar:"T.Snail.Trey.PNG", body:p("Got yo info from Lesley…","HMB, fa’real fa’real.","…. Let’s introduce your stuff to my stuff…","Know what I’m sayin..")},
      {id:"oda-lottery", sender:"GooGooJuice", address:"googoojuice@snail.com", subject:"stars be shinin", preview:"Girl them stars be shinin down on the games tonight…", date:"SEP 17", body:p("Girl them stars be shinin down on the games tonight. Been hearin them crickets carryin on since sundown and they keep givin me 3, 24, 39, 61, 65… & 9.","If I don't make it down to the market, one of us better play em.","And don't you go fuckin with them numbers neither.","The crickets ain't been stutterin'. You know.","— Oda")},
      {id:"trash2", sender:"SNAIL", avatar:"T.Snail.Privacy.PNG", address:"noreply@snail.com", subject:"Storage almost full", preview:"You have used 96% of your recovered storage.", date:"SEP 03", body:p("Your SNAIL storage is almost full.","Maybe delete the 2,846 screenshots you swear you're going to look at later.")},
      {id:"trash3", sender:"Pizza Palace", avatar:"T.Snail.Pizza.PNG", address:"PizzaPalace@snail.com", subject:"We miss you, skatergirl89", preview:"It's been 9 days. This is getting weird for both of us.", date:"AUG 28", body:p("We miss you, skatergirl89.","It's been 9 days since your last order.","This is getting weird for both of us.")},
      {id:"joe", sender:"Joe", address:"Jbruce17@snail.com", subject:"ONE MORE RIDE", preview:"Black moon, back room, hatchet in the rafters…", date:"AUG 27", avatar:"T.Snail.Joe.PNG", body:`<div class="c17-snail-joe-bars"><p>Black moon, back room, hatchet in the rafters,<br>Mad clown, face down, choking on the laughter.<br>Graveyard Grey got the dead boys twitchin’,<br>Neden-lovin’ heathen with a cauldron in the kitchen.</p><p>Big-top temptress, wicked little sinner,<br>I brought dead flowers and a corpse home for dinner.<br>Juggle them jugs—<strong>JUGGALO JUGULAR JIVE</strong>,<br>Three freaks died laughing and the fourth came alive.</p><p>Creepin’ through the carnival, horny and possessed,<br>Tombstone cologne and my Sunday clown best.<br>Wanna crawl in them big-top folds, hide from the sun,<br>Pitch my little tent—<strong>OH SHIT, WRONG ONE.</strong></p><p>Hatchet in the moonlight, Faygo in the crypt,<br>Dead bitch winked, so I politely fucking dipped.<br>Grey, when the circus comes creeping into view,<br>Save a seat beneath the big top—I’m coming for you.</p><p>— Joe</p></div>`}
    ]
  };

  const escapeHtml = value => String(value || "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
  const labels = {inbox:"INBOX",spam:"SPAM",sent:"SENT",drafts:"DRAFTS",trash:"TRASH"};

  snail = document.createElement("aside");
  snail.className = "c17-snail-overlay c17-snail-v3 c17-snail-v5";
  snail.setAttribute("aria-hidden","true");
  snail.innerHTML = `
    <section class="c17-snail-app" role="dialog" aria-modal="true" aria-label="Tawnya Grey SNAIL account">
      <header class="c17-snail-head">
        <button class="c17-snail-exit" type="button" data-snail-action="exit" aria-label="Return to Tawnya dossier">‹</button>
        <button class="c17-snail-menu" type="button" data-snail-action="drawer" aria-label="Open mail folders">☰</button>
        <div class="c17-snail-brand"><img src="T.Snail.Emblem.PNG" alt=""><div><b>SNAIL</b><small>Life’s an S - Short not Serious…</small></div></div>
        <span class="c17-snail-account">Skatergirl89@snail.com</span>
      </header>
      <div class="c17-snail-stage">
        <div class="c17-snail-drawer-shade" data-snail-action="drawer-close"></div>
        <nav class="c17-snail-drawer" aria-label="SNAIL folders">
          <div class="c17-snail-drawer-account"><b>Skatergirl89</b><small>@snail.com</small></div>
          ${Object.keys(labels).map((key,i)=>`<button type="button"${i===0?' class="active"':''} data-snail-folder="${key}"><b>${labels[key]}</b><span>${folders[key].length}</span></button>`).join("")}
          <div class="c17-snail-drawer-foot">SNAIL // RECOVERED ACCOUNT<br>last sync: 06:17</div>
        </nav>
        <main class="c17-snail-screen">
          <section class="c17-snail-inbox-view" data-snail-inbox-view>
            <div class="c17-snail-mailbox-title"><div><small data-snail-folder-title>INBOX</small><b>Skatergirl89@snail.com</b></div><span data-snail-count></span></div>
            <label class="c17-snail-search"><span>⌕</span><input type="search" data-snail-search placeholder="Search this folder" autocomplete="off"></label>
            <div class="c17-snail-list" data-snail-list></div>
          </section>
          <article class="c17-snail-reader" data-snail-reader hidden>
            <header class="c17-snail-reader-head"><button type="button" data-snail-action="reader-back" aria-label="Back to mailbox">‹</button><div><small>MESSAGE</small><b data-snail-reader-subject></b></div></header>
            <div class="c17-snail-reader-meta" data-snail-reader-meta></div>
            <div class="c17-snail-reader-body" data-snail-reader-body></div>
          </article>
        </main>
      </div>
    </section>`;
  (tawnyaProfileOverlay || document.body).appendChild(snail);
  snail.addEventListener("error", event => { if (event.target && event.target.tagName === "IMG") event.target.hidden = true; }, true);

  const list=snail.querySelector("[data-snail-list]"), inboxView=snail.querySelector("[data-snail-inbox-view]"), reader=snail.querySelector("[data-snail-reader]"), readerSubject=snail.querySelector("[data-snail-reader-subject]"), readerMeta=snail.querySelector("[data-snail-reader-meta]"), readerBody=snail.querySelector("[data-snail-reader-body]"), folderTitle=snail.querySelector("[data-snail-folder-title]"), count=snail.querySelector("[data-snail-count]"), search=snail.querySelector("[data-snail-search]");
  let activeFolder="inbox", savedScroll=0;
  let disposeParcelImages = () => {};
  function clearReader(){disposeParcelImages();disposeParcelImages=()=>{};readerBody.replaceChildren();}
  function avatarMarkup(m,cls=""){return m.avatar?`<img class="${cls}" src="${escapeHtml(m.avatar)}" alt="">`:`<span class="c17-snail-avatar-fallback ${cls}" aria-hidden="true">${escapeHtml((m.sender||"?").slice(0,1))}</span>`;}
  function closeDrawer(){snail.classList.remove("drawer-open");}
  function visibleMessages(){const q=search.value.trim().toLowerCase(); const all=folders[activeFolder]||[]; return q?all.filter(m=>[m.sender,m.subject,m.preview,m.recipient].join(" ").toLowerCase().includes(q)):all;}
  function renderList(){const messages=visibleMessages(); count.textContent=`${messages.length} MESSAGE${messages.length===1?"":"S"}`; if(!messages.length){list.innerHTML=`<div class="c17-snail-empty"><span>NOTHING HERE</span><small>${search.value?'Try a less suspicious search.':'No recovered messages.'}</small></div>`;return;} list.innerHTML=messages.map(m=>`<button class="c17-snail-message${m.unread?' unread':''}" type="button" data-snail-message="${escapeHtml(m.id)}">${avatarMarkup(m)}<span class="c17-snail-message-copy"><b>${escapeHtml(activeFolder==='sent'?(m.displayName||m.recipient||m.sender):m.sender)}</b><strong>${escapeHtml(m.subject||'(no subject)')}</strong><small>${escapeHtml(m.preview||' ')}</small></span><time>${escapeHtml(m.date)}</time></button>`).join("");}
  function renderFolder(folder){clearReader();activeFolder=folder;closeDrawer();reader.hidden=true;inboxView.hidden=false;search.value="";folderTitle.textContent=labels[folder]||folder.toUpperCase();snail.querySelectorAll("[data-snail-folder]").forEach(b=>b.classList.toggle("active",b.dataset.snailFolder===folder));renderList();list.scrollTop=0;}
  function openMessage(id){const m=(folders[activeFolder]||[]).find(x=>x.id===id);if(!m)return;savedScroll=list.scrollTop;m.unread=false;readerSubject.textContent=m.subject||"(no subject)";if(m.subjectIcon){const icon=document.createElement("img");icon.src=m.subjectIcon;icon.alt="";icon.style.cssText="width:1.5em;height:1.2em;object-fit:contain;vertical-align:middle;margin-right:.4em";readerSubject.prepend(icon);}const sent=activeFolder==='sent'||activeFolder==='drafts';const readerName=sent?(m.displayName||m.recipient||m.sender):m.sender;const route=sent?`from Skatergirl89@snail.com · to ${m.recipient||readerName}`:`${m.address||m.sender} · to Skatergirl89@snail.com`;readerMeta.innerHTML=`${avatarMarkup(m,'reader-avatar')}<div><b>${escapeHtml(readerName)}</b><small>${escapeHtml(route)}</small></div><time>${escapeHtml(m.date)}</time>`;clearReader();readerBody.innerHTML=m.body||"<p class='c17-snail-artifact-note'>No message body recovered.</p>";inboxView.hidden=true;reader.hidden=false;reader.scrollTop=0;disposeParcelImages=observeParcelPossumImages(readerBody);renderList();}
  function closeReader(){clearReader();reader.hidden=true;inboxView.hidden=false;requestAnimationFrame(()=>{list.scrollTop=savedScroll;});}
  snail.addEventListener("click",event=>{const tracking=event.target.closest("[data-pp-track]");if(tracking){startParcelPossumTracking(tracking);return;}const action=event.target.closest("[data-snail-action]");if(action){const t=action.dataset.snailAction;if(t==='exit'){closeDrawer();closeReader();document.documentElement.classList.remove('c17-snail-open');snail.classList.remove('open');snail.setAttribute('aria-hidden','true');}else if(t==='drawer'){snail.classList.toggle('drawer-open');}else if(t==='drawer-close'){closeDrawer();}else if(t==='reader-back'){closeReader();}return;}const folder=event.target.closest("[data-snail-folder]");if(folder){renderFolder(folder.dataset.snailFolder);return;}const msg=event.target.closest("[data-snail-message]");if(msg)openMessage(msg.dataset.snailMessage);});
  search.addEventListener("input",renderList);
  renderFolder("inbox");
  return snail;
}

function openTawnyaSnail() {
  const snail = ensureTawnyaSnail();
  document.documentElement.classList.add("c17-snail-open");
  snail.classList.add("open");
  snail.setAttribute("aria-hidden", "false");
  requestAnimationFrame(() => snail.querySelector("[data-snail-list]")?.focus?.({preventScroll:true}));
}

function closeTawnyaProfile() {
  if (!tawnyaProfileOverlay) return;
  tawnyaProfileOverlay.classList.remove("open");
  tawnyaProfileOverlay.setAttribute("aria-hidden", "true");
  document.documentElement.classList.remove("tawnya-dossier-open", "c17-snail-open");
  document.body.classList.remove("tawnya-dossier-open");
  retireTawnyaHeart();
}

function revealTawnyaFromGreyHeart(heart, direction = "from-left") {
  if (!heart || !heart.isConnected || tawnyaRevealNode) return;
  tawnyaRetired = false;

  const rect = heart.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const tawnya = document.createElement("button");
  tawnya.type = "button";
  tawnya.className = `c17-tawnya-reveal ${direction}`;
  tawnya.setAttribute("aria-label", "open Tawnya Grey profile");
  tawnya.style.setProperty("left", `${centerX}px`, "important");
  tawnya.style.setProperty("top", `${centerY}px`, "important");
  tawnya.style.setProperty("width", `${rect.width}px`, "important");
  tawnya.style.setProperty("height", `${rect.height}px`, "important");
  for (const key of ["min-width", "max-width"]) tawnya.style.setProperty(key, `${rect.width}px`, "important");
  for (const key of ["min-height", "max-height"]) tawnya.style.setProperty(key, `${rect.height}px`, "important");
  tawnya.style.setProperty("transform", "translate(-50%, -50%)", "important");
  tawnya.style.setProperty("z-index", "2147483645", "important");
  tawnya.style.setProperty("display", "grid", "important");
  tawnya.style.setProperty("opacity", "1", "important");
  tawnya.style.setProperty("visibility", "visible", "important");
  tawnya.style.setProperty("--c17-object-freeze-ms", `${TAWNYA_TRANSFORM_MS}ms`);

  const image = document.createElement("img");
  // Load the frozen Tawnya art through the edge-cleaner so any square
  // backing plate never appears around the heart on iPhone.
  image.alt = "Tawnya Grey";
  image.decoding = "sync";
  image.style.setProperty("display", "block", "important");
  image.style.setProperty("opacity", "1", "important");
  image.style.setProperty("visibility", "visible", "important");
  tawnya.appendChild(image);
  loadFrozenAssetClean(image, TAWNYA_ASSET);

  tawnya.disabled = true;
  tawnyaRevealNode = tawnya;

  heart.classList.add("c17-heart-becoming-tawnya", direction);
  document.body.appendChild(tawnya);
  tawnya.style.setProperty("pointer-events", "none", "important");
  tawnya.style.setProperty("mix-blend-mode", "normal", "important");

  /*
    The stopped gray heart rewrites in place into the existing frozen Tawnya
    PNG only when the frost front reaches it. Both objects remain aligned while
    the heart fractures away and the profile resolves underneath it.
  */
  const creep = document.createElement("span");
  creep.className = "c17-tawnya-creep";
  creep.setAttribute("aria-hidden", "true");
  tawnya.appendChild(creep);

  /*
    Tawnya is the exception: she grows from the exact center of the frozen
    gray heart. The reveal is deliberately uneven and invasive instead of a
    clean circular pop, so the blue profile appears to consume the heart.
  */
  image.animate(
    [
      {
        opacity: 0,
        transform: "scale(.08)",
        clipPath: "inset(50% 50% 50% 50%)",
        filter: "blur(7px) brightness(.68) saturate(.42)"
      },
      {
        opacity: .06,
        transform: "scale(.18)",
        clipPath: "inset(43% 43% 43% 43%)",
        filter: "blur(6px) brightness(.72) saturate(.48)",
        offset: .20
      },
      {
        opacity: .16,
        transform: "scale(.31)",
        clipPath: "inset(34% 34% 34% 34%)",
        filter: "blur(5px) brightness(.78) saturate(.56)",
        offset: .38
      },
      {
        opacity: .34,
        transform: "scale(.48)",
        clipPath: "inset(25% 25% 25% 25%)",
        filter: "blur(3.5px) brightness(.84) saturate(.66)",
        offset: .56
      },
      {
        opacity: .58,
        transform: "scale(.66)",
        clipPath: "inset(16% 16% 16% 16%)",
        filter: "blur(2px) brightness(.90) saturate(.76)",
        offset: .72
      },
      {
        opacity: .82,
        transform: "scale(.84)",
        clipPath: "inset(7% 7% 7% 7%)",
        filter: "blur(.8px) brightness(.96) saturate(.88)",
        offset: .88
      },
      {
        opacity: 1,
        transform: "scale(1)",
        clipPath: "inset(0% 0% 0% 0%)",
        filter: "none"
      }
    ],
    {
      duration: TAWNYA_TRANSFORM_MS,
      easing: "cubic-bezier(.22,.48,.18,1)",
      fill: "forwards"
    }
  );

  heart.animate(
    [
      { opacity: 1, filter: "none" },
      { opacity: 1, filter: "brightness(1.04)", offset: .36 },
      { opacity: .92, filter: "brightness(.98)", offset: .58 },
      { opacity: .66, filter: "blur(.8px) brightness(.88)", offset: .76 },
      { opacity: .30, filter: "blur(2px) brightness(.72)", offset: .91 },
      { opacity: 0, filter: "blur(4px) brightness(.58)" }
    ],
    {
      duration: TAWNYA_TRANSFORM_MS,
      easing: "cubic-bezier(.22,.48,.18,1)",
      fill: "forwards"
    }
  );

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      tawnya.classList.add("tawnya-rewriting");
    });
  });

  const timer = setTimeout(() => {
    if (heart.isConnected) {
      heart.style.setProperty("opacity", "0", "important");
      heart.style.setProperty("visibility", "hidden", "important");
    }
    tawnya.classList.add("tawnya-complete");
    tawnya.style.setProperty("pointer-events", "auto", "important");
    tawnya.disabled = false;
    image.style.setProperty("opacity", "1", "important");
    image.style.setProperty("visibility", "visible", "important");
    image.style.setProperty("clip-path", "none", "important");
    image.style.setProperty("transform", "none", "important");
  }, TAWNYA_TRANSFORM_MS + 120);

  frostSwapTimers.push(timer);

  const cancelTawnyaHold = () => {
    window.clearTimeout(tawnyaHoldTimer);
    tawnyaHoldTimer = null;
    tawnyaHoldPointerId = null;
    tawnya.classList.remove("tawnya-holding");
  };

  const completeTawnyaHold = () => {
    if (
      tawnyaRetired ||
      !tawnya.isConnected ||
      !tawnya.classList.contains("tawnya-complete")
    ) {
      cancelTawnyaHold();
      return;
    }

    tawnya.classList.remove("tawnya-holding");
    tawnya.classList.add("tawnya-thawed");
    tawnyaHoldTimer = null;
    const heldPointer = tawnyaHoldPointerId;
    tawnyaHoldPointerId = null;
    if (heldPointer !== null && tawnya.hasPointerCapture(heldPointer)) tawnya.releasePointerCapture(heldPointer);

    openTawnyaProfile();
    document.dispatchEvent(new CustomEvent("c17:tawnya-open"));
  };

  tawnya.addEventListener("pointerdown", event => {
    if (
      tawnyaRetired ||
      tawnya.disabled ||
      !tawnya.classList.contains("tawnya-complete")
    ) return;

    event.preventDefault();
    event.stopPropagation();

    cancelTawnyaHold();
    tawnyaHoldPointerId = event.pointerId;
    tawnya.classList.add("tawnya-holding");

    try {
      tawnya.setPointerCapture(event.pointerId);
    } catch (error) {
      /* Safari may decline capture; the hold still works. */
    }

    tawnyaHoldTimer = window.setTimeout(completeTawnyaHold, 2000);
  });

  ["pointerup", "pointercancel", "pointerleave", "lostpointercapture"].forEach(type => {
    tawnya.addEventListener(type, event => {
      if (
        tawnyaHoldPointerId !== null &&
        event.pointerId !== undefined &&
        event.pointerId !== tawnyaHoldPointerId
      ) return;

      if (tawnyaHoldTimer) cancelTawnyaHold();
    });
  });

  tawnya.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
  });
}

function stopAttack() {
  if (stopAttack.retreatStarted) return;
  const now = performance.now();
  if (!stopAttack.burnDeadline) stopAttack.burnDeadline = now + 7000;
  if (now < stopAttack.burnDeadline && !frostHolding && !frostLocked && profileField.querySelector(".c17-paper-bot")) {
    clearInterval(profileTimer);
    profileTimer = null;
    window.setTimeout(stopAttack, 100);
    return;
  }
  const rrodTimeRemaining =
    carlRrodActiveUntil - performance.now();

  if (rrodTimeRemaining > 0) {
    window.setTimeout(
      stopAttack,
      rrodTimeRemaining + 50
    );
    return;
  }

  clearInterval(profileTimer);
  clearInterval(engageTimer);
  clearInterval(slashTimer);

  profileTimer = null;
  engageTimer = null;
  slashTimer = null;

  stopAttack.retreatStarted = true;
  virusLayer.classList.add("retreat");

  window.setTimeout(() => {
    profileField.innerHTML = "";
    engagementField.innerHTML = "";
    motionField.innerHTML = "";
    impactField.innerHTML = "";

    checkGenerals.classList.remove("active");

    virusLayer.classList.remove(
      "active",
      "retreat"
    );

    signalGhost.classList.add(
      "waking",
      "burning",
      "symbol-hold-to-end"
    );
  }, 1250);
}
function completeSequence() {
  state = "done";
  signalNode.classList.remove("ready");
  signalNode.dataset.finaleComplete = "false";
  loader.classList.remove("offcourse");
  loader.classList.add("complete");
  setProgress(100);
  stopHomieFx();

  if (homieWalkTimer) {
    clearInterval(homieWalkTimer);
    homieWalkTimer = null;
  }

  setTimeout(() => stopAttack(), 450);
  setTimeout(() => loaderScene.classList.add("homie-stage-naked"), 1100);

  // LITTLE HOMIE FINALE: one registered 815x390 canvas, one ground plane.
  // Capture the original shell BEFORE any pose/class changes. Moving into the
  // scene removes the track's coordinate offset without moving visible pixels.
  const scene = loaderScene.getBoundingClientRect();
  const original = turtle.getBoundingClientRect();
  const scale = Math.min(original.width / 815, original.height / 390);
  const canvasInsetX = (original.width - 815 * scale) / 2;
  const canvasInsetY = (original.height - 390 * scale) / 2;
  let left = original.left - scene.left;
  const top = original.top - scene.top;
  const doorX = Math.round(scene.width * 0.765);
  const groundY = top + canvasInsetY + 226 * scale;
  // Both authored walk frames have their leftmost visible tail at x=352.
  const tailInset = canvasInsetX + 352 * scale;
  const doorHeight = 32;
  let ended = false;
  let feetTimer = null;
  const set = (node, values) => {
    for (const [key, value] of Object.entries(values))
      node.style.setProperty(key, String(value), 'important');
  };
  turtle.classList.remove('hide','notice','walk','escape','homie-sprint',
    'through-door','door-excited','door-ready','full-head','lh-shredding');
  loaderScene.appendChild(turtle);
  set(turtle, {
    position:'absolute', left:`${left}px`, top:`${top}px`, right:'auto',
    bottom:'auto', width:`${original.width}px`, height:`${original.height}px`,
    margin:'0', transform:'none', animation:'none', transition:'none',
    'clip-path':'none', overflow:'visible', opacity:'1', visibility:'visible',
    'z-index':'160'
  });
  // Pose art is already registered: never re-center its transparent box.
  const pose = name => setHomieFrame(name);
  const finish = () => {
    if (ended) return;
    ended = true;
    clearInterval(feetTimer);
    stopHomieFx();
    set(turtle, {opacity:'0', visibility:'hidden'});
    const born = performance.now();
    const closeDoor = now => {
      const p = Math.min(1, (now - born) / 360);
      const height = doorHeight * (1 - p);
      // Bottom rises to the top of the cut: seal northward.
      set(homieDoor, {height:`${height}px`});
      if (p < 1) return requestAnimationFrame(closeDoor);
      set(homieDoor, {opacity:'0',visibility:'hidden'});
      loaderScene.classList.add('finale-clear');
      signalNode.dataset.finaleComplete = 'true';
      // Let the emptied scene breathe before offering Reconnect.
      setTimeout(() => signalNode.classList.add('ready'), 2200);
    };
    requestAnimationFrame(closeDoor);
  };
  const openDoor = () => {
    set(homieDoor, {position:'absolute',left:`${doorX}px`,
      top:`${groundY-doorHeight}px`,bottom:'auto',width:'2px',height:'0px',
      opacity:'1',visibility:'visible',animation:'none',transition:'none',
      transform:'none',background:'#f4f4ef',
      'box-shadow':'0 0 3px rgba(244,244,239,.95), 0 0 9px rgba(244,244,239,.40)'});
    const born = performance.now();
    const cut = now => {
      const p = Math.min(1, (now-born)/620);
      const height = doorHeight * p;
      set(homieDoor, {top:`${groundY-height}px`,height:`${height}px`});
      if (p < 1) requestAnimationFrame(cut);
    };
    requestAnimationFrame(cut);
  };
  const run = () => {
    pose('LH.Walk.A.png');
    let phase = 0;
    // Frantic feet; deliberately independent of slow forward progress.
    feetTimer = setInterval(() => {
      phase ^= 1;
      pose(phase ? 'LH.Walk.B.png' : 'LH.Walk.A.png');
    }, 65);
    startPanicStrips();
    // Speed-line art shares the registered canvas. Its rightmost pixel is
    // x=358; a small shift puts it just behind the tail at x=352.
    set(homieFx, {left:`${-14*scale}px`,right:'auto',top:'0px',
      transform:'none',width:'100%',height:'100%',animation:'none'});
    const born = performance.now();
    const startLeft = left;
    const crawl = now => {
      const elapsed = now - born;
      // Slow continuous travel with a subtle slink in pace, never in height.
      const distance = .020 * elapsed - .9 * Math.sin(2*Math.PI*elapsed/520);
      left = startLeft + distance;
      const eaten = Math.max(0, left + original.width - doorX);
      set(turtle, {left:`${left}px`,
        'clip-path':`inset(0 ${Math.min(original.width,eaten)}px 0 0)`});
      if (left + tailInset >= doorX) return finish();
      requestAnimationFrame(crawl);
    };
    requestAnimationFrame(crawl);
  };
  // Dust clears first. The full turtle must never precede the doorway.
  setTimeout(() => pose('LH.Peek.png'), 2200);
  setTimeout(openDoor, 3900);
  setTimeout(() => pose('LH.Shell.Head.png'), 4700);
  setTimeout(() => pose('LH.Walk.A.png'), 5250);
  setTimeout(run, 5550);
}
function openChannel() {
  if (!signalNode.classList.contains("ready") || signalNode.dataset.trusting === "true") return;
  signalNode.dataset.trusting = "true";
  closeFounderWindow();
  signalNode.style.pointerEvents = "none";
  const start = innerSymbol.getBoundingClientRect();
  // Keep the surviving artwork at exactly its pre-click viewport rectangle.
  const survivor = innerSymbol.cloneNode(false);
  survivor.removeAttribute("id");
  survivor.className = "c17-trust-traveler c17-station-survivor";
  Object.assign(survivor.style,{left:`${start.left}px`,top:`${start.top}px`,width:`${start.width}px`,height:`${start.height}px`});
  document.body.appendChild(survivor);
  // Glow expands from this image's surviving pixels, never a separate background.
  survivor.animate([
    {filter:"brightness(1.28) contrast(1.14) saturate(.92) sepia(.18) drop-shadow(0 0 0px rgba(223,255,63,0)) drop-shadow(0 0 0px rgba(223,255,63,0))", offset:0},
    {filter:"brightness(1.28) contrast(1.14) saturate(.92) sepia(.18) drop-shadow(0 0 0px rgba(223,255,63,0)) drop-shadow(0 0 0px rgba(223,255,63,0))", offset:.30},
    {filter:"brightness(1.28) contrast(1.14) saturate(.92) sepia(.18) drop-shadow(0 0 12px rgba(223,255,63,.32)) drop-shadow(0 0 30px rgba(223,255,63,.2))"}
  ],{duration:2400,easing:"ease-out",fill:"forwards"});
  const landed = home.querySelector(".home-inner");
  Object.assign(landed.style,{position:"fixed",left:`${start.left}px`,top:`${start.top}px`,width:`${start.width}px`,height:`${start.height}px`,margin:"0",transform:"none",animation:"none"});
  document.documentElement.classList.add("c17-trust-transition");
  signalNode.classList.add("c17-trusting");
  maze.classList.remove("active"); idleMaze.classList.remove("active");
  home.classList.add("open");
  const dissolve = outerSymbol.animate([{opacity:1},{opacity:0}],{delay:650,duration:1700,easing:"ease-in-out",fill:"forwards"});
  dissolve.finished.finally(()=>{
    signalNode.style.setProperty("display","none","important");
    signalGhost.style.setProperty("display","none","important");
    document.documentElement.classList.remove("c17-trust-transition");
    document.documentElement.classList.add("c17-trust-entered");
    c17StartStationPulses();
  });
}

// Sparse signals cross a larger world. Only rare green signals visit a node.
function c17PulseRoute(w,h,target,opening=false) {
  const rand=(lo,hi)=>lo+Math.random()*(hi-lo);
  const edge=Math.floor(Math.random()*4);
  let p;
  if(opening && target) {
    const sy=(document.querySelector(".c17-station-survivor")||home.querySelector(".home-inner")).getBoundingClientRect();
    const y=target.top+target.height/2;
    const startY=Math.min(y-45,sy.bottom+12);
    return [[w*.5,startY],[w*.84,startY],[w*.84,y],[target.right-18,y]];
  } else if(edge===0) p=[[-14,rand(.12,.85)*h]];
  else if(edge===1) p=[[w+14,rand(.12,.85)*h]];
  else if(edge===2) p=[[rand(.08,.92)*w,-14]];
  else p=[[rand(.08,.92)*w,h+14]];
  let last=p[p.length-1];
  let horizontal=opening ? false : edge<2;
  const turns=1+Math.floor(Math.random()*3);
  for(let i=0;i<turns;i++) {
    const next=horizontal?[rand(.06,.94)*w,last[1]]:[last[0],rand(.12,.88)*h];
    p.push(next);last=next;horizontal=!horizontal;
  }
  if(target) {
    const x=target.right-18,y=target.top+target.height/2;
    p.push([last[0],y],[x,y]);
  } else {
    // Depart through an edge; do not converge on a shared circuit.
    p.push(horizontal?[edge===1?-14:w+14,last[1]]:[last[0],edge===3?-14:h+14]);
  }
  return p;
}
function c17StartStationPulses() {
  if(home.dataset.pulsesStarted) return;
  home.dataset.pulsesStarted="true";
  const active=new Set();
  const nodes=[...home.querySelectorAll(".nodes .node")];
  let lastRoute="";
  function launch(kind="green",targetIndex=null,opening=false,after=null) {
    if(active.size>=2 || document.hidden) return false;
    const orange=kind==="orange",jinx=kind==="jinx";
    const target=!orange&&!jinx&&targetIndex!==null?nodes[targetIndex]:null;
    const w=document.documentElement.clientWidth,h=window.innerHeight;
    let points,signature;
    do {points=c17PulseRoute(w,h,target?target.getBoundingClientRect():null,opening);signature=JSON.stringify(points);} while(signature===lastRoute);
    lastRoute=signature;
    // Orange may expire on its way, instead of reaching its offscreen endpoint.
    const burnout=orange&&Math.random()<.65;
    if(burnout) points=points.slice(0,Math.max(2,Math.floor(points.length*.65)));
    const light=document.createElement("i");
    light.className="c17-station-pulse c17-pulse-carrier";
    light.setAttribute("aria-hidden","true");
    const core=document.createElement("span");
    core.className="c17-pulse-core"+(orange?" c17-core-ember":jinx?" c17-core-jinx":"");
    light.appendChild(core);document.body.appendChild(light);active.add(light);
    const lengths=points.slice(1).map((p,i)=>Math.hypot(p[0]-points[i][0],p[1]-points[i][1]));
    const total=lengths.reduce((a,b)=>a+b,0);let sum=0;
    const frames=points.map((p,i)=>{if(i)sum+=lengths[i-1];return {transform:`translate(${p[0]}px,${p[1]}px)`,offset:total?sum/total:0};});
    // CSS pixels per second: leisurely signals, independent of route length.
    const speed=opening?34:25+Math.random()*10;
    const duration=total/speed*1000;
    let decayTimer;
    const motion=light.animate(frames,{duration,easing:"linear",fill:"forwards"});
    if(orange) decayTimer=setTimeout(()=>{
      core.classList.add("c17-core-burning-out");
    },Math.max(0,duration-1800));
    motion.finished.then(()=>{
      if(target){target.classList.add("c17-node-hit");setTimeout(()=>target.classList.remove("c17-node-hit"),1000);}
      return light.animate([{opacity:1},{opacity:0}],{duration:orange?100:350,fill:"forwards"}).finished;
    }).catch(()=>{}).finally(()=>{clearTimeout(decayTimer);light.remove();active.delete(light);if(after)after();});
    return true;
  }
  // First arrival reads as a new upload; the next two signals simply leave.
  setTimeout(()=>launch("green",0,true,()=>{
    setTimeout(()=>launch("green",null,false,()=>{
      setTimeout(()=>launch("green"),5000);
    }),4000);
  }),1000);
  function next(){setTimeout(()=>{
    const orange=Math.random()<.16;
    launch(orange?"orange":"green",!orange&&Math.random()<.08?Math.floor(Math.random()*nodes.length):null);
    next();
  },18000+Math.random()*20000);}
  setTimeout(next,70000);
  // Reserve no third slot: wait for room if the minute signal meets two travelers.
  function jinxSignal(){
    if(document.hidden){setTimeout(jinxSignal,3000);return;}
    if(!launch("jinx")){setTimeout(jinxSignal,1000);return;}
    setTimeout(jinxSignal,60000);
  }
  setTimeout(jinxSignal,60000);
}

signalNode.addEventListener("click", openChannel);

signalNode.addEventListener("touchend", event => {
  if (event.touches.length || (window.visualViewport && window.visualViewport.scale > 1.01)) return;
  event.preventDefault();
  openChannel();
}, {
  passive: false
});


function c17UpdateLoaderPercentPass43() {
  const percent = document.getElementById("percent");
  const fill = document.getElementById("fill");
  if (!percent) return;

  let value = 0;

  if (fill) {
    const inlineWidth = fill.style.width || "";
    const parsed = parseFloat(String(inlineWidth).replace("%", ""));
    if (Number.isFinite(parsed)) value = parsed;
  }

  // Fallback: if inline style hasn't updated yet, try computed width.
  if ((!value || value < 0.5) && fill && fill.parentElement) {
    const fw = fill.getBoundingClientRect().width;
    const pw = fill.parentElement.getBoundingClientRect().width;
    if (pw > 0) value = (fw / pw) * 100;
  }

  value = Math.max(0, Math.min(100, Math.round(value)));
  if (!loaderScene?.classList.contains("homie-awake")) return;
  percent.textContent = Math.max(1, value) + "%";
}

setInterval(c17UpdateLoaderPercentPass43, 50);
window.addEventListener("load", c17UpdateLoaderPercentPass43);

/* heart57: red return fades grey, pop triggers carl flicker - timing patch marker */


/* =========================================================
   EMPLOYMENT APPLICATION — isolated inside Carl's pink profile
========================================================= */
const openEmploymentApplication = document.getElementById("openEmploymentApplication");
const employmentApplication = document.getElementById("employmentApplication");
const employmentClose = document.getElementById("employmentClose");
const employmentForm = document.getElementById("employmentForm");
const employmentQuestions = document.getElementById("employmentQuestions");
const resumeUpload = document.getElementById("resumeUpload");
const resumeError = document.getElementById("resumeError");
const applicationConfirmation = document.getElementById("applicationConfirmation");
const rejectionEmail = document.getElementById("rejectionEmail");
const rejectionClose = document.getElementById("rejectionClose");
const laughingCarl = document.getElementById("laughingCarl");
const reviewProgress = document.getElementById("reviewProgress");
const matchBoard = document.getElementById("matchBoard");
const matchLines = document.getElementById("matchLines");
const matchSubmit = document.getElementById("matchSubmit");
const matchResult = document.getElementById("matchResult");
let employmentReviewTimer = null;
let selectedMatchNode = null;
let employmentMatches = [];

const employmentQuestionData = [
  ["A coworker makes a mistake that nobody else has noticed. What do you do?", [["Help them correct it.", "Empathy detected."], ["Report it immediately.", "Personal ambition detected."], ["Ignore it.", "Lack of procedural enthusiasm detected."], ["Make a larger mistake nearby.", "Independent problem solving detected."]]],
  ["Which statement best describes your working style?", [["I work well with others.", "Dependency detected."], ["I work best alone.", "Individual identity detected."], ["I adapt to change.", "Unapproved flexibility detected."], ["I remain consistent.", "Resistance to optimization detected."]]],
  ["A child waves at you in a grocery store. What happens next?", [["I wave back.", "Emotional reciprocity detected."], ["I ignore the child.", "Personal boundary detected."], ["I smile politely.", "Facial autonomy detected."], ["I locate the nearest supervisor.", "Initiative detected."]]],
  ["Your supervisor gives you instructions that contradict yesterday's instructions.", [["Ask which instruction is current.", "Clarification requested without authorization."], ["Follow today's instruction.", "Recency bias detected."], ["Follow yesterday's instruction.", "Attachment to historical truth detected."], ["Do both.", "Unauthorized redundancy detected."]]],
  ["A customer says, ‘This doesn't make sense.’", [["Explain it clearly.", "Transparency detected."], ["Apologize.", "Accountability detected."], ["Repeat the policy more slowly.", "Personal interpretation of volume detected."], ["Agree with them.", "Reality alignment detected."]]],
  ["You accidentally make someone genuinely happy.", [["Celebrate the moment.", "Positive emotion detected."], ["Document the incident.", "Memory formation detected."], ["Correct the misunderstanding.", "Personal responsibility detected."], ["Pretend it did not happen.", "Awareness of event detected."]]],
  ["A meeting could have been an email. What do you do?", [["Attend the meeting.", "Passive resentment detected."], ["Send the email.", "Efficiency without permission detected."], ["Mention it afterward.", "Opinion detected."], ["Schedule a second meeting.", "Leadership behavior detected."]]],
  ["How many personal opinions do you bring to work?", [["Several.", "Excess personality detected."], ["A few.", "Concealed personality detected."], ["None.", "Implausible self-report detected."], ["Only approved opinions.", "Awareness of approval structure detected."]]],
  ["A coworker says, ‘We're all human.’", [["Agree.", "Human solidarity detected."], ["Disagree.", "Independent conclusion detected."], ["Change the subject.", "Social instinct detected."], ["Ask them to define human.", "Curiosity detected."]]],
  ["You are asked to choose between speed and accuracy.", [["Speed.", "Carelessness detected."], ["Accuracy.", "Perfectionism detected."], ["Balance both.", "Nuance detected."], ["Wait for direction.", "Awareness of uncertainty detected."]]],
  ["Someone takes credit for your work.", [["Correct the record.", "Attachment to identity detected."], ["Let it go.", "Private emotional processing detected."], ["Congratulate them.", "Sarcasm risk detected."], ["Take credit for their work later.", "Long-term planning detected."]]],
  ["You notice a rule is causing harm.", [["Break the rule.", "Moral autonomy detected."], ["Follow the rule.", "Awareness of harm detected."], ["Request an exception.", "Case-by-case thinking detected."], ["Rewrite the rule.", "Authorship detected."]]],
  ["What motivates you?", [["Helping people.", "Empathy detected."], ["Career growth.", "Ambition detected."], ["Financial stability.", "Personal survival instinct detected."], ["Nothing.", "Self-awareness detected."]]],
  ["You receive praise you did not earn.", [["Correct them.", "Integrity detected."], ["Accept it.", "Self-interest detected."], ["Share the credit.", "Community orientation detected."], ["Ask what the praise is for.", "Information seeking detected."]]],
  ["A form asks a question you do not understand.", [["Ask for help.", "Dependency detected."], ["Guess.", "Improvisation detected."], ["Leave it blank.", "Refusal detected."], ["Research it.", "Independent investigation detected."]]],
  ["You are told your answer is wrong, but no correct answer exists.", [["Accept the result.", "Recognition of unfairness detected."], ["Challenge the result.", "Resistance detected."], ["Try again.", "Hope detected."], ["Stop participating.", "Boundary detected."]]]
];

function buildEmploymentQuestions() {
  if (!employmentQuestions || employmentQuestions.children.length) return;
  employmentQuestionData.forEach((question, index) => {
    const block = document.createElement("section");
    block.className = "employment-question";
    block.innerHTML = `<p class="question-number">QUESTION ${index + 1}</p><h3>${question[0]}</h3><div class="answer-grid"></div><div class="answer-analysis" aria-live="polite">Awaiting response.</div>`;
    const grid = block.querySelector(".answer-grid");
    const analysis = block.querySelector(".answer-analysis");
    question[1].forEach(([label, result]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.addEventListener("click", () => {
        grid.querySelectorAll("button").forEach(item => item.classList.remove("selected"));
        button.classList.add("selected");
        analysis.classList.remove("revealed");
        analysis.textContent = "Analyzing...";
        window.setTimeout(() => {
          analysis.textContent = `✖ ${result}`;
          analysis.classList.add("revealed");
        }, 420);
      });
      grid.appendChild(button);
    });
    employmentQuestions.appendChild(block);
  });
}

function openEmployment() {
  if (!employmentApplication) return;
  buildEmploymentQuestions();
  employmentApplication.classList.add("open");
  employmentApplication.setAttribute("aria-hidden", "false");
  document.body.classList.add("employment-open");
}

function closeEmployment() {
  if (!employmentApplication) return;
  employmentApplication.classList.remove("open");
  employmentApplication.setAttribute("aria-hidden", "true");
  document.body.classList.remove("employment-open");
}

function drawEmploymentMatches() {
  if (!matchBoard || !matchLines) return;
  const boardRect = matchBoard.getBoundingClientRect();
  matchLines.setAttribute("viewBox", `0 0 ${boardRect.width} ${boardRect.height}`);
  matchLines.innerHTML = "";
  employmentMatches.forEach(pair => {
    const a = matchBoard.querySelector(`.match-node[data-side="left"][data-key="${pair.left}"]`);
    const b = matchBoard.querySelector(`.match-node[data-side="right"][data-key="${pair.right}"]`);
    if (!a || !b) return;
    const ar = a.getBoundingClientRect();
    const br = b.getBoundingClientRect();
    const line = document.createElementNS("http://www.w3.org/2000/svg", "path");
    const x1 = ar.right - boardRect.left;
    const y1 = ar.top + ar.height / 2 - boardRect.top;
    const x2 = br.left - boardRect.left;
    const y2 = br.top + br.height / 2 - boardRect.top;
    const bend = Math.max(28, (x2 - x1) * .48);
    line.setAttribute("d", `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`);
    matchLines.appendChild(line);
  });
}

if (openEmploymentApplication) openEmploymentApplication.addEventListener("click", openEmployment);
if (employmentClose) employmentClose.addEventListener("click", closeEmployment);
if (resumeUpload) resumeUpload.addEventListener("click", () => resumeError.classList.toggle("open"));

if (matchBoard) {
  matchBoard.querySelectorAll(".match-node").forEach(node => {
    node.addEventListener("click", () => {
      if (!selectedMatchNode) {
        selectedMatchNode = node;
        node.classList.add("armed");
        return;
      }
      if (selectedMatchNode.dataset.side === node.dataset.side) {
        selectedMatchNode.classList.remove("armed");
        selectedMatchNode = node;
        node.classList.add("armed");
        return;
      }
      const left = selectedMatchNode.dataset.side === "left" ? selectedMatchNode : node;
      const right = selectedMatchNode.dataset.side === "right" ? selectedMatchNode : node;
      employmentMatches = employmentMatches.filter(pair => pair.left !== left.dataset.key && pair.right !== right.dataset.key);
      employmentMatches.push({ left: left.dataset.key, right: right.dataset.key });
      matchBoard.querySelectorAll(".match-node").forEach(item => item.classList.remove("armed"));
      left.classList.add("matched");
      right.classList.add("matched");
      selectedMatchNode = null;
      drawEmploymentMatches();
    });
  });
}

if (matchSubmit) matchSubmit.addEventListener("click", () => {
  if (!employmentMatches.length) {
    matchResult.textContent = "✖ Refusal to create unsupported connections detected.";
  } else {
    matchResult.innerHTML = "<strong>✖ INDEPENDENT THOUGHT DETECTED.</strong><p>There were no correct answers. The purpose of this exercise was to determine whether you would attempt to create connections without approved direction.</p><p>You did.</p>";
  }
  matchResult.classList.add("open");
});

window.addEventListener("resize", drawEmploymentMatches);

if (employmentForm) employmentForm.addEventListener("submit", event => {
  event.preventDefault();
  employmentForm.classList.add("submitted");
  applicationConfirmation.classList.add("open");
  applicationConfirmation.setAttribute("aria-hidden", "false");
  if (reviewProgress) {
    reviewProgress.style.width = "0%";
    requestAnimationFrame(() => { reviewProgress.style.width = "100%"; });
  }
  clearTimeout(employmentReviewTimer);
  employmentReviewTimer = window.setTimeout(() => {
    applicationConfirmation.classList.remove("open");
    rejectionEmail.classList.add("open");
    rejectionEmail.setAttribute("aria-hidden", "false");
    rejectionEmail.scrollTop = 0;
  }, 5200);
});

if (rejectionClose) rejectionClose.addEventListener("click", () => {
  rejectionEmail.classList.remove("open");
  rejectionEmail.setAttribute("aria-hidden", "true");
  laughingCarl.classList.add("open");
  laughingCarl.setAttribute("aria-hidden", "false");
});


/* GOLDEN ROACH — trophy and manually maintained etched winners' wall. */
(() => {
  const button = document.getElementById("goldenRoachButton");
  const overlay = document.getElementById("goldenRoachOverlay");
  const close = document.getElementById("goldenRoachClose");
  if (!button || !overlay) return;
  const stage = overlay.querySelector('.golden-roach-stage');
  const trophy = overlay.querySelector('.golden-roach-trophy');
  const holder = document.getElementById('goldenRoachHolder');
  if (!stage || !trophy || !holder) return;
  // Newest winning appearance first. null means unconfirmed, never zero wins.
  // GOLDEN ROACH — ONLY WINNER UPDATE LOCATION. Add a new winner at the top.
  // Repeat winner: move its existing entry to the top and increment wins.
  // Keep all previous entries; trophy and wall both read this list.
  const winners = [
    {strain:'Blue Dream', brand:'Fog Cutter', company:'Baked Beans Farm', wins:1},
    {strain:'Coughy Cake', brand:'MAC', company:'Mass Alternative Care', wins:3},
    {strain:'GMO Pie', brand:'Realm', company:'Garden Remedies Cannabis', wins:1},
    {strain:'Cujo’s Revenge', brand:'Fog Cutter', company:'Baked Beans Farm', wins:1},
    {strain:'The Magic Cone', brand:'???', company:'(The Trophy’s Inspiration)', wins:null}
  ];
  const currentHolder = winners[0];
  const art = document.createElement('div');
  art.className = 'golden-roach-object';
  stage.appendChild(art);
  art.append(trophy, holder);
  const holderName = document.createElement('span');
  holderName.className = 'golden-engraved-name';
  holderName.textContent = `${currentHolder.strain} | ${currentHolder.brand}`;
  holder.appendChild(holderName);
  holder.hidden = false;
  holder.removeAttribute('aria-hidden');
  const menu = document.createElement('button');
  menu.type = 'button';
  menu.className = 'golden-roach-history-button';
  menu.setAttribute('aria-label', 'Open Golden Roach winners’ wall');
  menu.setAttribute('aria-expanded', 'false');
  menu.setAttribute('aria-controls', 'goldenRoachHistory');
  menu.innerHTML = '<span aria-hidden="true"><i></i><i></i><i></i></span>';
  art.appendChild(menu);
  const history = document.createElement('section');
  history.id = 'goldenRoachHistory';
  history.className = 'golden-roach-history';
  history.hidden = true;
  history.setAttribute('aria-label', 'Golden Roach winners’ wall');
  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'golden-roach-history-back';
  back.setAttribute('aria-label','Back to Golden Roach trophy');
  back.textContent = '‹';
  const list = document.createElement('ol');
  list.className = 'golden-roach-winners';
  list.setAttribute('aria-label', 'Latest winner first');
  function tallyMarkup(count) {
    if (!Number.isInteger(count) || count < 1) return '';
    let result = '';
    for (let remaining = count; remaining > 0; remaining -= 5) {
      const marks = Math.min(remaining,5);
      result += '<svg viewBox="0 0 58 52" aria-hidden="true" class="golden-tally"><g fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round">';
      for(let n=0;n<Math.min(marks,4);n++) result += `<path d="M${9+n*12} 7 L${7+n*12} 44"/>`;
      if (marks === 5) result += '<path d="M2 38 L53 14"/>';
      result += '</g></svg>';
    }
    return result;
  }
  winners.forEach(winner => {
    const row = document.createElement('li');
    row.className = 'golden-roach-winner';
    const text = document.createElement('div');
    text.className = 'golden-winner-text';
    const name = document.createElement('span');
    name.className = 'golden-engraved-name';
    name.textContent = `${winner.strain} | ${winner.brand}`;
    const company = document.createElement('small');
    company.className = 'golden-engraved-company';
    company.textContent = winner.company;
    text.append(name,company);
    row.appendChild(text);
    if (Number.isInteger(winner.wins) && winner.wins > 0) {
      const tally = document.createElement('span');
      tally.className = 'golden-engraved-tallies';
      tally.setAttribute('role', 'img');
      tally.setAttribute('aria-label', `${winner.wins} Golden Roach wins`);
      tally.innerHTML = tallyMarkup(winner.wins);
      row.appendChild(tally);
    }
    list.appendChild(row);
  });
  history.append(back,list);
  stage.appendChild(history);
  function fitTrophy() {
    if (!trophy.naturalWidth || !trophy.naturalHeight || overlay.hidden) return;
    const bounds = stage.getBoundingClientRect();
    const scale = Math.min(bounds.width/trophy.naturalWidth,bounds.height/trophy.naturalHeight);
    const width = trophy.naturalWidth*scale;
    art.style.width = `${width}px`;
    art.style.height = `${trophy.naturalHeight*scale}px`;
    const baseSize = width * .031;
    holder.style.fontSize = `${baseSize}px`;
    // Fit the inscription to the original plaque, including future long names.
    for (let size = baseSize; size > width * .012 &&
      holderName.scrollWidth > holder.clientWidth; ) {
      size -= .25;
      holder.style.fontSize = `${size}px`;
    }
  }
  function showTrophy(focusMenu = true) {
    history.hidden = true;
    art.hidden = false;
    menu.setAttribute('aria-expanded','false');
    stage.setAttribute('aria-label','Golden Roach trophy');
    fitTrophy();
    if(focusMenu) menu.focus({preventScroll:true});
  }
  function showHistory() {
    art.hidden = true;
    history.hidden = false;
    history.scrollTop = 0;
    menu.setAttribute('aria-expanded','true');
    stage.setAttribute('aria-label','Golden Roach winners’ wall');
    back.focus({preventScroll:true});
  }
  function openRoach() {
    overlay.hidden = false;
    overlay.setAttribute('aria-hidden','false');
    showTrophy(false);
    requestAnimationFrame(() => {overlay.classList.add('open');fitTrophy();});
    document.documentElement.classList.add('golden-roach-open');
    close?.focus({preventScroll:true});
  }
  function closeRoach() {
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden','true');
    document.documentElement.classList.remove('golden-roach-open');
    button.focus({preventScroll:true});
    window.setTimeout(() => {if(!overlay.classList.contains('open')) overlay.hidden=true;},180);
  }
  menu.addEventListener('click',showHistory);
  back.addEventListener('click',() => showTrophy());
  button.addEventListener('click',openRoach);
  close?.addEventListener('click',closeRoach);
  trophy.addEventListener('load',fitTrophy);
  window.addEventListener('resize',fitTrophy,{passive:true});
  overlay.addEventListener('click',event=>{if(event.target===overlay)closeRoach();});
  document.addEventListener('keydown',event=>{
    if(!overlay.classList.contains('open'))return;
    if(event.key==='Escape') {event.preventDefault();if(!history.hidden)showTrophy();else closeRoach();}
    if(event.key==='Tab') {
      const controls = history.hidden ? [close,menu] : [close,back];
      const index=controls.indexOf(document.activeElement);
      event.preventDefault();controls[(index+(event.shiftKey?-1:1)+controls.length)%controls.length]?.focus();
    }
  });
})();


/* Pass It Back R3 — Station-local contact interface and C17 Relay. */
(()=>{
 const home=document.getElementById('home'),open=document.getElementById('c17PassOpen'),form=document.getElementById('c17PassForm');
 if(!home||!open||!form)return;
 const relay='https://script.google.com/macros/s/AKfycbzG5hxgKCa_WklWQD2-gJ6YJlfkukhF5dXV1SjaL_rEgAeCyFxm7CK1rM8mH4jhad-b/exec';
 const nav=open.closest('nav'),core=nav.parentElement,status=form.querySelector('.c17-pass-status');
 const cancel=form.querySelector('.c17-pass-close'),submit=form.querySelector('.c17-pass-submit');
 const nickname=form.elements.namedItem('name'),message=form.elements.namedItem('message'),website=form.elements.namedItem('website');
 let hideTimer,openingFrame,sending=false;
 const inks=[];
 function place(){
  const n=nav.getBoundingClientRect(),c=core.getBoundingClientRect();
  const height=Math.max(n.height,190);
  let top=n.top;
  const vv=window.visualViewport;
  // Preserve the normal Station position. If a mobile keyboard covers it,
  // shift only the contact form upwards into the usable viewport.
  if(vv&&Math.abs(vv.scale-1)<.02&&vv.height<window.innerHeight-80){
   const first=vv.offsetTop+40,last=vv.offsetTop+vv.height-height-35;
   top=Math.max(first,Math.min(top,last));
  }
  Object.assign(form.style,{left:(n.left-c.left)+'px',top:(top-c.top)+'px',width:n.width+'px',height:height+'px'});
 }
 for(const field of form.querySelectorAll('.c17-pass-field')){
  const input=field.querySelector('input,textarea'),ink=field.querySelector('.c17-pass-ink'),phrase=ink.textContent;
  let i=0;
  // Keep whole words together while each letter has its own smoke motion.
  ink.replaceChildren(...phrase.split(/( )/).map(word=>{
   const group=document.createElement('span');
   group.className='c17-pass-word';
   if(word===' '){group.textContent=' ';return group;}
   for(const letter of Array.from(word)){
    const s=document.createElement('span');s.className='c17-pass-letter';s.textContent=letter;
    s.style.setProperty('--delay',Math.min(i*24,480)+'ms');
    s.style.setProperty('--drift',((i%5)-2)*4+'px');
    group.appendChild(s);i++;
   }
   return group;
  }));
  const sync=()=>ink.classList.toggle('c17-smoke',input.value.length>0);
  inks.push(sync);
  input.addEventListener('input',()=>{sync();if(!sending)status.textContent='';});
  sync();
 }
 function close(){
  if(sending)return;
  clearTimeout(hideTimer);cancelAnimationFrame(openingFrame);
  form.classList.remove('c17-pass-visible');form.inert=true;
  home.classList.remove('c17-pass-active');nav.inert=false;
  open.setAttribute('aria-expanded','false');open.focus({preventScroll:true});
  hideTimer=setTimeout(()=>{form.hidden=true;},340);
 }
 open.addEventListener('click',e=>{
  e.preventDefault();clearTimeout(hideTimer);cancelAnimationFrame(openingFrame);
  place();form.hidden=false;form.inert=false;nav.inert=true;
  home.classList.add('c17-pass-active');open.setAttribute('aria-expanded','true');
  inks.forEach(sync=>sync());
  openingFrame=requestAnimationFrame(()=>{form.classList.add('c17-pass-visible');cancel.focus({preventScroll:true});});
 });
 cancel.addEventListener('click',close);
 form.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close();}});
 const reposition=()=>{if(!form.hidden&&!form.inert)place();};
 window.addEventListener('resize',reposition,{passive:true});
 window.visualViewport?.addEventListener('resize',reposition,{passive:true});
 window.visualViewport?.addEventListener('scroll',reposition,{passive:true});
 function busy(on){
  sending=on;submit.disabled=on;cancel.disabled=on;
  nickname.readOnly=on;message.readOnly=on;
  if(on)form.setAttribute('aria-busy','true');else form.removeAttribute('aria-busy');
  submit.textContent=on?'Sending…':'Submit';
 }
 form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(sending||form.inert)return;
  const name=nickname.value.trim(),text=message.value.trim();
  if(!name||!text||name.length>40||text.length>2000){
   status.textContent='Enter a nickname and a message.';
   (!name||name.length>40?nickname:message).focus({preventScroll:true});
   return;
  }
  const body=new URLSearchParams({name,message:text,website:website.value});
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),25000);
  busy(true);status.textContent='';
  document.activeElement?.blur();
  let sent=false;
  try{
   // A simple form POST avoids a CORS preflight. Do not claim success
   // from an opaque response; the relay itself must acknowledge the send.
   const response=await fetch(relay,{
    method:'POST',body,mode:'cors',credentials:'omit',
    redirect:'follow',referrerPolicy:'no-referrer',signal:controller.signal
   });
   if(!response.ok)throw new Error('Relay response unavailable');
   const result=await response.json();
   if(result&&result.ok===true)sent=true;
   else if(result&&result.ok===false)status.textContent='Not sent. Try again in a moment.';
   else throw new Error('Relay acknowledgement unavailable');
  }catch(_){
   status.textContent='Delivery not confirmed. Your message is still here.';
  }finally{
   clearTimeout(timeout);busy(false);
  }
  if(sent){
   form.reset();inks.forEach(sync=>sync());status.textContent='';close();
  }
 });
})();

/* Sacred Glob R1 — Station swipe and independent trophy page */
(()=>{const home=document.getElementById('home'), peep=document.getElementById('c17PeepPage'), glob=document.getElementById('c17GlobPage'), button=document.getElementById('c17GlobButton');if(!home||!peep||!glob||!button)return;
// Station Book R5 — a two-sided, spine-bound leaf with touch-controlled corner deformation.
// Original Station + approved Vesh English letter; all ink is fixed to the leaf.
(function c17InstallStationBook(home, peep, glob) {
  const root=document.documentElement;
  let sheet;
  function makeSheet() {
    const canvas=document.createElement('canvas');
    canvas.id='c17BookSheet';canvas.hidden=true;canvas.setAttribute('aria-hidden','true');
    document.body.appendChild(canvas);return canvas;
  }
  sheet=makeSheet();
  const texture=document.createElement('canvas'), ink=texture.getContext('2d');
  const recto=document.createElement('canvas'), rectoInk=recto.getContext('2d');
  const front=document.createElement('canvas'), frontInk=front.getContext('2d');
  const composite=document.createElement('canvas'), compositeInk=composite.getContext('2d');
  if(!ink||!rectoInk||!frontInk||!compositeInk)return;
  let W=0,H=0,D=1,textureD=2,p=0,dragY=0,gripY=0,gesture=null,frame=0,settling=false,sourceOpen=false;
  let renderer=null,textureDirty=true,pullSpeed=0;
  const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));
  const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
  // Jinx's locked rejection letter, December 24. Exactly two printed faces.
  // The English is retained here for editing; only Veshian appears on screen.
  const pageOne=[
    'EXECUTIVE OFFICE OF THE PRESIDENT',
    'Washington, D.C.',
    'Dear Mr… Jinx:',
    'Following an unusually concerning review of your hand-drawn application, the entire Tesla selection committee has unanimously voted against your participation in our forthcoming interplanetary relocation initiative.',
    'Considering that this expedition may represent humanity’s only opportunity to make a favorable first impression, we have determined that your inclusion would constitute an unnecessary diplomatic risk.',
    'We are attempting to establish contact with intelligent life, Mr. Jinx. Not give it a reason to reconsider.',
    'Your recommendation that spacecraft windows be capable of opening has been forwarded to our engineering department for recreational purposes.',
    'Furthermore, your artificial intelligence assistant’s repeated assurances that you were “getting closer” do not constitute professional references.',
    'Your prospective seat has since been awarded to Taylor Swift’s dog.',
    'Despite its limited vocabulary and tendency to lick itself in public, the committee considers the animal a more appropriate representative of human civilization.'
  ];
  const pageTwo=[
    'In the event that the dog becomes unable to attend, its seat will remain unoccupied.',
    'We cannot reach that decision any more unanimously than we already have.',
    'Regarding your concerns about Earth’s deteriorating condition, we would like to remind you that relocation is a privilege, not a survival guarantee.',
    'Your permanent assignment to Earth has been approved by several distinguished individuals who themselves will not be remaining on Earth.',
    'Should extraterrestrial civilization inquire about the remaining population, we have elected to omit certain details.',
    'You are among those details.',
    'Please refrain from submitting further applications, particularly in crayon.',
    'We wish you all the best in your remaining time on Earth.',
    'Respectfully,',
    'Director of Interplanetary Personnel',
    'Executive Office of the President'
  ];
  // Reuse the canonical A–Z glyph table, including every dot. No new alphabet.
  veshMarkup('');
  const glyphs = veshMarkup.glyphs;
  const forms = Object.fromEntries(Object.entries(glyphs).map(([key,[path,dots]]) =>
    [key,{path:new Path2D(path),dots}]));
  // Lay out both letter-sized faces in the same canonical Veshian alphabet.
  // Word-wrap before painting, keeping the letter unbroken and readable.
  function paintLetter(canvas,ink,letter,headed) {
    textureD=Math.min(2.5,Math.max(1.5,D));
    canvas.width=Math.ceil(W*textureD); canvas.height=Math.ceil(H*textureD);
    ink.setTransform(textureD,0,0,textureD,0,0);
    ink.fillStyle='#080808';ink.fillRect(0,0,W,H);
    const marginX=Math.max(16,W*.052);
    const marginY=Math.max(24,H*.045);
    const avail=W-2*marginX, vertical=H-2*marginY;
    const advance = (c,size) => c===' '?size*.29:(forms[c.toUpperCase()]?size*96/195:size*.30);
    const measure=(line,size)=>[...line].reduce((sum,c)=>sum+advance(c,size),0);
    function layout(size) {
      const rows=[];let y=0;
      for (let i=0;i<letter.length;i++) {
        const words=letter[i].split(' ');let line='';
        for (const word of words) {
          const next=line?line+' '+word:word;
          if (line && measure(next,size)>avail) {rows.push({line,y,heading:headed&&i===0});y+=size*1.13;line=word;}
          else line=next;
        }
        if(line){rows.push({line,y,heading:headed&&i===0});y+=size*1.13;}
        y+=size*(headed&&i===0?.15:.52);
      }
      return {rows,height:y};
    }
    let size=Math.min(23,W*.049), laid=layout(size);
    while(laid.height>vertical && size>5){size-=.2;laid=layout(size);}
    const yStart=marginY+Math.max(0,(vertical-laid.height)/2);
    for(const row of laid.rows) {
      let x=marginX+(row.heading?Math.max(0,(avail-measure(row.line,size))/2):0);
      const y=yStart+row.y;
      for (const ch of row.line) {
        const glyph=forms[ch.toUpperCase()];
        if(glyph) {
          ink.save();ink.translate(x,y);ink.scale(size/195,size/195);
          ink.strokeStyle='#ffffff';ink.lineWidth=8.6;ink.lineCap='round';ink.lineJoin='round';
          ink.stroke(glyph.path);ink.fillStyle='#ffffff';
          for(const [gx,gy] of glyph.dots){ink.beginPath();ink.arc(gx,gy,4.2,0,Math.PI*2);ink.fill();}
          ink.restore();
        } else if(ch!==' ') {
          ink.fillStyle='#ffffff';ink.font=size*.55+'px Georgia,serif';
          ink.fillText(ch,x+size*.02,y+size*.76);
        }
        x+=advance(ch,size);
      }
    }
  }

  // Snapshot only the visible Station front, using its real art and current
  // geometry. Buttons remain real DOM controls until a turn is committed.
  function paintFront() {
    front.width=Math.ceil(W*textureD);front.height=Math.ceil(H*textureD);
    const c=frontInk;
    c.setTransform(textureD,0,0,textureD,0,0);c.fillStyle='#000';c.fillRect(0,0,W,H);
    function visible(el) {
      if(!el||!el.getBoundingClientRect)return false;
      const s=getComputedStyle(el),r=el.getBoundingClientRect();
      return r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden'&&Number(s.opacity)>0;
    }
    function drawImage(img) {
      if(!visible(img)||!img.complete||!img.naturalWidth||!img.naturalHeight)return;
      const r=img.getBoundingClientRect(),s=getComputedStyle(img),parent=img.parentElement;
      c.save();c.globalAlpha=Number(s.opacity)||1;
      if(parent&&parent!==home&&getComputedStyle(parent).overflow==='hidden'){
        const b=parent.getBoundingClientRect();c.beginPath();c.rect(b.left,b.top,b.width,b.height);c.clip();
      }
      if('filter' in c&&s.filter&&s.filter!=='none')c.filter=s.filter;
      let x=r.left,y=r.top,w=r.width,h=r.height;
      if(s.objectFit==='contain'){
        const f=Math.min(w/img.naturalWidth,h/img.naturalHeight);
        const iw=img.naturalWidth*f,ih=img.naturalHeight*f;
        x+=(w-iw)/2;y+=(h-ih)/2;w=iw;h=ih;
      }
      try{c.drawImage(img,x,y,w,h);}catch(_){}
      c.restore();
    }
    for(const node of home.querySelectorAll('.nodes .node')){
      if(!visible(node))continue;
      const s=getComputedStyle(node),r=node.getBoundingClientRect();
      c.save();c.globalAlpha=Number(s.opacity)||1;
      c.fillStyle=s.backgroundColor;c.fillRect(r.left,r.top,r.width,r.height);
      c.strokeStyle=s.borderTopColor;c.lineWidth=parseFloat(s.borderTopWidth)||1;
      c.strokeRect(r.left+c.lineWidth/2,r.top+c.lineWidth/2,r.width-c.lineWidth,r.height-c.lineWidth);
      c.fillStyle=s.color;c.font=s.fontWeight+' '+s.fontSize+' '+s.fontFamily;
      c.textBaseline='middle';c.textAlign='left';
      const letters=[...node.textContent.trim()],spacing=parseFloat(s.letterSpacing)||0;
      const total=letters.reduce((sum,ch)=>sum+c.measureText(ch).width,0)+Math.max(0,letters.length-1)*spacing;
      let x=r.left+(r.width-total)/2;
      for(const ch of letters){c.fillText(ch,x,r.top+r.height/2);x+=c.measureText(ch).width+spacing;}
      c.restore();
    }
    for(const img of home.querySelectorAll('img'))drawImage(img);
    drawImage(document.querySelector('.c17-station-survivor'));
  }

  function measureSheet() {
    const w=Math.max(1,document.documentElement.clientWidth||innerWidth);
    const h=Math.max(1,window.innerHeight||document.documentElement.clientHeight);
    const d=Math.min(2,window.devicePixelRatio||1,Math.sqrt(2600000/(w*h)));
    if(W!==w||H!==h||D!==d||!texture.width){
      W=w;H=h;D=d;
      sheet.width=Math.ceil(W*D);sheet.height=Math.ceil(H*D);
      paintLetter(recto,rectoInk,pageOne,true);paintLetter(texture,ink,pageTwo,false);
      composite.width=front.width=Math.ceil(W*textureD);
      composite.height=front.height=Math.ceil(H*textureD);textureDirty=true;
    }
  }

  // Each horizontal fibre is pinned to the book's left spine. The curl
  // consumes its free length from right to left; no page-wide translation,
  // rotation or floating rectangle. The finger selects which fibres turn
  // first. Each fibre bends around its own radius, making a conical/tapered
  // corner instead of a rigid cylinder. At u=0, position is ALWAYS (0,y,0).
  const PAGE_TRAVEL=2;
  function makeGeometry(progress,dy,gy,velocity,w,h){
    const q=clamp(progress),travel=2*w*q;
    const direction=clamp((.5-gy/h)*1.55+dy/h*2.1,-.88,.88);
    const envelope=Math.min(1,q*11,(1-q)*11);
    const sweep=direction*envelope;
    function row(y){
      const distance=clamp(travel+sweep*(gy-y),0,2*w);
      // Large soft curl when dragged slowly; a tighter spring on a flick.
      const soft=1-.27*clamp(velocity/1.5);
      const radius=Math.max(0,Math.min(w*(.052+.076*Math.sin(Math.PI*distance/(2*w)))*soft,distance/Math.PI,(2*w-distance)/Math.PI*.96));
      const arc=radius*Math.PI,hinge=clamp(w-(distance+arc)/2,0,w);
      return {y,hinge,radius,arc};
    }
    function point(r,u){
      const x=u*w,t=x-r.hinge;
      if(x===0||t<=0)return {x,y:r.y,z:0,angle:0,u,v:r.y/h};
      let angle,z,X;
      if(r.radius>.0001&&t<r.arc){
        angle=t/r.radius;
        X=r.hinge+r.radius*Math.sin(angle);
        z=r.radius*(1-Math.cos(angle));
      }else{
        angle=Math.PI;X=r.hinge+r.arc-t;z=2*r.radius;
      }
      // A selected right-hand corner follows the vertical component too.
      // The offset and projection are zero at the binding and on flat paper.
      const bend=Math.sin(angle/2);
      const corner=dy*Math.pow(u,1.28)*bend*envelope*.76;
      const perspective=1+z/(w*5.5);
      return {x:X*perspective,y:h/2+(r.y+corner-h/2)*perspective,z,angle,u,v:r.y/h};
    }
    return {q,row,point,fade:smooth(q/.15)*smooth((1-q)/.10)};
  }
  // Adaptive material columns: the flat stationary portion, actual bend,
  // and turned-through portion have separate subdivisions. All triangles
  // carry the original material UVs, so the lettering IS part of the paper.
  function mesh(g,rows,flat,bend,tail){
    const cols=flat+bend+tail,verts=[];
    for(let j=0;j<=rows;j++){
      const r=g.row(H*j/rows);
      for(let i=0;i<=cols;i++){
        let x;
        if(i<=flat)x=r.hinge*i/flat;
        else if(i<=flat+bend)x=r.hinge+r.arc*(i-flat)/bend;
        else x=r.hinge+r.arc+(W-r.hinge-r.arc)*(i-flat-bend)/tail;
        verts.push(g.point(r,clamp(x/W)));
      }
    }
    return {verts,cols,rows,flat,bend};
  }
  function makeGL(){
    let gl;
    try{gl=sheet.getContext('webgl',{alpha:true,antialias:true,depth:true,premultipliedAlpha:true});}catch(_){}
    if(!gl)return null;
    const vs='attribute vec3 aPosition;attribute vec2 aUV;attribute float aAngle;varying vec2 vUV;varying float vAngle;void main(){gl_Position=vec4(aPosition,1.0);vUV=aUV;vAngle=aAngle;}';
    const fs='precision mediump float;uniform sampler2D uStation;uniform sampler2D uRecto;uniform sampler2D uVerso;uniform float uFade;varying vec2 vUV;varying float vAngle;void main(){vec3 c=gl_FrontFacing?mix(texture2D(uStation,vUV).rgb,texture2D(uRecto,vUV).rgb,uFade):texture2D(uVerso,vec2(1.0-vUV.x,vUV.y)).rgb;float b=max(0.0,sin(vAngle));float sheen=pow(b,3.0);gl_FragColor=vec4(c*(1.0-.35*b)+vec3(.145*sheen),1.0);}';
    function compile(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(s));return s;}
    try{
      const program=gl.createProgram();
      gl.attachShader(program,compile(gl.VERTEX_SHADER,vs));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fs));gl.linkProgram(program);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program));
      const rows=32,flat=6,bend=36,tail=12,cols=flat+bend+tail;
      const vertices=new Float32Array((rows+1)*(cols+1)*6),indices=new Uint16Array(rows*cols*6);
      for(let j=0,k=0;j<rows;j++)for(let i=0;i<cols;i++){
        const a=j*(cols+1)+i,b=a+cols+1;indices.set([a,b,a+1,a+1,b,b+1],k);k+=6;
      }
      const vb=gl.createBuffer(),ib=gl.createBuffer(),textures=[gl.createTexture(),gl.createTexture(),gl.createTexture()];
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
      const attribs=[['aPosition',3,0],['aUV',2,12],['aAngle',1,20]].map(([n,k,o])=>[gl.getAttribLocation(program,n),k,o]);
      const fade=gl.getUniformLocation(program,'uFade');
      gl.useProgram(program);
      for(const [i,name] of ['uStation','uRecto','uVerso'].entries())gl.uniform1i(gl.getUniformLocation(program,name),i);
      function upload(){
        [front,recto,texture].forEach((src,i)=>{
          gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,textures[i]);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
          gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
          gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
        });
      }
      return {type:'webgl',draw(g){
        if(gl.isContextLost())throw new Error('paper graphics context lost');
        const {verts}=mesh(g,rows,flat,bend,tail);
        let i=0;
        for(const m of verts){vertices.set([2*m.x/W-1,1-2*m.y/H,-m.z/W,m.u,m.v,m.angle],i);i+=6;}
        gl.viewport(0,0,sheet.width,sheet.height);gl.clearColor(0,0,0,0);gl.clearDepth(1);
        gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
        gl.useProgram(program);if(textureDirty){upload();textureDirty=false;}
        gl.uniform1f(fade,g.fade);
        gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.DYNAMIC_DRAW);
        for(const [loc,n,o] of attribs){gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,n,gl.FLOAT,false,24,o);}
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
      }};
    }catch(_){return null;}
  }
  // Canvas fallback uses the very same bound mesh (not a CSS slide). The
  // unbent region uses one fixed polygon; only the curved material is tiled.
  function make2D(){
    let c=sheet.getContext('2d');
    if(!c){
      const old=sheet;sheet=makeSheet();sheet.width=Math.ceil(W*D);sheet.height=Math.ceil(H*D);sheet.hidden=old.hidden;old.remove();c=sheet.getContext('2d');
    }
    if(!c)return null;
    function path(points){
      c.beginPath();c.moveTo(points[0].x,points[0].y);
      for(let i=1;i<points.length;i++)c.lineTo(points[i].x,points[i].y);c.closePath();
    }
    function tri(a,b,d){
      const cross=(b.x-a.x)*(d.y-a.y)-(b.y-a.y)*(d.x-a.x);
      if(Math.abs(cross)<.018)return;
      const rev=cross<0,src=rev?texture:composite;
      const ax=(rev?1-a.u:a.u)*W,ay=a.v*H,bx=(rev?1-b.u:b.u)*W,by=b.v*H,dx=(rev?1-d.u:d.u)*W,dy=d.v*H;
      const u=bx-ax,v=by-ay,s=dx-ax,t=dy-ay,den=u*t-v*s;
      if(Math.abs(den)<.0001)return;
      const X=b.x-a.x,Y=b.y-a.y,Z=d.x-a.x,Q=d.y-a.y;
      const A=(X*t-Z*v)/den,C=(Z*u-X*s)/den,B=(Y*t-Q*v)/den,E=(Q*u-Y*s)/den;
      const tx=a.x-A*ax-C*ay,ty=a.y-B*ax-E*ay;
      c.save();c.setTransform(D,0,0,D,0,0);
      // Small overlap keeps antialiasing hairlines from appearing between
      // adjacent micro-triangles. Source coordinates themselves never drift.
      const cx=(a.x+b.x+d.x)/3,cy=(a.y+b.y+d.y)/3;
      const expand=m=>{const f=.55/Math.max(.55,Math.hypot(m.x-cx,m.y-cy));return{x:m.x+(m.x-cx)*f,y:m.y+(m.y-cy)*f};};
      path([expand(a),expand(b),expand(d)]);c.clip();
      c.setTransform(D*A,D*B,D*C,D*E,D*tx,D*ty);
      const sx=Math.max(0,Math.min(ax,bx,dx)-1),sy=Math.max(0,Math.min(ay,by,dy)-1);
      const ex=Math.min(W,Math.max(ax,bx,dx)+1),ey=Math.min(H,Math.max(ay,by,dy)+1);
      if(ex>sx&&ey>sy)c.drawImage(src,sx*src.width/W,sy*src.height/H,(ex-sx)*src.width/W,(ey-sy)*src.height/H,sx,sy,ex-sx,ey-sy);
      const bend=Math.max(0,Math.sin((a.angle+b.angle+d.angle)/3));
      if(bend>.02){c.fillStyle='rgba(0,0,0,'+(.35*bend)+')';c.fillRect(0,0,W,H);c.fillStyle='rgba(200,200,200,'+(.185*Math.pow(bend,3))+')';c.fillRect(0,0,W,H);}
      c.restore();
    }
    return {type:'canvas2d',draw(g){
      compositeInk.setTransform(1,0,0,1,0,0);compositeInk.globalAlpha=1;
      compositeInk.drawImage(front,0,0);compositeInk.globalAlpha=g.fade;compositeInk.drawImage(recto,0,0);compositeInk.globalAlpha=1;
      c.setTransform(D,0,0,D,0,0);c.clearRect(0,0,W,H);
      const {verts,cols,rows,flat}=mesh(g,12,1,22,3);
      const points=[{x:0,y:0}];
      for(let j=0;j<=rows;j++)points.push(verts[j*(cols+1)+flat]);
      points.push({x:0,y:H});
      c.save();path(points);c.clip();c.drawImage(composite,0,0,W,H);c.restore();
      const list=[];
      for(let j=0;j<rows;j++)for(let i=flat;i<cols;i++){
        const a=verts[j*(cols+1)+i],b=verts[j*(cols+1)+i+1],d=verts[(j+1)*(cols+1)+i],e=verts[(j+1)*(cols+1)+i+1];
        list.push([a,b,d],[b,e,d]);
      }
      list.sort((a,b)=>(a[0].z+a[1].z+a[2].z)-(b[0].z+b[1].z+b[2].z));
      for(const t of list)tri(...t);
      textureDirty=false;
    }};
  }
  function ensureRenderer(){if(!renderer)renderer=makeGL()||make2D();return !!renderer;}
  function draw(){
    if(!renderer)return false;
    const g=makeGeometry(p,dragY,gripY,pullSpeed,W,H);
    try{renderer.draw(g);return true;}
    catch(_){
      if(renderer.type==='webgl')try{renderer=make2D();if(renderer){renderer.draw(g);return true;}}catch(_){}
      renderer=null;finish(sourceOpen);return false;
    }
  }
  function scheduleDraw(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw();});}

  function finish(open){
    if(frame)cancelAnimationFrame(frame);frame=0;
    p=open?1:0;gesture=null;settling=false;
    sheet.hidden=true;peep.style.removeProperty('clip-path');peep.classList.remove('c17-book-turning');
    peep.hidden=!open;root.classList.remove('c17-book-active');
  }
  function settle(open){
    if(frame)cancelAnimationFrame(frame);frame=0;gesture=null;settling=true;
    const from=p,to=open?1:0,start=performance.now(),initialY=dragY;
    const duration=220+Math.abs(to-from)*480;
    function step(now){
      const t=clamp((now-start)/duration),ease=1-Math.pow(1-t,3);
      p=from+(to-from)*ease;dragY=initialY*(1-ease);pullSpeed*=.91;
      if(!draw())return;
      if(t<1)frame=requestAnimationFrame(step);else finish(open);
    }
    frame=requestAnimationFrame(step);
  }
  const controls='button,a,input,textarea,select,form,label,[role="button"],[contenteditable="true"]';
  function eligible(target){
    if(settling||gesture||!target||!target.closest||target.closest(controls))return null;
    if(!home.classList.contains('open')||root.classList.contains('c17-trust-transition')||
      root.classList.contains('c17-drawing-open')||home.classList.contains('c17-pass-active')||
      !glob.hidden||document.getElementById('goldenRoachOverlay')?.hidden===false||
      document.getElementById('jinxCardOverlay')?.hidden===false)return null;
    const reverse=!peep.hidden;
    return (reverse?peep:home).contains(target)?{reverse}:null;
  }
  function begin(target,x,y,id,kind){
    const ok=eligible(target);if(!ok)return false;
    // Record the contact immediately. Normal taps and vertical gestures
    // do not create textures or initialize a graphics context.
    sourceOpen=ok.reverse;
    gesture={id,kind,reverse:ok.reverse,x,y,lastX:x,lastT:performance.now(),velocity:0,started:false};
    p=ok.reverse?1:0;gripY=y;dragY=0;pullSpeed=0;
    return true;
  }
  function move(x,y,id,kind){
    const g=gesture;if(!g||g.id!==id||g.kind!==kind)return false;
    const dx=x-g.x,dy=y-g.y,along=g.reverse?dx:-dx;
    const first=!g.started;
    if(first){
      if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)*1.28){gesture=null;return false;}
      if(along< -12){gesture=null;return false;}
      if(along<7||Math.abs(dx)<Math.abs(dy)*1.05)return false;
      // Claim only deliberate horizontal motion. Render the first bent frame
      // before revealing the underlying bunny, preventing a blank flash.
      try{
        measureSheet();
        if(!ensureRenderer()){gesture=null;return false;}
        paintFront();textureDirty=true;gripY=clamp(g.y,0,H);
      }catch(_){gesture=null;renderer=null;return false;}
      g.started=true;
    }
    const now=performance.now(),dt=Math.max(1,now-g.lastT);
    g.velocity=(g.lastX-x)/dt;pullSpeed=pullSpeed*.65+Math.min(2.3,Math.abs(g.velocity))*.35;
    g.lastX=x;g.lastT=now;
    // A horizontal swipe anywhere in empty space. Dragging backward is
    // continuous: the same material points return the way they came.
    p=clamp((g.reverse?1:0)-dx/(W*PAGE_TRAVEL));
    dragY=clamp(dy,-H*.24,H*.24);
    if(first){
      sheet.hidden=false;
      if(!draw()){finish(sourceOpen);return false;}
      peep.style.removeProperty('clip-path');peep.hidden=false;
      peep.classList.add('c17-book-turning');
      root.classList.add('c17-book-active');
    }else scheduleDraw();
    return true;
  }
  function end(id,kind,cancelled=false){
    const g=gesture;if(!g||g.id!==id||g.kind!==kind)return false;
    if(!g.started){gesture=null;return false;}
    const speed=performance.now()-g.lastT<110?g.velocity:0;
    const travel=p*PAGE_TRAVEL;
    const open=cancelled?g.reverse:g.reverse?!((1-p)*PAGE_TRAVEL>.30||speed<-.48):(travel>.30||speed>.48);
    settle(open);return true;
  }

  // Mobile Safari gets an explicit, non-passive TouchEvent route. It does
  // not depend on pointer capture, a tiny hitbox, or a mouse event.
  document.addEventListener('touchstart',e=>{
    if(e.touches.length!==1){if(gesture?.kind==='touch')end(gesture.id,'touch',true);return;}
    const t=e.changedTouches[0];if(t)begin(e.target,t.clientX,t.clientY,t.identifier,'touch');
  },{capture:true,passive:true});
  document.addEventListener('touchmove',e=>{
    if(gesture?.kind!=='touch')return;
    if(e.touches.length!==1){end(gesture.id,'touch',true);return;}
    const t=Array.from(e.changedTouches).find(t=>t.identifier===gesture.id);
    if(t&&move(t.clientX,t.clientY,t.identifier,'touch')&&e.cancelable)e.preventDefault();
  },{capture:true,passive:false});
  document.addEventListener('touchend',e=>{
    if(gesture?.kind!=='touch')return;
    const t=Array.from(e.changedTouches).find(t=>t.identifier===gesture.id);
    if(t&&end(t.identifier,'touch')&&e.cancelable)e.preventDefault();
  },{capture:true,passive:false});
  document.addEventListener('touchcancel',e=>{
    if(gesture?.kind==='touch')end(gesture.id,'touch',true);
  },{capture:true,passive:true});
  // Mouse/pen are independent; touch never double-fires through PointerEvent.
  document.addEventListener('pointerdown',e=>{
    if(e.pointerType==='touch'||!e.isPrimary||e.button!==0)return;
    if(begin(e.target,e.clientX,e.clientY,e.pointerId,'pointer')){
      try{(sourceOpen?peep:home).setPointerCapture(e.pointerId);}catch(_){}
    }
  },true);
  document.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    if(move(e.clientX,e.clientY,e.pointerId,'pointer')&&e.cancelable)e.preventDefault();
  },{capture:true,passive:false});
  document.addEventListener('pointerup',e=>{if(e.pointerType!=='touch')end(e.pointerId,'pointer');},true);
  document.addEventListener('pointercancel',e=>{if(e.pointerType!=='touch')end(e.pointerId,'pointer',true);},true);
  document.addEventListener('lostpointercapture',e=>{if(gesture?.kind==='pointer')end(e.pointerId,'pointer',true);},true);
  // If a second contact, rotation, tab change or Escape interrupts the turn,
  // always restore the original stable screen, never strand a half-page.
  addEventListener('resize',()=>{if(gesture||settling)finish(sourceOpen);},{passive:true});
  addEventListener('blur',()=>{if(gesture||settling)finish(sourceOpen);});
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&(gesture||settling))finish(sourceOpen);});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&(gesture?.started||settling)){e.preventDefault();e.stopImmediatePropagation();finish(sourceOpen);}
  },true);
})(home,peep,glob);


// Sacred Glob R5 — winners registry. Add only verified awards here, newest first.
// Each entry is {strain: '...', brand: '...'}; no fabricated winners.
const C17_GLOB_WINNERS = [{strain:'Night Terror OG',brand:'Roots Refined'}];
const art=glob.querySelector('.c17-glob-art');
const grooves=document.getElementById('c17GlobGrooves');
const back=document.getElementById('c17GlobBack');
const smoke=document.getElementById('c17GlobSmoke');
const canvas=document.getElementById('c17GlobVapor');
const winners=document.getElementById('c17GlobWinners');
const vent=document.getElementById('c17GlobVent');
const heading=document.getElementById('c17GlobWinnersHeading');
const roster=document.getElementById('c17GlobRoster');
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
let stage='closed',frame=0,startAt=0,lastPaint=0,W=0,H=0,clouds=[],jets=[],sources=[];
// Deliberate ceremonial pacing: the jets themselves retain their pressure,
// while the atmospheric buildup and exhaust have time to breathe.
const FILL_MS=4000,VENT_MS=5000;
let scene=null,ctx=null;
try{ctx=canvas.getContext('2d',{alpha:true});}catch(_){}
const tau=Math.PI*2,clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const ease=n=>{n=clamp(n);return n*n*(3-2*n);};
const mix=(a,b,t)=>a+(b-a)*t;
function rng(seed){return()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};}
// A small set of reusable, organic, feather-edged volumetric smoke textures.
// Generated once, never read back per animation frame. Canvas stays transparent
// until the vapor reaches full-screen opacity.
function makePuff(seed,tone){
  const size=148,tex=document.createElement('canvas');tex.width=tex.height=size;
  const g=tex.getContext('2d');if(!g)return tex;
  const rand=rng(seed),grids=[5,9,17,33].map(n=>({n,vals:Float32Array.from({length:n*n},()=>rand())}));
  function noise(grid,u,v){
    const n=grid.n,x=clamp(u,0,.99999)*(n-1),y=clamp(v,0,.99999)*(n-1),ix=Math.floor(x),iy=Math.floor(y),fx=ease(x-ix),fy=ease(y-iy);
    const i=iy*n+ix;return mix(mix(grid.vals[i],grid.vals[i+1],fx),mix(grid.vals[i+n],grid.vals[i+n+1],fx),fy);
  }
  const im=g.createImageData(size,size);
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
    let u=(x+.5)/size,v=(y+.5)/size,dx=u*2-1,dy=v*2-1;
    const r=Math.hypot(dx,dy),angle=Math.atan2(dy,dx),b=noise(grids[0],u,v);
    const warp=.12*Math.sin(angle*3+seed)+.08*Math.cos(angle*5-seed)+.12*(b-.5);
    const envelope=ease((1-r+warp)/.58)*ease((1-Math.max(Math.abs(dx),Math.abs(dy)))/.14);
    const f=b*.49+noise(grids[1],u,v)*.29+noise(grids[2],u,v)*.16+noise(grids[3],u,v)*.06;
    const density=ease((f-.18)/.53),vein=Math.abs(f-.51);
    const light=clamp(tone+26*(f-.5)+8*(1-vein),0,255);
    const i=(y*size+x)*4;im.data[i]=im.data[i+1]=im.data[i+2]=light;
    im.data[i+3]=Math.round(255*envelope*density*.95);
  }
  g.putImageData(im,0,0);return tex;
}
let textures=null;
function dimensions(){
  const r=smoke.getBoundingClientRect(),s=Math.min(1,760/Math.max(r.width||1,r.height||1));
  W=Math.max(1,Math.round(r.width*s));H=Math.max(1,Math.round(r.height*s));
  canvas.width=W;canvas.height=H;
  // The artwork's three black grooves, measured in the approved 887 × 1774 PNG.
  // Map the actual contained image to canvas pixels, not the button hit area.
  const img=art.querySelector('img'),a=img.getBoundingClientRect();
  const iw=img.naturalWidth||887,ih=img.naturalHeight||1774;
  const fit=Math.min(a.width/iw,a.height/ih),aw=iw*fit,ah=ih*fit;
  const ax=a.left+(a.width-aw)/2,ay=a.top+(a.height-ah)/2;
  sources=[327,350,372].map(y=>({
    x:(ax+aw*(440/887)-r.left)*W/Math.max(1,r.width),
    y:(ay+ah*(y/1774)-r.top)*H/Math.max(1,r.height)
  }));
}
function initializeClouds(){
  if(!textures&&ctx)try{textures=Array.from({length:10},(_,i)=>makePuff(6247+i*109,i%4===0?175:i%3===0?224:250));}catch(_){textures=null;}
  const rand=rng(1717);
  clouds=Array.from({length:36},(_,i)=>({
    u:((i%6)+.5+(rand()-.5)*.76)/6,
    v:(Math.floor(i/6)+.5+(rand()-.5)*.8)/6,
    birth:.12+(i%9)*.029, nozzle:i%3,
    phase:rand()*tau,size:.48+rand()*.49,spin:(rand()-.5)*.42,
    speed:.5+rand()*.8,tex:i%10,alpha:.42+rand()*.36
  }));
  // Each groove emits a continuous train of fast, near-white vapor packets.
  // Independent seeds and slightly fanned angles make the three jets distinct
  // at the mouth; they broaden, roll and mingle instead of leaving hard lines.
  jets=[];
  for(let j=0;j<3;j++)for(let i=0;i<132;i++){
    jets.push({nozzle:j,birth:i*.017+j*.003,phase:rand()*tau,
      speed:.82+rand()*.36,spread:(rand()-.5)*.28,spin:(rand()-.5)*1.5,
      tex:[2,4,5,7,8,9][Math.floor(rand()*6)],alpha:.65+rand()*.30});
  }
}
function puff(c,x,y,size,rotation,alpha,stretch=1,squash=1){
  if(!textures||alpha<.006||size<.6)return;
  ctx.save();ctx.globalAlpha=clamp(alpha);ctx.translate(x,y);ctx.rotate(rotation);
  ctx.drawImage(textures[c.tex],-size*stretch*.5,-size*squash*.5,size*stretch,size*squash);ctx.restore();
}
function resting(c,t){
  const m=Math.min(W,H),size=Math.max(m*.8,Math.max(W,H)*.30)*c.size;
  return {x:W*c.u+m*.10*Math.sin(c.phase+t*.26*c.speed),y:H*c.v+m*.085*Math.cos(c.phase+t*.21*c.speed),size,rotation:c.phase+t*c.spin*.18};
}
function fogColor(y,alpha){
  const light=Math.round(mix(247,232,clamp(y)));
  return 'rgba('+light+','+light+','+Math.max(0,light-2)+','+clamp(alpha)+')';
}
function drawField(t,p){
  const origin=sources[1];
  const m=Math.min(W,H);
  // Broad overlapping turbulent lobes follow the pressurized plumes.
  // Their soft edges prevent a single circular glow or a bottom-screen wipe.
  const front=ease((p-.23)/.77);
  if(front>0){
    for(let i=0;i<5;i++){
      const phase=i*tau/5;
      const x=origin.x-m*.22*(1-front)+Math.cos(phase)*m*.36*front;
      const y=origin.y+Math.sin(phase)*H*.28*front+H*.14*front;
      const r=Math.max(1,Math.max(W,H)*(.18+.62*front)*ease(front*1.9));
      const alpha=ease(front*1.65)*.72;
      const g=ctx.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,fogColor(.25,alpha));
      g.addColorStop(.35,fogColor(.45,alpha*.81));
      g.addColorStop(1,fogColor(.7,0));
      ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    }
  }
  // Ease the thickened cloud to a fully opaque, readable vapor field.
  const cover=ease((p-.69)/.31);
  if(cover>0){
    const g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,fogColor(0,cover));g.addColorStop(1,fogColor(1,cover));
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  }
  // The individual rolling clouds flow from their respective grooves and
  // fan out into independently drifting volumes.
  for(const c of clouds){
    const d=resting(c,t),q=stage==='open'?1:ease((p-c.birth)/(1-c.birth));
    if(q<=0)continue;
    const nozzle=sources[c.nozzle],spiral=Math.sin((1-q)*Math.PI*1.7+c.phase)*m*.22*Math.sin(Math.PI*q);
    const curl=Math.sin(t*.92+c.phase)*m*.052*Math.sin(Math.PI*q);
    const x=mix(nozzle.x,d.x,q)+spiral+curl,y=mix(nozzle.y,d.y,q)-m*.15*Math.sin(Math.PI*q)+curl*.5;
    puff(c,x,y,d.size*(.20+.80*q),d.rotation+Math.sin(q*Math.PI)*.6,c.alpha*ease(q*3.5));
  }
}
function drawJets(t,p){
  const m=Math.min(W,H),spacing=Math.max(2,(sources[2].y-sources[0].y)/2);
  const show=1-ease((p-.33)/.38);
  if(show<=0)return;
  // The newest vapor is continuously sampled at closely spaced intervals
  // so the lips of the slits remain visibly attached to their streams.
  // Older packets then broaden, separate into eddies, and lose momentum.
  function packet(c,age,weight){
    const q=age/.80,n=sources[c.nozzle];
    const dist=m*.66*(1-Math.exp(-age*2.8))*c.speed;
    const angle=Math.PI+(1-c.nozzle)*.19+c.spread*ease(q)+.13*Math.sin(c.phase+age*5)*ease(q);
    const x=n.x+Math.cos(angle)*dist;
    const y=n.y+Math.sin(angle)*dist-m*.26*q*q+
      Math.sin(c.phase+age*10)*m*.075*q*q;
    const size=spacing*(.86+q*12)+m*.14*q*q;
    const alpha=c.alpha*show*(1-ease((q-.57)/.43))*weight;
    puff(c,x,y,size,angle+q*c.spin,alpha,mix(2.3,1,q),mix(.76,1,q));
  }
  for(const c of jets){
    const age=t-c.birth;
    if(age<.075||age>.80)continue;
    packet(c,age,Math.min(1,.55+(age-.075)*12));
  }
  for(let j=0;j<3;j++){
    const start=j*.003,reach=Math.min(.095,Math.max(0,t-start));
    if(reach<=0)continue;
    for(let k=0;k<=Math.floor(reach/.005);k++){
      const age=k*.005;
      const c={nozzle:j,phase:j*1.8+t*8,speed:1,
        spread:.09*Math.sin(t*14+j+age*30),spin:0,tex:[2,4,8][(k+j)%3],alpha:.72};
      packet(c,age,1-ease((age-.06)/.035)*.72);
    }
  }

}
function draw(t,p){
  if(!ctx)return;
  ctx.clearRect(0,0,W,H);
  if(stage==='filling'||stage==='open'){
    const fill=stage==='open'?1:p;
    drawField(t,fill);
    if(stage==='filling')drawJets(t,fill);
  }else if(stage==='venting'){
    // The X is just the switch. The *whole top edge* is the vent.
    // Lift the existing field as one gently rising mass, with a feathered
    // trailing edge. No horizontal attraction, convergence or shrinking.
    const flow=p-.25*Math.sin(tau*p)/tau,dy=H*1.25*flow;
    const feather=H*.30,edge=H-dy+feather*.5;
    if(edge>0){
      const g=ctx.createLinearGradient(0,0,0,Math.max(1,edge));
      for(let i=0;i<=16;i++){
        const f=i/16,y=f*edge,opacity=1-ease((y-(edge-feather))/feather);
        // Start on the identical held field; feather only its retreating edge.
        const a=mix(1,opacity,ease(p/.10));
        g.addColorStop(f,fogColor((y+dy)/H,a));
      }
      ctx.fillStyle=g;ctx.fillRect(0,0,W,Math.min(H,edge));
    }
    for(let i=0;i<clouds.length;i++){
      const c=clouds[i],heldAt=scene?.heldAt||FILL_MS/1000;
      // Keep the small turbulent movement alive throughout the exit.
      const d=resting(c,heldAt+t*.58);
      const drift=Math.sin(c.phase+p*3)-Math.sin(c.phase);
      const x=d.x+Math.min(W,H)*.045*drift*p;
      // A few wisps lag behind the main cloud. They rise in their own lanes
      // and thin out naturally instead of being contracted into the X.
      const trailing=c.v>.61&&i%4===0;
      const rise=trailing?.67+.08*c.speed:.90+.13*c.speed;
      const curl=Math.sin(c.phase+p*5)*H*.023*Math.sin(Math.PI*p);
      const y=d.y-dy*rise+curl;
      const opacity=c.alpha*(1-ease((p-(trailing?.88:.79))/(trailing?.12:.21)));
      puff(c,x,y,d.size*(1+.10*p),d.rotation+p*c.spin*.48,opacity);
    }
  }
}
function populateRoster(){
  roster.replaceChildren();
  if(!C17_GLOB_WINNERS.length){
    const empty=document.createElement('li');empty.className='c17-glob-empty';empty.textContent='No winners yet.';roster.append(empty);return;
  }
  for(const row of C17_GLOB_WINNERS){
    const item=document.createElement('li'),strain=document.createElement('strong'),brand=document.createElement('span');
    strain.textContent=row.strain;brand.textContent=row.brand;item.append(strain,brand);roster.append(item);
  }
}
function stopFrame(){if(frame)cancelAnimationFrame(frame);frame=0;lastPaint=0;}
function resetSmoke(restoreFocus=false){
  stopFrame();stage='closed';scene=null;smoke.hidden=true;smoke.className='c17-glob-smoke';
  winners.inert=true;winners.setAttribute('aria-hidden','true');grooves.setAttribute('aria-expanded','false');
  art.inert=false;back.inert=false;
  if(ctx)ctx.clearRect(0,0,W,H);
  if(restoreFocus&&!glob.hidden)grooves.focus({preventScroll:true});
}
function tick(now){
  frame=0;if(stage==='closed'||document.hidden)return;
  if(!startAt)startAt=now;
  const elapsed=now-startAt,t=elapsed/1000,interval=stage==='open'?45:33;
  if(now-lastPaint>=interval||!lastPaint){
    lastPaint=now;
    if(stage==='filling'){
      const p=clamp(elapsed/FILL_MS);draw(t,p);
      if(p>=1){
        stage='open';scene.heldAt=t;startAt=now;smoke.classList.add('c17-glob-smoke-open');
        winners.inert=false;winners.removeAttribute('aria-hidden');vent.focus({preventScroll:true});
      }
    }else if(stage==='open'){
      scene.heldAt=t+FILL_MS/1000;draw(scene.heldAt,1);
    }else if(stage==='venting'){
      const p=clamp(elapsed/VENT_MS);draw(t,p);
      if(p>=1){resetSmoke(true);return;}
    }
  }
  if(stage!=='closed'&&ctx&&!reduce.matches)frame=requestAnimationFrame(tick);
}
function run(){stopFrame();startAt=0;frame=requestAnimationFrame(tick);}
function showWinners(){
  if(stage!=='closed'||glob.hidden)return;
  populateRoster();
  stage='filling';scene={heldAt:FILL_MS/1000};smoke.hidden=false;smoke.className='c17-glob-smoke';
  grooves.setAttribute('aria-expanded','true');art.inert=true;back.inert=true;
  winners.inert=true;winners.setAttribute('aria-hidden','true');
  dimensions();
  if(!ctx||reduce.matches){
    stage='open';smoke.classList.add('c17-glob-smoke-instant','c17-glob-smoke-open');
    winners.inert=false;winners.removeAttribute('aria-hidden');vent.focus({preventScroll:true});return;
  }
  initializeClouds();run();
}
function ventWinners(){
  if(stage!=='open')return;
  if(!ctx||reduce.matches||smoke.classList.contains('c17-glob-smoke-instant')){resetSmoke(true);return;}
  stage='venting';smoke.classList.remove('c17-glob-smoke-open');smoke.classList.add('c17-glob-smoke-venting');
  winners.inert=true;winners.setAttribute('aria-hidden','true');run();
}
grooves.addEventListener('click',showWinners);
vent.addEventListener('click',ventWinners);
window.addEventListener('resize',()=>{if(stage!=='closed'){dimensions();if(stage==='open'&&ctx&&!reduce.matches)draw(scene?.heldAt||FILL_MS/1000,1);}});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden){stopFrame();return;}
  if(stage==='venting'){resetSmoke(true);return;}
  if(stage==='filling'){stage='open';smoke.classList.add('c17-glob-smoke-open');winners.inert=false;winners.removeAttribute('aria-hidden');}
  if(stage==='open'&&ctx&&!reduce.matches){dimensions();run();}
});
reduce.addEventListener?.('change',()=>{
  if(!reduce.matches)return;
  if(stage==='venting')resetSmoke(true);
  else if(stage!=='closed'){stopFrame();stage='open';smoke.classList.add('c17-glob-smoke-instant','c17-glob-smoke-open');winners.inert=false;winners.removeAttribute('aria-hidden');vent.focus({preventScroll:true});}
});
// Preserve the approved Station / trophy / peephole navigation.
button.addEventListener('click',()=>{glob.hidden=false;});
const close=()=>{resetSmoke();glob.hidden=true;};
back.addEventListener('click',close);
document.addEventListener('keydown',e=>{
  if(e.key!=='Escape')return;
  if(!glob.hidden){
    if(stage==='open')ventWinners();
    else if(stage==='filling')resetSmoke(true);
    else if(stage==='closed')close();
  }else if(!peep.hidden)peep.hidden=true;
});
document.getElementById('survivorChalk').addEventListener('click',()=>{peep.hidden=true;});})();
