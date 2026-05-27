const STORAGE_KEY = "motionverse-focused-lesson-v1";

const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const fmt = (n, d = 2) => Number(n || 0).toFixed(d);
const esc = (v) => String(v ?? "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

const tags = {
  distance: "Distance vs Displacement",
  speed: "Speed vs Velocity",
  acceleration: "Basic Acceleration",
  variable: "Variable Selection"
};

const activities = [
  { id: "activity1", title: "Activity 1: ระยะทางกับการกระจัด", short: "Distance vs Displacement", misconception: "ระยะทางและการกระจัดเหมือนกันเสมอ" },
  { id: "activity2", title: "Activity 2: อัตราเร็วกับความเร็ว", short: "Speed vs Velocity", misconception: "อัตราเร็วและความเร็วเหมือนกัน" },
  { id: "activity3", title: "Activity 3: กราฟความเร็ว-เวลากับความเร่งเบื้องต้น", short: "Velocity-Time and Acceleration", misconception: "ความเร่งแปลว่าเร็วขึ้นเท่านั้น" }
];

const pretest = [
  q("pre1", "distance", "ระยะทางและการกระจัดเหมือนกัน เพราะมีหน่วยเป็นเมตรเหมือนกัน ข้อใดถูกต้อง", ["ถูก เพราะหน่วยเหมือนกัน", "ไม่ถูก เพราะการกระจัดมีทิศทาง แต่ระยะทางไม่มีทิศทาง", "ถูก เพราะทั้งสองเป็นเวกเตอร์", "ไม่ถูก เพราะระยะทางมีทิศทาง"], 1),
  q("pre2", "distance", "เดินจาก A ไป B 10 m แล้วกลับมาที่ A ข้อใดถูกต้อง", ["distance = 0, displacement = 0", "distance = 10 m, displacement = 10 m", "distance = 20 m, displacement = 0", "distance = 20 m, displacement = 20 m"], 2),
  q("pre3", "speed", "ข้อใดอธิบาย speed และ velocity ถูกต้อง", ["เหมือนกันทุกกรณี", "velocity มีขนาดและทิศทาง แต่ speed มีเฉพาะขนาด", "speed มีทิศทาง แต่ velocity ไม่มี", "ทั้งสองไม่มีหน่วย"], 1),
  q("pre4", "variable", "เคลื่อนที่ไปตะวันออก 10 m แล้วย้อนตะวันตก 4 m ถ้าต้องการตำแหน่งสุดท้ายจากจุดเริ่ม ควรใช้ปริมาณใด", ["ระยะทาง 14 m", "การกระจัด 6 m ไปทางตะวันออก", "อัตราเร็วเฉลี่ย", "เวลา"], 1),
  q("pre5", "acceleration", "วัตถุเคลื่อนที่ด้วยความเร็วคงที่ 20 m/s เป็นเวลา 10 s ข้อใดถูกต้อง", ["มีความเร่ง เพราะมีความเร็ว", "ไม่มีความเร่ง เพราะความเร็วไม่เปลี่ยน", "มีความเร่ง เพราะมีเวลา", "ไม่มีการเคลื่อนที่"], 1),
  q("pre6", "speed", "velocity คำนวณจากข้อใด", ["distance / time", "displacement / time", "speed / time", "time / displacement"], 1)
];

const posttest = [
  q("post1", "distance", "ถ้ากลับมาจุดเริ่มต้น ข้อใดถูกต้องที่สุด", ["ระยะทางต้องเป็นศูนย์", "การกระจัดเป็นศูนย์", "ระยะทางเท่ากับการกระจัดเสมอ", "ไม่มีเวลาในการเคลื่อนที่"], 1),
  q("post2", "distance", "เดินไป 10 m และกลับ 10 m ข้อใดถูกต้อง", ["distance = 20 m, displacement = 0", "distance = 0, displacement = 20 m", "distance = 10 m, displacement = 10 m", "distance = 0, displacement = 0"], 0),
  q("post3", "speed", "ข้อใดเป็นความแตกต่างสำคัญของ velocity", ["มีทิศทาง", "ไม่มีหน่วย", "ใช้ระยะทางเท่านั้น", "เป็นศูนย์เสมอ"], 0),
  q("post4", "variable", "ไปตะวันออก 10 m แล้วย้อนตะวันตก 4 m การกระจัดคือข้อใด", ["14 m", "6 m ไปทางตะวันออก", "6 m ไปทางตะวันตก", "0 m"], 1),
  q("post5", "acceleration", "ความเร็วคงที่ 20 m/s นาน 10 s ค่า a เป็นอย่างไร", ["เป็นศูนย์", "เป็นบวก", "เป็นลบ", "เท่ากับ 20 m/s²"], 0),
  q("post6", "speed", "average velocity ใช้อะไรหารเวลา", ["distance", "displacement", "speed", "acceleration"], 1)
];

function q(id, tag, prompt, choices, answer) { return { id, tag, prompt, choices, answer }; }

function defaults() {
  return {
    screen: "start",
    profile: { name: "", className: "", studentNumber: "", groupName: "" },
    answers: { pretest: {}, posttest: {} },
    scores: {},
    completed: {},
    predictions: {},
    reflections: {},
    interactions: {},
    simulationEvidence: { activity1: {}, activity2: {}, activity3: {} },
    teacherObservation: { discipline: "", responsibility: "", collaboration: "", reasoning: "" },
    teacherNotes: "",
    exitTicket: {},
    sound: false,
    reducedMotion: false
  };
}

let state = load();
let audio = null;
let route = { points: [{ x: 90, y: 220 }, { x: 280, y: 80 }, { x: 560, y: 220 }], progress: 1 };

function load() {
  try {
    const base = defaults();
    const old = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return {
      ...base, ...old,
      profile: { ...base.profile, ...(old.profile || {}) },
      answers: { ...base.answers, ...(old.answers || {}) },
      simulationEvidence: { ...base.simulationEvidence, ...(old.simulationEvidence || {}) },
      teacherObservation: { ...base.teacherObservation, ...(old.teacherObservation || {}) },
      exitTicket: { ...base.exitTicket, ...(old.exitTicket || {}) }
    };
  } catch { return defaults(); }
}
function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
function go(screen) { state.screen = screen; save(); render(); }

function render() {
  document.body.classList.toggle("reduced-motion", state.reducedMotion);
  $$("[data-screen]").forEach(b => b.classList.toggle("active", b.dataset.screen === state.screen));
  const app = $("#app");
  const map = {
    start: startPage,
    pretest: () => testPage("pretest"),
    "pretest-summary": summaryPage,
    activity1: () => activityPage("activity1"),
    activity2: () => activityPage("activity2"),
    activity3: () => activityPage("activity3"),
    posttest: () => testPage("posttest"),
    exit: exitPage,
    report: reportPage,
    teacher: teacherPage
  };
  (map[state.screen] || startPage)(app);
  bindNav(app);
}

function bindNav(root = document) {
  $$("[data-screen]", root).forEach(b => {
    if (b.dataset.bound) return;
    b.dataset.bound = "1";
    b.addEventListener("click", () => go(b.dataset.screen));
  });
}

function hud() {
  const done = Object.keys(state.completed).length;
  return `<div class="hud">
    <div class="hud-item"><span>ผู้เรียน</span><strong>${esc(state.profile.name || "ยังไม่ระบุ")}</strong></div>
    <div class="hud-item"><span>ชั้น / เลขที่ / กลุ่ม</span><strong>${esc(state.profile.className || "-")} / ${esc(state.profile.studentNumber || "-")} / ${esc(state.profile.groupName || "-")}</strong></div>
    <div class="hud-item"><span>กิจกรรมสำเร็จ</span><strong>${done}/3</strong></div>
    <div class="hud-item"><span>Pretest</span><strong>${state.scores.pretest ? state.scores.pretest.score + "/6" : "-"}</strong></div>
    <div class="hud-item"><span>Posttest</span><strong>${state.scores.posttest ? state.scores.posttest.score + "/6" : "-"}</strong></div>
  </div>`;
}

function startPage(root) {
  root.innerHTML = `${hud()}<section class="hero lesson-hero">
    <div class="hero-copy">
      <span class="eyebrow">ว32101 | แรงและการเคลื่อนที่ | ว 2.2 ม.5/1</span>
      <h1>Motionverse Simulation</h1>
      <p class="lead">สื่อจำลองสถานการณ์เรื่องปริมาณที่เกี่ยวข้องกับการเคลื่อนที่ สำหรับ ม.5 เรียนรู้ผ่าน Engagement → Exploration → Explanation → Expansion → Evaluation</p>
      <div class="lesson-objectives">
        <div><strong>K</strong><span>อธิบายระยะทาง การกระจัด อัตราเร็ว ความเร็ว ความเร่ง และหน่วย</span></div>
        <div><strong>P</strong><span>เลือกปริมาณที่เหมาะสม วิเคราะห์ข้อมูลจาก Simulation และอธิบายด้วยหลักฐาน</span></div>
        <div><strong>A</strong><span>วินัย ความรับผิดชอบ การร่วมมือ และการให้เหตุผล</span></div>
      </div>
      <div class="hero-actions"><button class="primary-button" data-screen="pretest" type="button">เริ่มทำแบบทดสอบก่อนเรียน</button><button class="ghost-button" data-screen="activity1" type="button">ดู Activity 1</button></div>
    </div>
    <div class="panel"><div class="panel-body profile-card">
      <span class="badge">Student Setup</span>
      <label class="field">ชื่อ-สกุล<input id="student-name" value="${esc(state.profile.name)}" placeholder="กรอกชื่อ-สกุล"></label>
      <label class="field">ชั้น<input id="class-name" value="${esc(state.profile.className)}" placeholder="เช่น ม.5/1"></label>
      <label class="field">เลขที่<input id="student-number" value="${esc(state.profile.studentNumber)}" placeholder="เช่น 12"></label>
      <label class="field">กลุ่ม<input id="group-name" value="${esc(state.profile.groupName)}" placeholder="เช่น กลุ่ม 2"></label>
      <button class="primary-button" id="save-profile" type="button">บันทึกข้อมูล</button>
    </div></div>
  </section>
  <section class="grid three">${activities.map(a => `<article class="card"><div class="card-body"><span class="pill">${a.short}</span><h2>${a.title}</h2><p>แก้มโนทัศน์: ${a.misconception}</p><button class="ghost-button" data-screen="${a.id}" type="button">เปิดกิจกรรม</button></div></article>`).join("")}</section>`;
  $("#save-profile").onclick = () => {
    state.profile = {
      name: $("#student-name").value.trim(),
      className: $("#class-name").value.trim(),
      studentNumber: $("#student-number").value.trim(),
      groupName: $("#group-name").value.trim()
    };
    save(); render();
  };
}

function testPage(type) {
  const list = type === "pretest" ? pretest : posttest;
  const ans = state.answers[type] || {};
  $("#app").innerHTML = `${hud()}<section><div class="section-head"><div><span class="eyebrow">${type}</span><h1>${type === "pretest" ? "ตรวจมโนทัศน์ก่อนเรียน" : "ตรวจความเข้าใจหลังเรียน"}</h1><p>แบบทดสอบ 6 ข้อ ตามขอบเขตแผนการสอน</p></div></div>
  <div class="grid two">${list.map((it, i) => `<article class="panel assessment-item" data-q="${it.id}"><div class="panel-body"><span class="pill">${tags[it.tag]}</span><h3>${i + 1}. ${it.prompt}</h3><div class="choices">${it.choices.map((c, j) => `<button class="choice ${ans[it.id] === j ? "selected" : ""}" data-a="${j}" type="button">${c}</button>`).join("")}</div></div></article>`).join("")}</div>
  <div class="row-actions" style="margin-top:16px"><button class="primary-button" id="submit-test" type="button">บันทึกคะแนน</button></div></section>`;
  $$(".assessment-item").forEach(card => $$(".choice", card).forEach(b => b.onclick = () => {
    state.answers[type][card.dataset.q] = Number(b.dataset.a);
    save(); testPage(type);
  }));
  $("#submit-test").onclick = () => {
    let score = 0; const missed = {};
    list.forEach(it => state.answers[type][it.id] === it.answer ? score++ : missed[it.tag] = (missed[it.tag] || 0) + 1);
    state.scores[type] = { score, total: list.length, missed, savedAt: new Date().toISOString() };
    save(); go(type === "pretest" ? "pretest-summary" : "exit");
  };
}

function summaryPage(root) {
  const missed = state.scores.pretest?.missed || {};
  root.innerHTML = `${hud()}<section><div class="section-head"><div><span class="eyebrow">Misconception Summary</span><h1>สรุปมโนทัศน์ก่อนเรียน</h1><p>ใช้เลือกจุดที่ควรโฟกัสระหว่างทำ Simulation</p></div><button class="primary-button" data-screen="activity1" type="button">เริ่ม Activity 1</button></div><div class="grid two"><div class="panel"><div class="panel-body"><h2>คะแนนก่อนเรียน</h2><div class="big-score">${state.scores.pretest?.score ?? 0}/6</div></div></div><div class="panel"><div class="panel-body"><h2>Radar แบบง่าย</h2>${misconceptionHtml(missed)}</div></div></div></section>`;
}

function activityPage(id) {
  const a = activities.find(x => x.id === id);
  $("#app").innerHTML = `${hud()}<section class="mission-shell lesson-shell"><div class="mission-header"><div><span class="eyebrow">${a.short}</span><h1>${a.title}</h1><p>แก้มโนทัศน์: ${a.misconception}</p></div></div><div class="lesson-layout"><aside class="side-panel"><div class="panel"><div class="panel-body"><h2>ขั้นตอนกิจกรรม</h2><ol class="short-list"><li>Predict ก่อนทดลอง</li><li>ปรับตัวแปรและสังเกต Simulation</li><li>อ่านค่าตัวเลขและกราฟ</li><li>เขียน Interpret และ Reflect</li></ol></div></div>${psir(id)}</aside><div class="sim-stage">${simHtml(id)}</div></div></section>`;
  bindActivity(id);
}

function psir(id) {
  const choices = {
    activity1: ["ระยะทางและการกระจัดเท่ากันเสมอ", "ระยะทางอาจมากกว่าการกระจัด"],
    activity2: ["speed และ velocity เหมือนกัน", "speed เป็นบวกได้ แม้ average velocity เป็นศูนย์"],
    activity3: ["acceleration แปลว่าเร็วขึ้นเท่านั้น", "acceleration คือความเร็วเปลี่ยนไป"]
  }[id];
  return `<section class="psir-step"><strong>Predict</strong><div class="choices">${choices.map((c, i) => `<button class="choice ${state.predictions[id] === i ? "selected" : ""}" data-predict="${i}" type="button">${c}</button>`).join("")}</div></section>
  <section class="psir-step"><strong>Interpret</strong><textarea id="interpret-text" placeholder="จาก simulation ฉันสังเกตเห็นว่า...">${esc(state.reflections[id]?.interpret || "")}</textarea></section>
  <section class="psir-step"><strong>Reflect</strong><textarea id="reflect-text" placeholder="ความเข้าใจเดิมของฉันเปลี่ยนไปอย่างไร...">${esc(state.reflections[id]?.reflect || "")}</textarea></section>
  <button class="primary-button" id="save-activity" type="button">Submit / Save</button><div class="basic-checklist" id="activity-checklist"></div>`;
}

function simHtml(id) {
  if (id === "activity1") return `<div class="panel"><div class="panel-body"><h2>Simulation</h2><canvas id="a1-canvas" class="sim-canvas"></canvas><div class="control-row"><button class="primary-button" id="a1-play" type="button">Play</button><button class="ghost-button" id="a1-reset" type="button">Reset Path</button><button class="ghost-button" id="a1-return" type="button">Return to Start Case</button></div></div></div><div id="a1-data" class="metrics-grid"></div><canvas id="a1-graph" class="graph-canvas"></canvas>${eq("Distance and Displacement", ["distance = total path length", "|Δr⃗| = straight-line distance from start to finish"], "ระยะทางนับเส้นทางจริง ส่วนการกระจัดดูจากจุดเริ่มต้นถึงจุดสุดท้าย")}`;
  if (id === "activity2") return `<div class="grid two"><div class="panel"><div class="panel-body control-panel"><h2>Simulation Controls</h2><label class="field">distance <span class="readout" id="a2-distance-label"></span><input id="a2-distance" type="range" min="10" max="120" value="60"></label><label class="field">time <span class="readout" id="a2-time-label"></span><input id="a2-time" type="range" min="2" max="20" value="8"></label><div class="segmented"><button class="chip-button active" id="a2-right" type="button">ขวา</button><button class="chip-button" id="a2-left" type="button">ซ้าย</button><button class="chip-button" id="a2-return" type="button">ไป-กลับ</button></div></div></div><div class="panel"><div class="panel-body"><h2>Simulation</h2><canvas id="a2-canvas" class="sim-canvas"></canvas></div></div></div><div id="a2-data" class="metrics-grid"></div><div class="grid two"><canvas id="a2-xt" class="graph-canvas"></canvas><canvas id="a2-vt" class="graph-canvas"></canvas></div>${eq("Speed and Velocity", ["speed = distance / time", "velocity = displacement / time"], "อัตราเร็วเป็นสเกลาร์ ความเร็วเป็นเวกเตอร์")}`;
  return `<div class="grid two"><div class="panel"><div class="panel-body control-panel"><h2>Simulation Controls</h2><label class="field">v₀ <span class="readout" id="a3-u-label"></span><input id="a3-u" type="range" min="-20" max="30" value="5"></label><label class="field">v <span class="readout" id="a3-v-label"></span><input id="a3-v" type="range" min="-20" max="30" value="20"></label><label class="field">Δt <span class="readout" id="a3-t-label"></span><input id="a3-t" type="range" min="1" max="15" value="5"></label><div class="segmented"><button class="chip-button" data-a3="speedup" type="button">เร็วขึ้น</button><button class="chip-button" data-a3="slowdown" type="button">ช้าลง</button><button class="chip-button" data-a3="constant" type="button">คงที่</button></div></div></div><div class="panel"><div class="panel-body"><h2>Simulation</h2><canvas id="a3-canvas" class="sim-canvas"></canvas></div></div></div><div id="a3-data" class="metrics-grid"></div><canvas id="a3-vt" class="graph-canvas"></canvas>${eq("Basic Acceleration", ["a = Δv / Δt", "a = (v − v₀) / Δt"], "ความชันของกราฟ v-t คือความเร่ง")}`;
}

function bindActivity(id) {
  $$("[data-predict]").forEach(b => b.onclick = () => { state.predictions[id] = Number(b.dataset.predict); save(); activityPage(id); });
  ["interpret-text", "reflect-text"].forEach(x => $("#" + x).oninput = () => checklist(id));
  $("#save-activity").onclick = () => {
    state.reflections[id] = { interpret: $("#interpret-text").value.trim(), reflect: $("#reflect-text").value.trim(), savedAt: new Date().toISOString() };
    state.completed[id] = { savedAt: new Date().toISOString() };
    save(); checklist(id);
  };
  if (id === "activity1") initA1();
  if (id === "activity2") initA2();
  if (id === "activity3") initA3();
  checklist(id);
}

function checklist(id) {
  const checks = [state.predictions[id] !== undefined, state.interactions[id], $("#interpret-text")?.value.trim() || state.reflections[id]?.interpret, $("#reflect-text")?.value.trim() || state.reflections[id]?.reflect];
  $("#save-activity").disabled = !checks.every(Boolean);
  $("#activity-checklist").innerHTML = checks.map((v, i) => `<div class="${v ? "done" : ""}">${i + 1}. ${["Predict", "Simulation", "Interpret", "Reflect"][i]}</div>`).join("");
}
function touch(id) { state.interactions[id] = true; save(); checklist(id); }
function saveEvidence(id, ev) { state.simulationEvidence[id] = { ...ev, savedAt: new Date().toISOString() }; save(); }

function size(c) {
  const r = c.getBoundingClientRect(), d = devicePixelRatio || 1, w = Math.max(320, r.width | 0), h = Math.max(230, r.height | 0);
  c.width = w * d; c.height = h * d;
  const ctx = c.getContext("2d"); ctx.setTransform(d, 0, 0, d, 0, 0);
  return { ctx, w, h };
}
function grid(ctx, w, h) {
  ctx.fillStyle = "#070b19"; ctx.fillRect(0, 0, w, h); ctx.strokeStyle = "rgba(0,240,255,.12)";
  for (let x = 0; x < w; x += 40) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
  for (let y = 0; y < h; y += 40) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
}
function arrow(ctx, x1, y1, x2, y2, color, label = "") {
  const a = Math.atan2(y2 - y1, x2 - x1); ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - 13 * Math.cos(a - .5), y2 - 13 * Math.sin(a - .5)); ctx.lineTo(x2 - 13 * Math.cos(a + .5), y2 - 13 * Math.sin(a + .5)); ctx.fill(); if (label) ctx.fillText(label, x2 + 8, y2 - 8);
}
function metrics(items) { return items.map(x => `<div class="metric"><span>${x[0]}</span><strong>${x[1]}</strong><span>${x[2]}</span></div>`).join(""); }
function eq(title, lines, note) { return `<article class="equation-card"><div class="equation-title">${title}</div><div class="equation-main">${lines.map(x => `<div>${x}</div>`).join("")}</div><div class="equation-note">${note}</div></article>`; }

