/**
 * The hero scene, drawn with WebGL: gold petals gather into the shape of a voice on the
 * left, then leave it one by one and settle into written lines on the right.
 * Scrolling settles the whole voice into lines. All movement is worked out on the
 * graphics chip, so the page's own thread only passes a few numbers per frame.
 */

export interface VoiceInput {
  /** 0 to 1. Raised while the main button is hovered or focused, so the voice gets louder. */
  level: number;
  /** Set to true to send one pulse through the voice. */
  pulse: boolean;
}

const VERTEX = `
attribute vec4 aRandom;   // four random numbers, 0 to 1
attribute vec4 aSlot;     // x and y of the petal's place in a line, its reading order, 1 if it writes
attribute vec2 aBar;      // x of its bar in the waveform (below -900 if loose), height within the bar -1 to 1
uniform vec2 uSize;       // canvas size in CSS pixels
uniform float uRatio, uTime, uSettle, uIntro, uLevel, uPulse, uCentre, uTall, uSplit;
uniform vec2 uPointer;    // x in pixels, strength
varying float vAlpha, vAngle, vSquash, vLight, vSoft;

const float TAU = 6.2831853;
const float CYCLE = 15.0;  // seconds to write the whole block once
const float FLIGHT = 0.17; // share of the cycle a petal spends in the air

// How loud the voice is at x: syllables that travel to the right, with short pauses.
float loudness(float x, float t) {
  float n = x / 190.0;
  float syllable = pow(abs(sin(n * 5.6 - t * 1.9) * 0.66 + sin(n * 9.4 - t * 2.6 + 1.7) * 0.34), 1.25);
  float phrase = 0.4 + 0.75 * smoothstep(-0.7, 0.6, sin(n * 1.1 - t * 0.7));
  float near = exp(-pow((x - uPointer.x) / 130.0, 2.0)) * uPointer.y;
  float ring = exp(-pow((x - uPulse * (uSize.x + 500.0) + 250.0) / 120.0, 2.0)) * step(0.001, uPulse);
  return (0.06 + 0.94 * syllable) * phrase * (0.78 + 0.45 * uLevel) + near * 0.3 + ring * 0.55;
}

vec3 inVoice(float x, vec4 r, float t) {
  float spread = (r.y * 2.0 - 1.0);
  spread = sign(spread) * pow(abs(spread), 1.25);
  float y = spread * min(loudness(x, t), 1.25) * uTall * 0.5;
  y += sin(t * (0.6 + r.z) + r.w * TAU) * 4.0;
  return vec3(x, y, (r.z - 0.5) * 340.0);
}

// A place in the waveform: upright bars that rise and fall with the voice.
vec3 inBar(vec2 bar, vec4 r, float t) {
  float reach = 7.0 + min(loudness(bar.x, t), 1.3) * uTall * 0.46;
  return vec3(bar.x + (r.x - 0.5) * 3.0, bar.y * reach + (r.w - 0.5) * 4.0, (r.z - 0.5) * 14.0);
}

void main() {
  vec4 r = aRandom;
  float t = uTime;
  vec3 slot = vec3(aSlot.xy, 0.0);
  vec3 p;
  float rest;               // 1 when lying in its line, 0 when loose
  float alpha;
  float upright = 0.0;     // 1 for petals standing in a bar

  if (aSlot.w > 0.5) {
    // A writer: flies out of the voice, lands in its place, and rests until the next round.
    float wait = fract(aSlot.z - t / CYCLE);
    float air = 1.0 - clamp(wait / FLIGHT, 0.0, 1.0);
    float flying = step(wait, FLIGHT);
    float go = air * air * (3.0 - 2.0 * air);
    vec3 from = inVoice(uSplit * (0.45 + 0.5 * r.x), r, t);
    vec3 fly = mix(from, slot, go);
    fly.y -= sin(go * 3.14159) * (18.0 + 60.0 * r.w);
    fly.z += sin(go * 3.14159) * 150.0;
    float done = max(1.0 - flying, 0.0);
    float age = 1.0 - wait;
    p = mix(fly, slot, done);
    rest = max(done, smoothstep(0.7, 1.0, go));
    alpha = mix(smoothstep(0.0, 0.12, air), mix(1.0, 0.5, smoothstep(0.0, 0.7, age)) * smoothstep(FLIGHT, FLIGHT + 0.05, wait), done);
    p = mix(p, slot, uSettle);
    rest = max(rest, uSettle);
    alpha = mix(alpha, 0.85, uSettle);
  } else {
    if (aBar.x > -900.0) {
      p = inBar(aBar, r, t);
      alpha = (0.7 + 0.3 * r.w) * (1.0 - smoothstep(uSplit * 0.86, uSplit, aBar.x));
      upright = 1.0;
    } else {
      float along = fract(r.x + t * 0.014);
      p = inVoice(along * (uSplit + 160.0) - 60.0, r, t);
      p.y *= 1.3;
      alpha = smoothstep(0.0, 0.1, along) * (1.0 - smoothstep(0.7, 1.0, along)) * (0.5 + 0.4 * r.w);
    }
    float s = smoothstep(r.w * 0.45, 0.55 + r.w * 0.45, uSettle);
    p = mix(p, slot, s);
    p.y -= sin(s * 3.14159) * 40.0 * r.z;
    rest = s;
    alpha = mix(alpha, aSlot.z, s);
  }

  // Opening: the voice starts silent and spread out, then gathers.
  float open = smoothstep(r.x * 0.5, 0.5 + r.x * 0.5, uIntro);
  p.y = mix(p.y * 0.1 - 40.0 * r.w, p.y, open);
  p.x -= (1.0 - open) * (140.0 + 260.0 * r.z);
  alpha *= open;

  float depth = 900.0 / (900.0 - p.z);
  vec2 centre = vec2(uSize.x * 0.5, 0.0);
  vec2 at = (p.xy - centre) * depth + centre;
  at.y += uCentre;
  gl_Position = vec4(at.x / uSize.x * 2.0 - 1.0, 1.0 - at.y / uSize.y * 2.0, 0.0, 1.0);

  float loose = 1.0 - rest;
  float tumble = t * (0.7 + 1.5 * r.w) + r.z * TAU;
  vAngle = loose * mix(r.w * TAU + t * (r.y - 0.5) * 1.6, (r.w - 0.5) * 0.9 + sin(t * 0.9 + r.z * TAU) * 0.25, upright);
  vSquash = mix(0.62, 0.22 + 0.78 * abs(cos(tumble)), loose);
  vLight = mix(0.62, 0.5 + 0.5 * sin(tumble), loose);
  vSoft = loose * smoothstep(60.0, 170.0, abs(p.z));
  vAlpha = alpha * mix(1.0, 0.72, vSoft);
  float size = mix(9.5, mix(9.0 + 10.0 * r.z, 10.0 + 4.0 * r.z, upright), loose) * depth;
  gl_PointSize = size * (1.0 + 0.5 * vSoft) * uRatio * 1.15;
}`;