function initA1() {
  const c = $("#a1-canvas");
  c.onpointerdown = e => { const r = c.getBoundingClientRect(); route.points.push({ x: e.clientX - r.left, y: e.clientY - r.top }); route.progress = 1; touch("activity1"); drawA1(); };
  $("#a1-reset").onclick = () => { route = { points: [{ x: 90, y: 220 }, { x: 280, y: 80 }, { x: 560, y: 220 }], progress: 1 }; touch("activity1"); drawA1(); };
  $("#a1-return").onclick = () => { route = { points: [{ x: 90, y: 220 }, { x: 300, y: 70 }, { x: 560, y: 220 }, { x: 110, y: 230 }], progress: 1 }; touch("activity1"); drawA1(); };
  $("#a1-play").onclick = () => { route.progress = 0; touch("activity1"); const loop = () => { route.progress = Math.min(1, route.progress + .018); drawA1(); if (route.progress < 1 && !state.reducedMotion) requestAnimationFrame(loop); }; loop(); };
  drawA1();
}
function pathM(points) { let d = 0; for (let i = 1; i < points.length; i++) d += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y); const f = points[0], l = points.at(-1); return { distance: d, displacement: Math.hypot(l.x - f.x, l.y - f.y) }; }
function pointAt(points, p) { const m = pathM(points), target = m.distance * p; let run = 0; for (let i = 1; i < points.length; i++) { const a = points[i - 1], b = points[i], s = Math.hypot(b.x - a.x, b.y - a.y); if (run + s >= target) { const r = s ? (target - run) / s : 0; return { x: a.x + (b.x - a.x) * r, y: a.y + (b.y - a.y) * r }; } run += s; } return points.at(-1); }
function drawA1() {
  const { ctx, w, h } = size($("#a1-canvas")); grid(ctx, w, h);
  const pts = route.points.map(p => ({ x: Math.min(w - 35, p.x), y: Math.min(h - 35, p.y) }));
  ctx.strokeStyle = "#30e88f"; ctx.lineWidth = 5; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)); ctx.stroke();
  pts.forEach((p, i) => { ctx.fillStyle = i === 0 ? "#30e88f" : i === pts.length - 1 ? "#ffb020" : "#00f0ff"; ctx.beginPath(); ctx.arc(p.x, p.y, 9, 0, Math.PI * 2); ctx.fill(); });
  arrow(ctx, pts[0].x, pts[0].y, pts.at(-1).x, pts.at(-1).y, "#00f0ff", "Δr");
  const now = pointAt(pts, route.progress); ctx.fillStyle = "#ff00e5"; ctx.beginPath(); ctx.arc(now.x, now.y, 14, 0, Math.PI * 2); ctx.fill();
  const m = pathM(pts), distanceTotal = +fmt(m.distance / 10), displacement = +fmt(m.displacement / 10), time = 10;
  const comparison = distanceTotal > displacement ? "distance มากกว่า displacement เพราะเส้นทางจริงยาวกว่าการเปลี่ยนตำแหน่งตรง" : "distance เท่ากับ displacement เมื่อเคลื่อนที่เป็นเส้นตรงไปทิศเดียว";
  $("#a1-data").innerHTML = metrics([["distanceTotal", fmt(distanceTotal) + " m", "ระยะทางรวม"], ["displacement", fmt(displacement) + " m", "การกระจัด"], ["time", time + " s", "เวลาจำลอง"], ["waypoints", pts.length, "จำนวนจุด"]]);
  saveEvidence("activity1", { distanceTotal, displacement, time, waypointCount: pts.length, pathSummary: pts.map((p, i) => `P${i + 1}(${Math.round(p.x)},${Math.round(p.y)})`).join(" → "), comparison });
  graph($("#a1-graph"), Array.from({ length: 61 }, (_, i) => ({ t: i / 6, y: distanceTotal * i / 60 })), "distance-time graph", "#30e88f");
}

let speedMode = "right";
function initA2() {
  ["a2-distance", "a2-time"].forEach(id => $("#" + id).oninput = () => { touch("activity2"); drawA2(); });
  ["right", "left", "return"].forEach(m => $("#a2-" + m).onclick = () => { speedMode = m; $$(".chip-button").forEach(b => b.classList.remove("active")); $("#a2-" + m).classList.add("active"); touch("activity2"); drawA2(); });
  drawA2();
}
function drawA2() {
  const distance = +$("#a2-distance").value, time = +$("#a2-time").value;
  $("#a2-distance-label").textContent = distance + " m"; $("#a2-time-label").textContent = time + " s";
  const { ctx, w, h } = size($("#a2-canvas")); grid(ctx, w, h); const l = 65, r = w - 65, y = h / 2, start = speedMode === "left" ? r : l, end = speedMode === "left" || speedMode === "return" ? l : r;
  ctx.strokeStyle = "#a8b3ca"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(l, y); ctx.lineTo(r, y); ctx.stroke(); arrow(ctx, start, y - 40, end, y - 40, "#30e88f", speedMode === "return" ? "ไป-กลับ" : "");
  ctx.fillStyle = "#ff00e5"; ctx.beginPath(); ctx.arc(end, y, 14, 0, Math.PI * 2); ctx.fill();
  const total = speedMode === "return" ? distance * 2 : distance, disp = speedMode === "return" ? 0 : speedMode === "left" ? -distance : distance, sp = total / time, vel = disp / time;
  const direction = speedMode === "return" ? "ไป-กลับจุดเดิม" : speedMode === "left" ? "ซ้าย" : "ขวา";
  const conclusion = sp > 0 && vel === 0 ? "speed มากกว่า 0 แต่ average velocity เป็น 0 เพราะวัตถุกลับมาจุดเริ่มต้น" : "speed ใช้ระยะทางรวม ส่วน velocity ใช้การกระจัดพร้อมทิศทาง";
  $("#a2-data").innerHTML = metrics([["distance", fmt(total) + " m", "ระยะทาง"], ["displacement", fmt(disp) + " m", "การกระจัด"], ["speed", fmt(sp) + " m/s", "distance / time"], ["velocity", fmt(vel) + " m/s", "displacement / time"]]);
  saveEvidence("activity2", { distance: +fmt(total), displacement: +fmt(disp), time, speed: +fmt(sp), velocity: +fmt(vel), direction, conclusion });
  graph($("#a2-xt"), speedPoints(distance, time, "x"), "position-time graph", "#00f0ff"); graph($("#a2-vt"), speedPoints(distance, time, "v"), "velocity-time graph", "#30e88f");
}
function speedPoints(d, T, type) { return Array.from({ length: 61 }, (_, i) => { const t = T * i / 60; let x = speedMode === "return" ? (t <= T / 2 ? d * t / (T / 2) : d * (1 - (t - T / 2) / (T / 2))) : (speedMode === "left" ? -d : d) * t / T; let v = speedMode === "return" ? (t <= T / 2 ? d / (T / 2) : -d / (T / 2)) : (speedMode === "left" ? -d / T : d / T); return { t, y: type === "x" ? x : v }; }); }