const FRAGMENT = `
precision mediump float;
uniform vec3 uDeep, uGold, uBright;
varying float vAlpha, vAngle, vSquash, vLight, vSoft;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float c = cos(vAngle), s = sin(vAngle);
  q = vec2(q.x * c - q.y * s, q.x * s + q.y * c) * 1.12;
  float v = clamp((q.y + 1.0) * 0.5, 0.0, 1.0);
  // Petal outline: pointed at both ends, widest just above the middle.
  float half_ = 0.46 * sin(3.14159 * pow(v, 0.82)) * vSquash;
  float edge = mix(0.1, 0.42, vSoft);
  float shape = smoothstep(edge, -edge * 0.35, abs(q.x) - half_) * step(abs(q.y), 1.0);
  float a = shape * vAlpha;
  if (a < 0.01) discard;
  vec3 col = mix(uDeep, uGold, smoothstep(0.0, 0.55, vLight));
  col = mix(col, uBright, smoothstep(0.55, 1.0, vLight + q.x * 0.25));
  col *= 1.0 - 0.18 * smoothstep(0.09, 0.0, abs(q.x)) * (1.0 - vSoft);
  gl_FragColor = vec4(col * a, a);
}`;

const ROW_GAP = 25;
const PETAL_GAP = 8;
const BAR_GAP = 17;
const PETALS_PER_BAR = 15;
/** Numbers stored for each petal. */
const STRIDE = 10;