function initA3() {
  ["a3-u", "a3-v", "a3-t"].forEach(id => $("#" + id).oninput = () => { touch("activity3"); drawA3(); });
  $$("[data-a3]").forEach(b => b.onclick = () => { const m = b.dataset.a3, vals = m === "speedup" ? [5, 20, 5] : m === "slowdown" ? [20, 5, 5] : [12, 12, 5]; ["a3-u", "a3-v", "a3-t"].forEach((id, i) => $("#" + id).value = vals[i]); touch("activity3"); drawA3(); });
  drawA3();
}
function drawA3() {
  const u = +$("#a3-u").value, v = +$("#a3-v").value, T = +$("#a3-t").value, a = (v - u) / T;
  $("#a3-u-label").textContent = u + " m/s"; $("#a3-v-label").textContent = v + " m/s"; $("#a3-t-label").textContent = T + " s";
  const { ctx, w, h } = size($("#a3-canvas")); grid(ctx, w, h); const color = a > 0 ? "#30e88f" : a < 0 ? "#ffb020" : "#00f0ff"; arrow(ctx, 70, h / 2, w - 70, h / 2, color, a > 0 ? "เร็วขึ้น" : a < 0 ? "ช้าลง" : "คงที่");
  $("#a3-data").innerHTML = metrics([["v₀", fmt(u) + " m/s", "ความเร็วต้น"], ["v", fmt(v) + " m/s", "ความเร็วปลาย"], ["Δt", fmt(T) + " s", "เวลา"], ["a", fmt(a) + " m/s²", "Δv / Δt"]]);
  saveEvidence("activity3", { v0: u, v, deltaT: T, acceleration: +fmt(a), slope: +fmt(a), conclusion: "slope ของกราฟ v-t คือความเร่ง เพราะ slope = Δv / Δt" });
  graph($("#a3-vt"), Array.from({ length: 61 }, (_, i) => ({ t: T * i / 60, y: u + a * T * i / 60 })), "velocity-time graph", color);
}