/** Same numbers every time, so the scene does not change between visits or resizes. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

interface Slot {
  x: number;
  y: number;
}

/** Lines of petals grouped into words, like a page of notes. */
function writeLines(left: number, right: number, rows: number, random: () => number): Slot[] {
  const slots: Slot[] = [];
  for (let row = 0; row < rows; row++) {
    const y = (row - (rows - 1) / 2) * ROW_GAP;
    const end = left + (right - left) * (row === rows - 1 ? 0.45 : 0.8 + 0.2 * random());
    let x = left;
    while (x < end) {
      const word = 2 + Math.floor(random() * 7);
      for (let i = 0; i < word && x < end; i++, x += PETAL_GAP) slots.push({ x, y });
      x += PETAL_GAP * 1.6;
    }
  }
  return slots;
}

function readColour(name: string): [number, number, number] {
  const hex = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const n = Number.parseInt(hex.slice(1), 16);
  return hex.length === 7 && !Number.isNaN(n) ? [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255] : [0.79, 0.64, 0.29];
}

/** Starts the scene and returns a function that stops it. Returns null when WebGL is unavailable. */
export function startVoiceField(canvas: HTMLCanvasElement, hero: HTMLElement, input: VoiceInput): (() => void) | null {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.warn('Hero scene not drawn:', gl.getProgramInfoLog(program));
    return null;
  }
  gl.useProgram(program);

  const u = (name: string) => gl.getUniformLocation(program, name);
  const at = {
    size: u('uSize'), ratio: u('uRatio'), time: u('uTime'), settle: u('uSettle'), intro: u('uIntro'), level: u('uLevel'),
    pulse: u('uPulse'), centre: u('uCentre'), tall: u('uTall'), split: u('uSplit'), pointer: u('uPointer'),
    deep: u('uDeep'), gold: u('uGold'), bright: u('uBright'),
  };
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  for (const [name, size, offset] of [['aRandom', 4, 0], ['aSlot', 4, 16], ['aBar', 2, 32]] as const) {
    const loc = gl.getAttribLocation(program, name);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, STRIDE * 4, offset);
  }
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  let count = 0;
  let width = 0;
  let height = 0;
  let frame = 0;
  let last = 0;
  let time = 8;
  let intro = calm.matches ? 1 : 0;
  let settle = 0;
  let level = 0;
  let pulse = 0;
  let onScreen = true;
  const pointer = { x: 0, strength: 0, target: 0 };

  const paintColours = () => {
    gl.uniform3fv(at.deep, readColour('--gold-deep'));
    gl.uniform3fv(at.gold, readColour('--gold'));
    gl.uniform3fv(at.bright, readColour('--gold-bright'));
  };

  const layout = () => {
    const box = canvas.getBoundingClientRect();
    if (!box.width || !box.height || (box.width === width && box.height === height)) return;
    width = box.width;
    height = box.height;
    const small = width < 700;
    const ratio = Math.min(window.devicePixelRatio || 1, small ? 2 : 1.75);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    gl.viewport(0, 0, canvas.width, canvas.height);

    // The lines end at the page margin, so they sit on the same grid as the text.
    const margin = Math.max((width - 1320) / 2, 0) + (small ? 16 : 32);
    const split = width * (small ? 0.5 : 0.6);
    const rows = Math.max(4, Math.min(7, Math.floor((height * 0.6) / ROW_GAP)));
    const random = seeded(33);
    const right = writeLines(split + (small ? 6 : 24), width - margin, rows, random);
    const left = writeLines(margin, split - (small ? 8 : 12), rows, random);
    const bars = Math.ceil(split / BAR_GAP);
    const inBars = bars * PETALS_PER_BAR;
    const loose = Math.round(Math.min(420, Math.max(130, width * 0.2)));

    const data = new Float32Array((right.length + inBars + loose) * STRIDE);
    let n = 0;
    const put = (slot: Slot, order: number, writes: number, barX = -1000, barY = 0) => {
      data.set([random(), random(), random(), random(), slot.x, slot.y, order, writes, barX, barY], n);
      n += STRIDE;
    };
    right.forEach((slot, i) => put(slot, i / right.length, 1));
    // Each bar drops into the lines below it. Where petals outnumber places, the extra ones fade out.
    const taken = new Set<Slot>();
    const land = (x: number) => {
      const free = left.filter((slot) => !taken.has(slot));
      const slot = free.reduce<Slot | null>((best, s) => (!best || Math.abs(s.x - x) < Math.abs(best.x - x) ? s : best), null);
      if (slot) taken.add(slot);
      return slot;
    };
    for (let i = 0; i < inBars; i++) {
      const x = (Math.floor(i / PETALS_PER_BAR) + 0.5) * BAR_GAP;
      const slot = land(x);
      put(slot ?? left[i % left.length], slot ? 0.85 : 0, 0, x, ((i % PETALS_PER_BAR) / (PETALS_PER_BAR - 1)) * 2 - 1);
    }
    for (let i = 0; i < loose; i++) put(left[Math.floor(random() * left.length)], 0, 0);
    count = n / STRIDE;
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    gl.uniform2f(at.size, width, height);
    gl.uniform1f(at.ratio, ratio);
    gl.uniform1f(at.centre, height * 0.56);
    gl.uniform1f(at.tall, Math.min(height * 0.74, 330));
    gl.uniform1f(at.split, split);
  };

  const draw = () => {
    gl.uniform1f(at.time, time);
    gl.uniform1f(at.settle, settle);
    gl.uniform1f(at.intro, intro);
    gl.uniform1f(at.level, level);
    gl.uniform1f(at.pulse, pulse);
    gl.uniform2f(at.pointer, pointer.x, pointer.strength);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, count);
  };

  const tick = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    const ease = (from: number, to: number, speed: number) => from + (to - from) * (1 - Math.exp(-dt * speed));
    time += dt * (1 + 0.35 * level);
    intro = Math.min(1, intro + dt / 1.9);
    level = ease(level, input.level, 5);
    pointer.strength = ease(pointer.strength, pointer.target, 6);
    settle = ease(settle, Math.min(1, Math.max(0, window.scrollY / (hero.offsetHeight * 0.5))), 9);
    if (input.pulse) {
      input.pulse = false;
      pulse = 0.002;
    }
    if (pulse > 0) pulse = pulse + dt / 1.1 >= 1 ? 0 : pulse + dt / 1.1;
    draw();
    frame = requestAnimationFrame(tick);
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  /** Runs only while the hero is on screen, the tab is open and motion is allowed. */
  const refresh = () => {
    if (calm.matches) {
      stop();
      intro = 1;
      draw();
    } else if (onScreen && !document.hidden) {
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    } else stop();
  };

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    pointer.x = e.clientX - canvas.getBoundingClientRect().left;
    pointer.target = 1;
  };
  const onLeave = () => {
    pointer.target = 0;
  };
  const onLost = (e: Event) => {
    e.preventDefault();
    stop();
    canvas.style.visibility = 'hidden';
  };

  const sizes = new ResizeObserver(() => {
    layout();
    draw();
  });
  const views = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    refresh();
  });
  const theme = new MutationObserver(() => {
    paintColours();
    draw();
  });

  paintColours();
  layout();
  sizes.observe(canvas);
  views.observe(canvas);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  hero.addEventListener('pointermove', onMove, { passive: true });
  hero.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('webglcontextlost', onLost);
  document.addEventListener('visibilitychange', refresh);
  calm.addEventListener('change', refresh);
  refresh();

  return () => {
    stop();
    sizes.disconnect();
    views.disconnect();
    theme.disconnect();
    hero.removeEventListener('pointermove', onMove);
    hero.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('webglcontextlost', onLost);
    document.removeEventListener('visibilitychange', refresh);
    calm.removeEventListener('change', refresh);
    gl.deleteBuffer(buffer);
    gl.deleteProgram(program);
  };
}