function graph(c, points, title, color) {
  const { ctx, w, h } = size(c); ctx.fillStyle = "#070b19"; ctx.fillRect(0, 0, w, h);
  const p = { l: 46, r: 18, t: 28, b: 38 }, ys = points.map(x => x.y); let mn = Math.min(0, ...ys), mx = Math.max(1, ...ys); if (Math.abs(mx - mn) < .5) { mn--; mx++; }
  const maxT = Math.max(1, points.at(-1).t), X = t => p.l + t / maxT * (w - p.l - p.r), Y = y => p.t + (mx - y) / (mx - mn) * (h - p.t - p.b);
  ctx.strokeStyle = "rgba(0,240,255,.14)"; for (let i = 0; i <= 5; i++) { const x = p.l + i * (w - p.l - p.r) / 5, y = p.t + i * (h - p.t - p.b) / 5; ctx.beginPath(); ctx.moveTo(x, p.t); ctx.lineTo(x, h - p.b); ctx.moveTo(p.l, y); ctx.lineTo(w - p.r, y); ctx.stroke(); }
  ctx.strokeStyle = "rgba(244,247,251,.65)"; ctx.beginPath(); ctx.moveTo(p.l, p.t); ctx.lineTo(p.l, h - p.b); ctx.lineTo(w - p.r, h - p.b); ctx.stroke();
  ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath(); points.forEach((pt, i) => i ? ctx.lineTo(X(pt.t), Y(pt.y)) : ctx.moveTo(X(pt.t), Y(pt.y))); ctx.stroke();
  ctx.fillStyle = "#f4f7fb"; ctx.font = "13px Kanit"; ctx.fillText(title, 12, 18); ctx.fillText("t", w - 28, h - 12);
}

function exitPage(root) {
  root.innerHTML = `${hud()}<section><div class="section-head"><div><span class="eyebrow">Exit Ticket</span><h1>สรุปความเข้าใจท้ายคาบ</h1></div><button class="ghost-button" data-screen="report" type="button">ดูรายงาน</button></div><div class="panel"><div class="panel-body"><label class="field">1. วันนี้ฉันเข้าใจมากที่สุด คือ<textarea id="exit-understand">${esc(state.exitTicket.understand || "")}</textarea></label><label class="field">2. สิ่งที่ฉันยังสับสนหรืออยากให้ครูอธิบายเพิ่มเติม คือ<textarea id="exit-confused">${esc(state.exitTicket.confused || "")}</textarea></label><label class="field">3. ระดับความเข้าใจ<select id="exit-level">${["เข้าใจมาก", "เข้าใจปานกลาง", "ยังไม่ค่อยเข้าใจ"].map(x => `<option ${state.exitTicket.level === x ? "selected" : ""}>${x}</option>`).join("")}</select></label><label class="field">เหตุผล<textarea id="exit-reason">${esc(state.exitTicket.reason || "")}</textarea></label><button class="primary-button" id="save-exit" type="button">บันทึก Exit Ticket</button></div></div></section>`;
  $("#save-exit").onclick = () => { state.exitTicket = { understand: $("#exit-understand").value.trim(), confused: $("#exit-confused").value.trim(), level: $("#exit-level").value, reason: $("#exit-reason").value.trim(), savedAt: new Date().toISOString() }; save(); go("report"); };
}

function reportPage(root) {
  root.innerHTML = `${hud()}<section><div class="section-head"><div><span class="eyebrow">Student Report</span><h1>รายงานผลการเรียนรู้</h1></div><button class="primary-button" onclick="window.print()" type="button">พิมพ์รายงาน</button></div><div class="report-print"><h2>ข้อมูลผู้เรียน</h2><div class="grid five"><div class="stat"><span>ชื่อ</span><strong>${esc(state.profile.name || "-")}</strong></div><div class="stat"><span>ชั้น</span><strong>${esc(state.profile.className || "-")}</strong></div><div class="stat"><span>เลขที่</span><strong>${esc(state.profile.studentNumber || "-")}</strong></div><div class="stat"><span>กลุ่ม</span><strong>${esc(state.profile.groupName || "-")}</strong></div><div class="stat"><span>กิจกรรม</span><strong>${Object.keys(state.completed).length}/3</strong></div></div><h2>คะแนน</h2><div class="grid three"><div class="stat"><span>Pretest</span><strong>${state.scores.pretest ? state.scores.pretest.score + "/6" : "-"}</strong></div><div class="stat"><span>Posttest</span><strong>${state.scores.posttest ? state.scores.posttest.score + "/6" : "-"}</strong></div><div class="stat"><span>Improvement</span><strong>${improve()}</strong></div></div><h2>Misconception Summary</h2>${misconceptionHtml()}<h2>Simulation Evidence</h2>${evidenceHtml()}<h2>Reflection Evidence</h2>${activities.map(a => `<div class="feedback"><strong>${a.title}</strong><p><b>Predict:</b> ${prediction(a.id)}</p><p><b>Interpret:</b> ${esc(state.reflections[a.id]?.interpret || "-")}</p><p><b>Reflect:</b> ${esc(state.reflections[a.id]?.reflect || "-")}</p></div>`).join("")}<h2>Exit Ticket</h2><div class="feedback">${esc([state.exitTicket.understand, state.exitTicket.confused, state.exitTicket.level, state.exitTicket.reason].filter(Boolean).join(" | ") || "-")}</div></div></section>`;
}

function teacherPage(root) {
  const o = state.teacherObservation;
  root.innerHTML = `${hud()}<section><div class="section-head"><div><span class="eyebrow">Teacher Evidence | PA/คศ.2</span><h1>หลักฐานการจัดการเรียนรู้</h1></div><div class="row-actions"><button class="ghost-button" id="export-csv" type="button">Export CSV</button><button class="ghost-button" id="export-json" type="button">Export JSON</button><button class="primary-button" data-screen="report" type="button">Student Report</button></div></div><div class="dashboard-grid"><div class="panel"><div class="panel-body"><h2>Classroom Summary</h2><p><strong>Pre/Post:</strong> ${state.scores.pretest?.score ?? "-"}/6 → ${state.scores.posttest?.score ?? "-"}/6 <strong>พัฒนา:</strong> ${improve()}</p>${misconceptionHtml()}<h3>Simulation Evidence</h3>${evidenceHtml()}</div></div><div class="panel"><div class="panel-body"><h2>Teacher Observation</h2><div class="grid two"><label class="field">discipline<input id="obs-discipline" value="${esc(o.discipline)}"></label><label class="field">responsibility<input id="obs-responsibility" value="${esc(o.responsibility)}"></label><label class="field">collaboration<input id="obs-collaboration" value="${esc(o.collaboration)}"></label><label class="field">reasoning<input id="obs-reasoning" value="${esc(o.reasoning)}"></label></div><label class="field">teacherNotes<textarea id="teacher-notes">${esc(state.teacherNotes)}</textarea></label><button class="primary-button" id="save-notes" type="button">บันทึก</button></div></div></div></section>`;
  $("#save-notes").onclick = captureObs;
  $("#export-json").onclick = () => { captureObs(); download("motionverse-focused-evidence.json", JSON.stringify(state, null, 2), "application/json"); };
  $("#export-csv").onclick = exportCsv;
}

function misconceptionHtml(m = state.scores.posttest?.missed || state.scores.pretest?.missed || {}) {
  return `<div class="heatmap">${Object.entries(tags).map(([k, v]) => `<div class="heat-row"><strong>${v}</strong><div class="bar"><span style="width:${Math.min(100, (m[k] || 0) * 34)}%"></span></div><span>${m[k] || 0}</span></div>`).join("")}</div>`;
}
function evidenceHtml() {
  const e = state.simulationEvidence;
  return `<div class="grid three"><div class="feedback"><strong>Activity 1</strong><p>distanceTotal: ${esc(e.activity1.distanceTotal ?? "-")} m</p><p>displacement: ${esc(e.activity1.displacement ?? "-")} m</p><p>time: ${esc(e.activity1.time ?? "-")} s</p><p>${esc(e.activity1.comparison || "-")}</p></div><div class="feedback"><strong>Activity 2</strong><p>distance: ${esc(e.activity2.distance ?? "-")} m</p><p>velocity: ${esc(e.activity2.velocity ?? "-")} m/s</p><p>${esc(e.activity2.conclusion || "-")}</p></div><div class="feedback"><strong>Activity 3</strong><p>v₀: ${esc(e.activity3.v0 ?? "-")} m/s</p><p>a/slope: ${esc(e.activity3.acceleration ?? "-")} m/s²</p><p>${esc(e.activity3.conclusion || "-")}</p></div></div>`;
}
function improve() { return state.scores.pretest && state.scores.posttest ? `${state.scores.posttest.score - state.scores.pretest.score >= 0 ? "+" : ""}${state.scores.posttest.score - state.scores.pretest.score}` : "-"; }
function missText(key) { const m = state.scores[key]?.missed || {}, rows = Object.entries(m).filter(x => x[1] > 0); return rows.length ? rows.map(([k, v]) => `${tags[k]}:${v}`).join("|") : "none"; }
function prediction(id) { const c = { activity1: ["ระยะทางและการกระจัดเท่ากันเสมอ", "ระยะทางอาจมากกว่าการกระจัด"], activity2: ["speed และ velocity เหมือนกัน", "speed เป็นบวกได้ แม้ average velocity เป็นศูนย์"], activity3: ["acceleration แปลว่าเร็วขึ้นเท่านั้น", "acceleration คือความเร็วเปลี่ยนไป"] }[id]; return state.predictions[id] === undefined ? "-" : c[state.predictions[id]]; }
function captureObs() {
  if (!$("#teacher-notes")) return;
  state.teacherObservation = { discipline: $("#obs-discipline").value.trim(), responsibility: $("#obs-responsibility").value.trim(), collaboration: $("#obs-collaboration").value.trim(), reasoning: $("#obs-reasoning").value.trim() };
  state.teacherNotes = $("#teacher-notes").value.trim(); save();
}
function exportCsv() {
  captureObs(); const e = state.simulationEvidence, o = state.teacherObservation;
  const head = ["studentName","className","studentNumber","groupName","pretestScore","posttestScore","improvement","misconceptionsBefore","misconceptionsAfter","completedActivities","activity1DistanceTotal","activity1Displacement","activity1Time","activity1WaypointCount","activity1PathSummary","activity1DistanceDisplacementComparison","activity2Distance","activity2Displacement","activity2Time","activity2Speed","activity2Velocity","activity2Direction","activity2SpeedVelocityConclusion","activity3InitialVelocityV0","activity3FinalVelocity","activity3DeltaT","activity3Acceleration","activity3Slope","activity3SlopeConclusion","interpretSummary","reflectSummary","exitTicket","discipline","responsibility","collaboration","reasoning","teacherNotes","timestamp"];
  const row = [state.profile.name,state.profile.className,state.profile.studentNumber,state.profile.groupName,state.scores.pretest?.score ?? "",state.scores.posttest?.score ?? "",improve(),missText("pretest"),missText("posttest"),Object.keys(state.completed).length,e.activity1.distanceTotal ?? "",e.activity1.displacement ?? "",e.activity1.time ?? "",e.activity1.waypointCount ?? "",e.activity1.pathSummary ?? "",e.activity1.comparison ?? "",e.activity2.distance ?? "",e.activity2.displacement ?? "",e.activity2.time ?? "",e.activity2.speed ?? "",e.activity2.velocity ?? "",e.activity2.direction ?? "",e.activity2.conclusion ?? "",e.activity3.v0 ?? "",e.activity3.v ?? "",e.activity3.deltaT ?? "",e.activity3.acceleration ?? "",e.activity3.slope ?? "",e.activity3.conclusion ?? "",activities.map(a => state.reflections[a.id]?.interpret || "").filter(Boolean).join(" | "),activities.map(a => state.reflections[a.id]?.reflect || "").filter(Boolean).join(" | "),[state.exitTicket.understand,state.exitTicket.confused,state.exitTicket.level,state.exitTicket.reason].filter(Boolean).join(" | "),o.discipline,o.responsibility,o.collaboration,o.reasoning,state.teacherNotes,new Date().toISOString()];
  download("motionverse-focused-evidence.csv", "\uFEFF" + [head, row].map(r => r.map(v => `"${String(v ?? "").replaceAll('"', '""')}"`).join(",")).join("\n"), "text/csv;charset=utf-8");
}
function download(name, content, type) { const a = document.createElement("a"), u = URL.createObjectURL(new Blob([content], { type })); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); URL.revokeObjectURL(u); }

function bindGlobal() {
  bindNav(document);
  $("#sound-toggle")?.addEventListener("click", () => {
    state.sound = !state.sound; save(); $("#sound-toggle").textContent = `เสียง: ${state.sound ? "เปิด" : "ปิด"}`;
    if (state.sound && !audio) { const C = window.AudioContext || window.webkitAudioContext; if (C) { const ctx = new C(), g = ctx.createGain(), o = ctx.createOscillator(); g.gain.value = .015; o.frequency.value = 132; o.connect(g); g.connect(ctx.destination); o.start(); audio = { ctx, o }; } }
    if (!state.sound && audio) { audio.o.stop(); audio.ctx.close(); audio = null; }
  });
  $("#motion-toggle")?.addEventListener("click", () => { state.reducedMotion = !state.reducedMotion; save(); render(); });
}

function starfield() {
  const c = $("#starfield"); if (!c) return; const ctx = c.getContext("2d"), stars = Array.from({ length: 80 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 1.7 + .4 }));
  const draw = () => { const d = devicePixelRatio || 1, w = innerWidth, h = innerHeight; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0); ctx.clearRect(0, 0, w, h); stars.forEach(s => { s.y = (s.y + .0008) % 1; ctx.fillStyle = "rgba(0,240,255,.45)"; ctx.beginPath(); ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2); ctx.fill(); }); if (!state.reducedMotion) requestAnimationFrame(draw); }; draw();
}
addEventListener("resize", () => { if (state.screen === "activity1") drawA1(); if (state.screen === "activity2") drawA2(); if (state.screen === "activity3") drawA3(); });
if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("./service-worker.js").catch(() => {}));
bindGlobal(); starfield(); render();
