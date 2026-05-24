const STORAGE_KEY = "motionverse-state-v1";

const characters = [
  {
    id: "distance",
    name: "Lady Patha",
    thai: "เลดี้พาธา",
    concept: "ระยะทาง (Distance)",
    type: "Scalar",
    image: "assets/distance.png",
    color: "green",
    role: "ผู้พิทักษ์เส้นทางจริง",
    personality: "อบอุ่น ช่างสังเกต ชวนผู้เรียนนับทุกก้าวของการเคลื่อนที่",
    dialogue: "อย่ามองแค่จุดเริ่มกับจุดจบ ลองตามรอยเส้นทางจริงทั้งหมดก่อน"
  },
  {
    id: "displacement",
    name: "Duchess Delta",
    thai: "ดัชเชสเดลตา",
    concept: "การกระจัด (Displacement)",
    type: "Vector",
    image: "assets/displacement.png",
    color: "blue",
    role: "ผู้พิทักษ์การเปลี่ยนตำแหน่ง",
    personality: "มั่นใจ แม่นยำ ย้ำหลักฐานจากจุดเริ่มถึงจุดสุดท้าย",
    dialogue: "คำถามสำคัญคือ สุดท้ายเธออยู่ห่างจากจุดเริ่มเท่าใด และไปทางไหน"
  },
  {
    id: "speed",
    name: "Captain Swift",
    thai: "กัปตันสวิฟต์",
    concept: "อัตราเร็ว (Speed)",
    type: "Scalar",
    image: "assets/speed.png",
    color: "red",
    role: "ครูฝึกแห่งอัตราการเดินทาง",
    personality: "กระฉับกระเฉง ชอบภารกิจจับเวลาและการคำนวณเร็ว",
    dialogue: "ถ้าต้องการรู้ว่าไปได้เร็วแค่ไหน ให้ใช้ระยะทางรวมหารด้วยเวลา"
  },
  {
    id: "velocity",
    name: "Prince Vector",
    thai: "พรินซ์เวกเตอร์",
    concept: "ความเร็ว (Velocity)",
    type: "Vector",
    image: "assets/velocity.png",
    color: "blue",
    role: "นักนำทางแห่งทิศทาง",
    personality: "สุขุม เป็นระบบ ไม่ยอมให้คำตอบขาดทิศทาง",
    dialogue: "ความเร็วไม่ใช่แค่เร็วเท่าไร แต่ต้องรู้ว่าไปทางไหนด้วย"
  },
  {
    id: "acceleration",
    name: "Archmage Accelera",
    thai: "อาร์ชเมจแอคเซเลรา",
    concept: "ความเร่ง (Acceleration)",
    type: "Vector",
    image: "assets/acceleration.png",
    color: "violet",
    role: "จอมเวทแห่งการเปลี่ยนความเร็ว",
    personality: "ลึกลับ ชัดเจน ชอบเปิดโปงความเข้าใจผิดเรื่องเร่งและชะลอ",
    dialogue: "เมื่อความเร็วเปลี่ยน ไม่ว่าจะขนาดหรือทิศทาง อาณาจักรเรียกสิ่งนั้นว่าความเร่ง"
  }
];

const misconceptions = {
  distanceDisplacement: "ระยะทาง vs การกระจัด",
  speedVelocity: "อัตราเร็ว vs ความเร็ว",
  scalarVector: "สเกลาร์ vs เวกเตอร์",
  acceleration: "ความเร่ง",
  quantitySelection: "การเลือกปริมาณให้เหมาะกับสถานการณ์"
};

const assessmentQuestions = [
  {
    id: "q1",
    tag: "distanceDisplacement",
    prompt: "นักเรียนคนหนึ่งกล่าวว่า ระยะทางและการกระจัดเป็นปริมาณชนิดเดียวกัน เพราะมีหน่วยเป็นเมตรเหมือนกัน ข้อใดถูกต้องที่สุด",
    choices: [
      "ถูกต้อง เพราะหน่วยเหมือนกัน",
      "ถูกต้อง เพราะทั้งคู่เกี่ยวกับการเคลื่อนที่",
      "ไม่ถูกต้อง เพราะการกระจัดมีทิศทาง แต่ระยะทางไม่มี",
      "ไม่ถูกต้อง เพราะระยะทางมีทิศทาง แต่การกระจัดไม่มี"
    ],
    answer: 2
  },
  {
    id: "q2",
    tag: "distanceDisplacement",
    prompt: "นักเรียนเดินจาก A ไป B ระยะ 10 เมตร แล้วเดินกลับมาที่ A ข้อใดถูกต้อง",
    choices: [
      "ระยะทาง = 0 การกระจัด = 0",
      "ระยะทาง = 10 การกระจัด = 10",
      "ระยะทาง = 20 การกระจัด = 20",
      "ระยะทาง = 20 การกระจัด = 0"
    ],
    answer: 3
  },
  {
    id: "q3",
    tag: "speedVelocity",
    prompt: "ข้อใดอธิบายความแตกต่างระหว่างอัตราเร็วและความเร็วได้ถูกต้องที่สุด",
    choices: [
      "อัตราเร็วและความเร็วเหมือนกันทุกกรณี",
      "อัตราเร็วมีทิศทาง แต่ความเร็วไม่มี",
      "ความเร็วมีทั้งขนาดและทิศทาง แต่อัตราเร็วมีเฉพาะขนาด",
      "อัตราเร็วใช้หน่วยเมตร ส่วนความเร็วใช้หน่วยวินาที"
    ],
    answer: 2
  },
  {
    id: "q4",
    tag: "quantitySelection",
    prompt: "วัตถุเคลื่อนที่จากจุด A ไปทางตะวันออก 10 เมตร แล้วกลับมาทางตะวันตก 4 เมตร หากต้องการหาตำแหน่งสุดท้ายจากจุดเริ่มต้น ควรใช้ปริมาณใด",
    choices: [
      "ระยะทาง 14 เมตร",
      "เวลาในการเคลื่อนที่",
      "อัตราเร็วเฉลี่ย",
      "การกระจัด 6 เมตร ไปทางตะวันออก"
    ],
    answer: 3
  },
  {
    id: "q5",
    tag: "acceleration",
    prompt: "รถคันหนึ่งวิ่งด้วยความเร็วคงที่ 20 m/s เป็นเวลา 10 วินาที ข้อใดถูกต้อง",
    choices: [
      "มีความเร่ง เพราะมีความเร็ว",
      "ไม่มีความเร่ง เพราะความเร็วไม่เปลี่ยน",
      "มีความเร่ง เพราะมีเวลา",
      "ไม่มีความเร่ง เพราะไม่มีระยะทาง"
    ],
    answer: 1
  },
  {
    id: "q6",
    tag: "speedVelocity",
    prompt: "ต้องการหา “ความเร็วเฉลี่ย (velocity)” นักเรียนควรใช้ปริมาณใด",
    choices: [
      "การกระจัด / เวลา",
      "ระยะทาง / เวลา",
      "เวลา / ระยะทาง",
      "อัตราเร็ว / เวลา"
    ],
    answer: 0
  }
];

const postQuestions = [
  {
    id: "p1",
    tag: "distanceDisplacement",
    prompt: "นักเรียนเดินรอบสนามหนึ่งรอบและกลับสู่จุดเริ่มต้น ข้อใดถูกต้องที่สุด",
    choices: [
      "ระยะทางเป็นศูนย์",
      "การกระจัดเป็นศูนย์",
      "ระยะทางและการกระจัดเท่ากันเสมอ",
      "การกระจัดมากกว่าระยะทาง"
    ],
    answer: 1
  },
  {
    id: "p2",
    tag: "scalarVector",
    prompt: "ข้อความใดเป็นข้อมูลแบบเวกเตอร์ชัดเจนที่สุด",
    choices: [
      "เดิน 500 เมตร",
      "ใช้เวลา 20 วินาที",
      "เคลื่อนที่ 500 เมตรไปทางทิศใต้",
      "อัตราเร็ว 10 m/s"
    ],
    answer: 2
  },
  {
    id: "p3",
    tag: "speedVelocity",
    prompt: "นักเรียนสองคนใช้เวลาเท่ากัน คนหนึ่งวิ่งเป็นวงกลมกลับจุดเดิม อีกคนวิ่งเป็นเส้นตรง ข้อใดควรพิจารณาเมื่อต้องการหา velocity",
    choices: [
      "ระยะทางรวมเท่านั้น",
      "การกระจัดและเวลา",
      "สีของเส้นทาง",
      "จำนวนก้าวเท่านั้น"
    ],
    answer: 1
  },
  {
    id: "p4",
    tag: "acceleration",
    prompt: "วัตถุเคลื่อนที่ด้วยอัตราเร็วเท่าเดิมแต่เปลี่ยนทิศทางตลอดเวลา ข้อใดถูกต้อง",
    choices: [
      "ไม่มีความเร่ง เพราะอัตราเร็วคงที่",
      "มีความเร่ง เพราะความเร็วเปลี่ยนทิศทาง",
      "ไม่มีความเร็ว",
      "มีเฉพาะระยะทาง ไม่มีการกระจัด"
    ],
    answer: 1
  },
  {
    id: "p5",
    tag: "quantitySelection",
    prompt: "ต้องการรู้ว่าใช้เวลากี่ชั่วโมงในการเดินทาง 500 km ด้วยอัตราเร็วเฉลี่ย 80 km/h ควรใช้ความสัมพันธ์ใด",
    choices: [
      "เวลา = ระยะทาง / อัตราเร็วเฉลี่ย",
      "เวลา = อัตราเร็ว / ระยะทาง",
      "เวลา = การกระจัด x อัตราเร็ว",
      "เวลา = ความเร่ง / ความเร็ว"
    ],
    answer: 0
  },
  {
    id: "p6",
    tag: "acceleration",
    prompt: "รถออกจากหยุดนิ่งจนมีความเร็ว 20 m/s ในเวลา 5 s ความเร่งเฉลี่ยเท่าใด",
    choices: [
      "2 m/s²",
      "4 m/s²",
      "10 m/s²",
      "100 m/s²"
    ],
    answer: 1
  }
];

const missions = [
  {
    id: "m1",
    title: "Mission 1: Distance vs Displacement",
    thaiTitle: "ภารกิจที่ 1 ระยะทางกับการกระจัด",
    character: "displacement",
    target: "แยกเส้นทางจริงออกจากเวกเตอร์จุดเริ่มถึงจุดสุดท้าย",
    misconception: "distanceDisplacement"
  },
  {
    id: "m2",
    title: "Mission 2: Speed vs Velocity",
    thaiTitle: "ภารกิจที่ 2 อัตราเร็วกับความเร็ว",
    character: "velocity",
    target: "คำนวณอัตราเร็วจากระยะทาง และความเร็วจากการกระจัด",
    misconception: "speedVelocity"
  },
  {
    id: "m3",
    title: "Mission 3: Scalar vs Vector",
    thaiTitle: "ภารกิจที่ 3 สเกลาร์กับเวกเตอร์",
    character: "distance",
    target: "จำแนกปริมาณที่มีเฉพาะขนาดกับปริมาณที่มีขนาดและทิศทาง",
    misconception: "scalarVector"
  },
  {
    id: "m4",
    title: "Mission 4: Acceleration",
    thaiTitle: "ภารกิจที่ 4 ความเร่ง",
    character: "acceleration",
    target: "อธิบายความเร่งจากการเปลี่ยนความเร็วต่อเวลา",
    misconception: "acceleration"
  },
  {
    id: "m5",
    title: "Mission 5: Motion Master Challenge",
    thaiTitle: "ภารกิจที่ 5 บอสแห่งมโนทัศน์",
    character: "speed",
    target: "เลือกปริมาณการเคลื่อนที่ให้เหมาะสมกับสถานการณ์",
    misconception: "quantitySelection"
  }
];

const routeSets = {
  straight: {
    label: "เส้นตรงไปตะวันออก",
    points: [[1, 3], [7, 3]],
    note: "ระยะทางเท่ากับขนาดของการกระจัดเมื่อเคลื่อนที่เป็นเส้นตรงทิศเดียว"
  },
  lpath: {
    label: "เส้นทางรูปตัว L",
    points: [[1, 5], [1, 2], [6, 2]],
    note: "ระยะทางเป็นผลรวมของเส้นทางจริง แต่การกระจัดเป็นเส้นตรงจากต้นทางถึงปลายทาง"
  },
  roundtrip: {
    label: "ไปแล้วกลับจุดเดิม",
    points: [[2, 3], [7, 3], [2, 3]],
    note: "ระยะทางไม่เป็นศูนย์ แต่การกระจัดเป็นศูนย์เพราะกลับมาที่จุดเริ่ม"
  },
  zigzag: {
    label: "เส้นทางซิกแซก",
    points: [[1, 5], [3, 2], [5, 5], [7, 2]],
    note: "เส้นทางยิ่งคด ระยะทางยิ่งมาก แต่การกระจัดดูเฉพาะต้นทางถึงปลายทาง"
  }
};

const challengeItems = [
  {
    prompt: "เดินไป 8 m ทางตะวันออก แล้วกลับ 3 m ทางตะวันตก ต้องการตำแหน่งสุดท้ายจากจุดเริ่มต้น",
    answer: "displacement",
    tag: "distanceDisplacement",
    feedback: "ต้องใช้การกระจัด เพราะถามตำแหน่งสุดท้ายเทียบกับจุดเริ่มต้นพร้อมทิศทาง"
  },
  {
    prompt: "รถเดินทางได้ระยะทางรวม 500 km ใน 6.25 h ต้องการอัตราการเดินทางเฉลี่ย",
    answer: "speed",
    tag: "speedVelocity",
    feedback: "ต้องใช้อัตราเร็วเฉลี่ย = ระยะทาง / เวลา"
  },
  {
    prompt: "ข้อความว่า 20 m/s ไปทางทิศเหนือ เป็นปริมาณชนิดใด",
    answer: "vector",
    tag: "scalarVector",
    feedback: "มีทั้งขนาดและทิศทาง จึงเป็นปริมาณเวกเตอร์"
  },
  {
    prompt: "รถชะลอจาก 20 m/s เหลือ 5 m/s ใน 3 s ต้องการบอกการเปลี่ยนความเร็วต่อเวลา",
    answer: "acceleration",
    tag: "acceleration",
    feedback: "ความเร่งเกิดได้ทั้งเร็วขึ้นและช้าลง เพราะความเร็วเปลี่ยน"
  },
  {
    prompt: "ต้องการรู้ว่าใช้เวลากี่ชั่วโมงเมื่อรู้ระยะทางและอัตราเร็วเฉลี่ย",
    answer: "timeFromSpeed",
    tag: "quantitySelection",
    feedback: "เลือกความสัมพันธ์ เวลา = ระยะทาง / อัตราเร็วเฉลี่ย"
  }
];

let state = loadState();
let routeKey = "roundtrip";
let missionAnswers = {};

function defaultState() {
  return {
    screen: "home",
    profile: { name: "", classroom: "", group: "" },
    pretest: null,
    posttest: null,
    missions: {},
    reflections: [],
    events: [],
    exitTicket: null,
    teacherNotes: ""
  };
}

function loadState() {
  try {
    return { ...defaultState(), ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
  } catch {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function track(event, payload = {}) {
  state.events.push({ event, payload, time: new Date().toISOString() });
  saveState();
}

function $(selector, root = document) {
  return root.querySelector(selector);
}

function $all(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

function setScreen(screen) {
  state.screen = screen;
  saveState();
  render();
}

function app() {
  return $("#app");
}

function characterById(id) {
  return characters.find((item) => item.id === id);
}

function fmt(value, digits = 2) {
  return Number(value).toFixed(digits).replace(/\.00$/, "");
}

function percent(value, total) {
  if (!total) return 0;
  return Math.round((value / total) * 100);
}

function render() {
  $all(".nav button").forEach((button) => button.classList.toggle("active", button.dataset.screen === state.screen));
  const target = app();
  target.innerHTML = "";
  const screen = state.screen;
  if (screen === "home") renderHome(target);
  if (screen === "characters") renderCharacters(target);
  if (screen === "pretest") renderAssessment(target, "pretest", assessmentQuestions);
  if (screen === "missions") renderMissionMap(target);
  if (screen.startsWith("mission:")) renderMission(target, screen.split(":")[1]);
  if (screen === "posttest") renderAssessment(target, "posttest", postQuestions);
  if (screen === "dashboard") renderDashboard(target);
  if (screen === "teacher") renderTeacher(target);
  target.focus({ preventScroll: true });
}

function renderHome(root) {
  root.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <span class="eyebrow">Grade 11 Physics Simulation | ลด Misconception เรื่องการเคลื่อนที่</span>
        <h1>MOTIONVERSE: The Kingdom of Motion</h1>
        <p class="lead">อาณาจักรฟิสิกส์แฟนตาซี-ไซไฟที่ให้นักเรียนคาดการณ์ ทดลองจำลองสถานการณ์ ตีความหลักฐาน และสะท้อนความเข้าใจ เพื่อแยก ระยะทาง การกระจัด อัตราเร็ว ความเร็ว และความเร่งอย่างถูกต้อง</p>
        <div class="card">
          <div class="card-body">
            <h2>ข้อมูลผู้เรียน / กลุ่ม</h2>
            <p>ข้อมูลนี้เก็บในเครื่องเพื่อสร้างรายงานการเรียนรู้และหลักฐานประกอบการประเมิน PA</p>
            <div class="form-grid">
              <label class="field">ชื่อผู้เรียน<input id="profile-name" value="${escapeHtml(state.profile.name)}" placeholder="เช่น นาย/นางสาว..."></label>
              <label class="field">ชั้น / ห้อง<input id="profile-classroom" value="${escapeHtml(state.profile.classroom)}" placeholder="เช่น ม.5/1"></label>
              <label class="field">กลุ่ม<input id="profile-group" value="${escapeHtml(state.profile.group)}" placeholder="เช่น กลุ่มที่ 1"></label>
              <label class="field">บทบาทในกลุ่ม
                <select id="profile-role">
                  ${["Predictor", "Controller", "Evidence Finder", "Explainer"].map((role) => `<option ${state.profile.role === role ? "selected" : ""}>${role}</option>`).join("")}
                </select>
              </label>
            </div>
            <div class="hero-actions">
              <button class="primary-button" id="save-profile" type="button">บันทึกและพบตัวละคร</button>
              <button class="ghost-button" data-screen="missions" type="button">เข้าสู่แผนที่ภารกิจ</button>
              <button class="ghost-button" data-screen="teacher" type="button">Teacher View</button>
            </div>
          </div>
        </div>
      </div>
      <div class="hero-gallery" aria-label="ตัวละครหลัก">
        ${characters.slice(0, 5).map((character) => `<img src="${character.image}" alt="${character.concept} - ${character.thai}">`).join("")}
      </div>
    </section>
  `;

  $("#save-profile").addEventListener("click", () => {
    state.profile = {
      name: $("#profile-name").value.trim(),
      classroom: $("#profile-classroom").value.trim(),
      group: $("#profile-group").value.trim(),
      role: $("#profile-role").value
    };
    track("profile_saved", state.profile);
    setScreen("characters");
  });
  bindScreenButtons(root);
}

function renderCharacters(root) {
  root.innerHTML = `
    <section>
      <div class="section-head">
        <div>
          <span class="eyebrow">Character Design Bible</span>
          <h1>ตัวละครหลักของ Motionverse</h1>
          <p>ภาพตัวละครเป็น Canonical Asset ใช้ตามไฟล์อ้างอิงเดิม ไม่ออกแบบใหม่</p>
        </div>
        <button class="primary-button" data-screen="pretest" type="button">ไปทำ Pretest</button>
      </div>
      <div class="grid five">
        ${characters.map((character) => `
          <article class="card character-card">
            <img src="${character.image}" alt="${character.thai} ${character.concept}">
            <div class="card-body">
              <h2>${character.thai}</h2>
              <strong>${character.name}</strong>
              <div class="concept">
                <span class="pill ${character.type.toLowerCase()}">${character.concept}</span>
                <span class="pill ${character.type.toLowerCase()}">${character.type === "Scalar" ? "ขนาดเท่านั้น" : "ขนาด + ทิศทาง"}</span>
              </div>
              <p><strong>บทบาท:</strong> ${character.role}</p>
              <p><strong>บุคลิก:</strong> ${character.personality}</p>
              <p><strong>Dialogue:</strong> “${character.dialogue}”</p>
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `;
  bindScreenButtons(root);
}

function renderAssessment(root, type, questions) {
  const record = state[type];
  root.innerHTML = `
    <section>
      <div class="section-head">
        <div>
          <span class="eyebrow">${type === "pretest" ? "Diagnostic Test" : "Posttest"}</span>
          <h1>${type === "pretest" ? "แบบทดสอบก่อนเรียน" : "แบบทดสอบหลังเรียน"}</h1>
          <p>จำนวน 6 ข้อ เพื่อเก็บหลักฐานมโนทัศน์และเปรียบเทียบผลก่อน-หลังเรียน</p>
        </div>
        ${record ? `<span class="badge">คะแนนล่าสุด ${record.score}/${questions.length} (${percent(record.score, questions.length)}%)</span>` : ""}
      </div>
      <form id="assessment-form" class="grid">
        ${questions.map((question, index) => `
          <fieldset class="assessment-item">
            <h3>${index + 1}. ${question.prompt}</h3>
            <div class="choices">
              ${question.choices.map((choice, choiceIndex) => `
                <label class="choice">
                  <input type="radio" name="${question.id}" value="${choiceIndex}" ${record?.answers?.[question.id] === choiceIndex ? "checked" : ""}>
                  <span>${choice}</span>
                </label>
              `).join("")}
            </div>
          </fieldset>
        `).join("")}
        <div class="row-actions">
          <button class="primary-button" type="submit">ส่งคำตอบ</button>
          <button class="ghost-button" type="button" data-screen="${type === "pretest" ? "missions" : "dashboard"}">${type === "pretest" ? "ไปภารกิจ" : "ดูรายงาน"}</button>
        </div>
      </form>
      <div id="assessment-feedback"></div>
    </section>
  `;

  $("#assessment-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const answers = {};
    let score = 0;
    const missed = {};
    questions.forEach((question) => {
      const value = Number(new FormData(event.currentTarget).get(question.id));
      answers[question.id] = Number.isNaN(value) ? null : value;
      if (answers[question.id] === question.answer) {
        score += 1;
      } else {
        missed[question.tag] = (missed[question.tag] || 0) + 1;
      }
    });
    state[type] = { score, answers, missed, completedAt: new Date().toISOString() };
    track(`${type}_submitted`, { score, missed });
    saveState();
    renderAssessment(root, type, questions);
    $("#assessment-feedback").innerHTML = `
      <div class="feedback ${score >= 4 ? "good" : "bad"}">
        <strong>ผลลัพธ์: ${score}/${questions.length}</strong>
        <p>${score >= 4 ? "ผ่านเกณฑ์เบื้องต้น ต่อไปให้ใช้ Simulation ยืนยันเหตุผล" : "พบมโนทัศน์ที่ควรซ่อมเสริม ระบบจะแนะนำจากภารกิจและรายงาน"}</p>
      </div>
    `;
  });
  bindScreenButtons(root);
}

function renderMissionMap(root) {
  root.innerHTML = `
    <section>
      <div class="section-head">
        <div>
          <span class="eyebrow">Mission Selection</span>
          <h1>แผนที่ภารกิจแห่ง Motionverse</h1>
          <p>ทุกภารกิจใช้วงจร Predict -> Simulation -> Interpret -> Reflect เพื่อซ่อมมโนทัศน์</p>
        </div>
        <button class="ghost-button" data-screen="dashboard" type="button">ดูความก้าวหน้า</button>
      </div>
      ${renderProgressStrip()}
      <div class="mission-map">
        ${missions.map((mission, index) => {
          const character = characterById(mission.character);
          const done = state.missions[mission.id]?.completed;
          return `
            <article class="card mission-card">
              <img src="${character.image}" alt="${mission.thaiTitle}">
              <div class="card-body">
                <span class="badge">${done ? "Quest Cleared" : "Level " + (index + 1)}</span>
                <h2>${mission.thaiTitle}</h2>
                <p>${mission.target}</p>
                <div class="concept">
                  <span class="pill">${misconceptions[mission.misconception]}</span>
                  <span class="pill">${character.concept}</span>
                </div>
                <button class="${done ? "ghost-button" : "primary-button"}" data-screen="mission:${mission.id}" type="button">${done ? "ทบทวนภารกิจ" : "เริ่มภารกิจ"}</button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>
  `;
  bindScreenButtons(root);
}

function renderMission(root, missionId) {
  const mission = missions.find((item) => item.id === missionId);
  const character = characterById(mission.character);
  root.innerHTML = `
    <section class="mission-shell">
      <div class="mission-header">
        <img src="${character.image}" alt="${character.thai} ${character.concept}">
        <div>
          <span class="eyebrow">${mission.title}</span>
          <h1>${mission.thaiTitle}</h1>
          <p>${mission.target}</p>
          <p><strong>${character.thai}:</strong> “${character.dialogue}”</p>
          <div class="mission-actions">
            <button class="ghost-button" data-screen="missions" type="button">กลับแผนที่</button>
            <button class="ghost-button" data-screen="dashboard" type="button">ดูรายงาน</button>
          </div>
        </div>
      </div>
      <div class="mission-layout" id="mission-content"></div>
    </section>
  `;

  if (missionId === "m1") renderMissionOne($("#mission-content"));
  if (missionId === "m2") renderMissionTwo($("#mission-content"));
  if (missionId === "m3") renderMissionThree($("#mission-content"));
  if (missionId === "m4") renderMissionFour($("#mission-content"));
  if (missionId === "m5") renderMissionFive($("#mission-content"));
  bindScreenButtons(root);
}

function renderMissionOne(root) {
  const selected = routeSets[routeKey];
  root.innerHTML = `
    <aside class="side-panel">
      <div class="panel">
        <div class="panel-body">
          <h2>Predict</h2>
          <p>เลือกเส้นทาง แล้วคาดการณ์ก่อนรัน Simulation</p>
          <div class="route-buttons">
            ${Object.entries(routeSets).map(([key, route]) => `<button class="${key === routeKey ? "active" : ""}" data-route="${key}" type="button">${route.label}</button>`).join("")}
          </div>
          <div class="choices" id="m1-predict">
            ${["ระยะทาง = การกระจัดเสมอ", "ระยะทางอาจมากกว่าการกระจัด", "การกระจัดมากกว่าระยะทางเสมอ"].map((item, index) => `<button class="choice" data-value="${index}" type="button">${item}</button>`).join("")}
          </div>
          <button class="primary-button" id="m1-run" type="button">Run Simulation</button>
        </div>
      </div>
      <div id="m1-feedback" class="feedback">เลือกคำทำนาย จากนั้นกด Run Simulation</div>
    </aside>
    <div class="sim-stage">
      <canvas class="sim-canvas" id="route-canvas" width="900" height="440"></canvas>
      <div class="metrics-grid" id="m1-metrics"></div>
      <div class="panel">
        <div class="panel-body">
          <h2>Interpret & Reflect</h2>
          <label class="field">เขียนสรุปจากหลักฐาน
            <textarea id="m1-reflect" placeholder="ตอนแรกฉันคิดว่า... แต่จาก Simulation ฉันเห็นว่า... ดังนั้น..."></textarea>
          </label>
          <button class="primary-button" id="m1-submit" type="button">บันทึกผลภารกิจ</button>
        </div>
      </div>
    </div>
  `;
  drawRouteCanvas("route-canvas", selected.points);
  updateMissionOneMetrics(selected);

  $all("[data-route]", root).forEach((button) => {
    button.addEventListener("click", () => {
      routeKey = button.dataset.route;
      renderMissionOne(root);
    });
  });
  bindChoiceGroup("#m1-predict", "m1Predict");
  $("#m1-run").addEventListener("click", () => {
    const metrics = routeMetrics(routeSets[routeKey].points);
    const prediction = missionAnswers.m1Predict;
    const correct = prediction === 1 || (routeKey === "straight" && prediction === 1);
    $("#m1-feedback").className = `feedback ${correct ? "good" : "bad"}`;
    $("#m1-feedback").innerHTML = `
      <strong>${correct ? "Prediction Match" : "เกิด Cognitive Conflict"}</strong>
      <p>${routeSets[routeKey].note}</p>
      <p>ระยะทาง = ${fmt(metrics.distance)} ช่อง, ขนาดการกระจัด = ${fmt(metrics.displacementMag)} ช่อง</p>
    `;
    track("mission_simulated", { mission: "m1", route: routeKey, metrics });
  });
  $("#m1-submit").addEventListener("click", () => completeMission("m1", scoreMissionOne(), $("#m1-reflect").value));
}

function renderMissionTwo(root) {
  const selected = routeSets[routeKey];
  root.innerHTML = `
    <aside class="side-panel">
      <div class="panel"><div class="panel-body">
        <h2>Predict</h2>
        <p>เลือกเส้นทางและเวลา แล้วเปรียบเทียบอัตราเร็วกับความเร็วเฉลี่ย</p>
        <div class="route-buttons">
          ${Object.entries(routeSets).map(([key, route]) => `<button class="${key === routeKey ? "active" : ""}" data-route="${key}" type="button">${route.label}</button>`).join("")}
        </div>
        <label class="field">เวลาในการเคลื่อนที่ (s)<input id="m2-time" type="range" min="1" max="12" step="1" value="5"></label>
        <div class="choices" id="m2-predict">
          ${["อัตราเร็วเฉลี่ยและความเร็วเฉลี่ยใช้ตัวตั้งเดียวกัน", "อัตราเร็วใช้ระยะทาง ส่วนความเร็วใช้การกระจัด", "ความเร็วเฉลี่ยไม่มีทิศทาง"].map((item, index) => `<button class="choice" data-value="${index}" type="button">${item}</button>`).join("")}
        </div>
        <button class="primary-button" id="m2-run" type="button">Run Simulation</button>
      </div></div>
      <div id="m2-feedback" class="feedback">เลือกคำทำนาย จากนั้นกด Run Simulation</div>
    </aside>
    <div class="sim-stage">
      <canvas class="sim-canvas" id="route-canvas" width="900" height="440"></canvas>
      <div class="metrics-grid" id="m2-metrics"></div>
      <canvas class="chart-canvas" id="m2-chart" width="900" height="300"></canvas>
      <div class="panel"><div class="panel-body">
        <h2>Interpret & Reflect</h2>
        <label class="field">อธิบายหลักฐานที่ทำให้อัตราเร็วและความเร็วต่างกัน
          <textarea id="m2-reflect"></textarea>
        </label>
        <button class="primary-button" id="m2-submit" type="button">บันทึกผลภารกิจ</button>
      </div></div>
    </div>
  `;
  drawRouteCanvas("route-canvas", selected.points);
  updateMissionTwoMetrics();

  $all("[data-route]", root).forEach((button) => button.addEventListener("click", () => {
    routeKey = button.dataset.route;
    renderMissionTwo(root);
  }));
  $("#m2-time").addEventListener("input", updateMissionTwoMetrics);
  bindChoiceGroup("#m2-predict", "m2Predict");
  $("#m2-run").addEventListener("click", () => {
    const correct = missionAnswers.m2Predict === 1;
    const metrics = speedVelocityMetrics();
    $("#m2-feedback").className = `feedback ${correct ? "good" : "bad"}`;
    $("#m2-feedback").innerHTML = `
      <strong>${correct ? "แนวคิดถูกต้อง" : "ยังสับสนระหว่าง Speed และ Velocity"}</strong>
      <p>อัตราเร็วเฉลี่ย = ระยะทาง / เวลา = ${fmt(metrics.avgSpeed)} ช่อง/s</p>
      <p>ความเร็วเฉลี่ย = การกระจัด / เวลา = ${fmt(metrics.avgVelocityX)}i + ${fmt(metrics.avgVelocityY)}j ช่อง/s</p>
    `;
    track("mission_simulated", { mission: "m2", metrics });
  });
  $("#m2-submit").addEventListener("click", () => completeMission("m2", scoreMissionTwo(), $("#m2-reflect").value));
}

function renderMissionThree(root) {
  const cards = [
    ["distance", "ระยะทาง 20 m", "scalar"],
    ["time", "เวลา 5 s", "scalar"],
    ["speed", "อัตราเร็ว 4 m/s", "scalar"],
    ["displacement", "การกระจัด 6 m ไปตะวันออก", "vector"],
    ["velocity", "ความเร็ว 3 m/s ไปทางเหนือ", "vector"],
    ["acceleration", "ความเร่ง -2 m/s²", "vector"]
  ];
  root.innerHTML = `
    <aside class="side-panel">
      <div class="panel"><div class="panel-body">
        <h2>Predict</h2>
        <p>คลิกการ์ดเพื่อสลับคำตอบระหว่าง Scalar และ Vector</p>
        <div class="feedback">Scalar = ขนาดเท่านั้น | Vector = ขนาด + ทิศทาง</div>
      </div></div>
      <div id="m3-feedback" class="feedback">จัดกลุ่มให้ครบทุกการ์ด แล้วกดตรวจคำตอบ</div>
    </aside>
    <div class="sim-stage">
      <div class="sort-grid">
        ${cards.map(([id, label]) => `
          <button class="sort-button" data-card="${id}" data-answer="" type="button">
            <strong>${label}</strong><br><span>ยังไม่เลือก</span>
          </button>
        `).join("")}
      </div>
      <div class="row-actions">
        <button class="primary-button" id="m3-check" type="button">ตรวจคำตอบ</button>
        <button class="ghost-button" id="m3-reset" type="button">เริ่มใหม่</button>
      </div>
      <div class="panel"><div class="panel-body">
        <h2>Reflect</h2>
        <label class="field">เขียนกฎจำแนกด้วยภาษาของตนเอง
          <textarea id="m3-reflect"></textarea>
        </label>
        <button class="primary-button" id="m3-submit" type="button">บันทึกผลภารกิจ</button>
      </div></div>
    </div>
  `;
  const answers = Object.fromEntries(cards.map(([id, , answer]) => [id, answer]));
  $all(".sort-button", root).forEach((button) => {
    button.addEventListener("click", () => {
      const current = button.dataset.answer;
      const next = current === "" ? "scalar" : current === "scalar" ? "vector" : "";
      button.dataset.answer = next;
      button.classList.toggle("active", Boolean(next));
      $("span", button).textContent = next === "scalar" ? "Scalar: ขนาดเท่านั้น" : next === "vector" ? "Vector: ขนาด + ทิศทาง" : "ยังไม่เลือก";
      missionAnswers.m3 = missionAnswers.m3 || {};
      missionAnswers.m3[button.dataset.card] = next;
    });
  });
  $("#m3-check").addEventListener("click", () => {
    let score = 0;
    Object.entries(answers).forEach(([id, answer]) => {
      if (missionAnswers.m3?.[id] === answer) score += 1;
    });
    $("#m3-feedback").className = `feedback ${score >= 5 ? "good" : "bad"}`;
    $("#m3-feedback").innerHTML = `<strong>ผลการจำแนก ${score}/${cards.length}</strong><p>${score >= 5 ? "พร้อมเข้าสู่ความท้าทายต่อไป" : "ให้สังเกตว่าปริมาณเวกเตอร์ต้องมีทิศทางหรือเครื่องหมายที่สื่อทิศทาง"}</p>`;
    track("mission_checked", { mission: "m3", score });
  });
  $("#m3-reset").addEventListener("click", () => {
    missionAnswers.m3 = {};
    renderMissionThree(root);
  });
  $("#m3-submit").addEventListener("click", () => {
    const score = Object.entries(answers).filter(([id, answer]) => missionAnswers.m3?.[id] === answer).length;
    completeMission("m3", score, $("#m3-reflect").value, cards.length);
  });
}

function renderMissionFour(root) {
  root.innerHTML = `
    <aside class="side-panel">
      <div class="panel"><div class="panel-body">
        <h2>Predict</h2>
        <p>ปรับความเร็วต้น ความเร็วปลาย และเวลา เพื่อดูความเร่งเฉลี่ย</p>
        <label class="field">ความเร็วต้น u (m/s)<input id="m4-u" type="range" min="-20" max="30" value="0"></label>
        <label class="field">ความเร็วปลาย v (m/s)<input id="m4-v" type="range" min="-20" max="30" value="20"></label>
        <label class="field">เวลา t (s)<input id="m4-t" type="range" min="1" max="12" value="5"></label>
        <div class="choices" id="m4-predict">
          ${["มีความเร่งเฉพาะเมื่อเร็วขึ้น", "ช้าลงก็มีความเร่งเพราะความเร็วเปลี่ยน", "ถ้าอัตราเร็วคงที่แต่เปลี่ยนทิศทาง ไม่มีความเร่ง"].map((item, index) => `<button class="choice" data-value="${index}" type="button">${item}</button>`).join("")}
        </div>
        <button class="primary-button" id="m4-run" type="button">Run Simulation</button>
      </div></div>
      <div id="m4-feedback" class="feedback">ทดลองกรณีเร็วขึ้น ช้าลง และเปลี่ยนทิศทาง</div>
    </aside>
    <div class="sim-stage">
      <div class="metrics-grid" id="m4-metrics"></div>
      <canvas class="chart-canvas" id="m4-chart" width="900" height="330"></canvas>
      <div class="grid two">
        <div class="feedback">
          <strong>กรณีเปลี่ยนทิศทาง</strong>
          <p>แม้ขนาดอัตราเร็วคงที่ แต่ถ้าทิศทางของความเร็วเปลี่ยน ก็ถือว่าความเร็วเปลี่ยน จึงมีความเร่ง</p>
        </div>
        <div class="feedback">
          <strong>ตัวอย่างจากบทเรียน</strong>
          <p>รถออกจากหยุดนิ่งถึง 20 m/s ใน 5 s: a = (20 - 0) / 5 = 4 m/s²</p>
        </div>
      </div>
      <div class="panel"><div class="panel-body">
        <h2>Reflect</h2>
        <label class="field">อธิบายว่าทำไมการชะลอหรือเปลี่ยนทิศทางจึงเป็นความเร่งได้
          <textarea id="m4-reflect"></textarea>
        </label>
        <button class="primary-button" id="m4-submit" type="button">บันทึกผลภารกิจ</button>
      </div></div>
    </div>
  `;
  bindChoiceGroup("#m4-predict", "m4Predict");
  ["m4-u", "m4-v", "m4-t"].forEach((id) => $(`#${id}`).addEventListener("input", updateMissionFourMetrics));
  updateMissionFourMetrics();
  $("#m4-run").addEventListener("click", () => {
    const correct = missionAnswers.m4Predict === 1;
    const metrics = accelerationMetrics();
    $("#m4-feedback").className = `feedback ${correct ? "good" : "bad"}`;
    $("#m4-feedback").innerHTML = `<strong>${correct ? "แนวคิดถูกต้อง" : "ยังติดความเข้าใจว่า acceleration = speeding up เท่านั้น"}</strong><p>a = (v - u) / t = (${metrics.v} - ${metrics.u}) / ${metrics.t} = ${fmt(metrics.a)} m/s²</p>`;
    track("mission_simulated", { mission: "m4", metrics });
  });
  $("#m4-submit").addEventListener("click", () => completeMission("m4", missionAnswers.m4Predict === 1 ? 1 : 0, $("#m4-reflect").value, 1));
}

function renderMissionFive(root) {
  root.innerHTML = `
    <aside class="side-panel">
      <div class="panel"><div class="panel-body">
        <h2>Boss Battle</h2>
        <p>เลือกปริมาณที่เหมาะสมจากสถานการณ์ ก่อนคิดสูตร</p>
        <div class="quantity-grid">
          ${[
            ["distance", "ระยะทาง"],
            ["displacement", "การกระจัด"],
            ["speed", "อัตราเร็ว"],
            ["velocity", "ความเร็ว"],
            ["acceleration", "ความเร่ง"],
            ["vector", "เวกเตอร์"],
            ["timeFromSpeed", "เวลา = ระยะทาง/อัตราเร็ว"]
          ].map(([value, label]) => `<button class="quantity-button" data-quantity="${value}" type="button">${label}</button>`).join("")}
        </div>
      </div></div>
      <div id="m5-feedback" class="feedback">ตอบให้ครบ 5 สถานการณ์ แล้วกดสรุปผล</div>
    </aside>
    <div class="sim-stage">
      ${challengeItems.map((item, index) => `
        <div class="assessment-item" data-challenge="${index}">
          <h3>${index + 1}. ${item.prompt}</h3>
          <p class="hint">คำตอบที่เลือก: <strong class="selected-answer">ยังไม่เลือก</strong></p>
        </div>
      `).join("")}
      <div class="row-actions">
        <button class="primary-button" id="m5-check" type="button">สรุปผล Boss Battle</button>
      </div>
      <div class="panel"><div class="panel-body">
        <h2>Exit Reflection</h2>
        <label class="field">สิ่งที่เข้าใจชัดขึ้นที่สุด
          <textarea id="m5-reflect"></textarea>
        </label>
        <button class="primary-button" id="m5-submit" type="button">บันทึกผลภารกิจ</button>
      </div></div>
    </div>
  `;
  let activeChallenge = 0;
  missionAnswers.m5 = missionAnswers.m5 || {};
  $all("[data-challenge]").forEach((card) => card.addEventListener("click", () => {
    activeChallenge = Number(card.dataset.challenge);
    $all("[data-challenge]").forEach((item) => item.classList.remove("selected"));
    card.classList.add("selected");
  }));
  $("[data-challenge]").classList.add("selected");
  $all("[data-quantity]").forEach((button) => button.addEventListener("click", () => {
    missionAnswers.m5[activeChallenge] = button.dataset.quantity;
    const card = $(`[data-challenge="${activeChallenge}"]`);
    $(".selected-answer", card).textContent = button.textContent;
    activeChallenge = Math.min(challengeItems.length - 1, activeChallenge + 1);
    $all("[data-challenge]").forEach((item) => item.classList.remove("selected"));
    $(`[data-challenge="${activeChallenge}"]`).classList.add("selected");
  }));
  $("#m5-check").addEventListener("click", () => {
    let score = 0;
    const lines = challengeItems.map((item, index) => {
      const correct = missionAnswers.m5[index] === item.answer;
      if (correct) score += 1;
      return `<p><strong>ข้อ ${index + 1}:</strong> ${correct ? "ถูกต้อง" : "ยังต้องทบทวน"} - ${item.feedback}</p>`;
    }).join("");
    $("#m5-feedback").className = `feedback ${score >= 4 ? "good" : "bad"}`;
    $("#m5-feedback").innerHTML = `<strong>คะแนน Boss Battle ${score}/${challengeItems.length}</strong>${lines}`;
    track("boss_checked", { score });
  });
  $("#m5-submit").addEventListener("click", () => {
    const score = challengeItems.filter((item, index) => missionAnswers.m5[index] === item.answer).length;
    completeMission("m5", score, $("#m5-reflect").value, challengeItems.length);
    setScreen("posttest");
  });
}

function bindChoiceGroup(selector, key) {
  $all(`${selector} .choice`).forEach((button) => {
    button.addEventListener("click", () => {
      $all(`${selector} .choice`).forEach((item) => item.classList.remove("selected"));
      button.classList.add("selected");
      missionAnswers[key] = Number(button.dataset.value);
    });
  });
}

function completeMission(id, score, reflection, total = 1) {
  state.missions[id] = {
    completed: true,
    score,
    total,
    percent: percent(score, total),
    completedAt: new Date().toISOString()
  };
  if (reflection?.trim()) {
    state.reflections.push({ mission: id, text: reflection.trim(), time: new Date().toISOString() });
  }
  track("mission_completed", { id, score, total });
  saveState();
  setScreen("missions");
}

function scoreMissionOne() {
  return missionAnswers.m1Predict === 1 ? 1 : 0;
}

function scoreMissionTwo() {
  return missionAnswers.m2Predict === 1 ? 1 : 0;
}

function routeMetrics(points) {
  let distance = 0;
  for (let index = 1; index < points.length; index += 1) {
    distance += Math.hypot(points[index][0] - points[index - 1][0], points[index][1] - points[index - 1][1]);
  }
  const dx = points[points.length - 1][0] - points[0][0];
  const dy = points[points.length - 1][1] - points[0][1];
  return { distance, dx, dy, displacementMag: Math.hypot(dx, dy) };
}

function drawRouteCanvas(id, points) {
  const canvas = $(`#${id}`);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#e3ebf4";
  ctx.lineWidth = 1;
  for (let x = 70; x < width; x += 90) {
    ctx.beginPath();
    ctx.moveTo(x, 32);
    ctx.lineTo(x, height - 42);
    ctx.stroke();
  }
  for (let y = 52; y < height; y += 58) {
    ctx.beginPath();
    ctx.moveTo(42, y);
    ctx.lineTo(width - 42, y);
    ctx.stroke();
  }
  const map = ([x, y]) => [70 + x * 95, 40 + y * 58];
  const mapped = points.map(map);

  ctx.strokeStyle = "#15803d";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  mapped.forEach(([x, y], index) => {
    if (index === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();

  const [sx, sy] = mapped[0];
  const [ex, ey] = mapped[mapped.length - 1];
  drawArrow(ctx, sx, sy - 22, ex, ey - 22, "#2563eb", 5);

  mapped.forEach(([x, y], index) => {
    ctx.fillStyle = index === 0 ? "#17324d" : index === mapped.length - 1 ? "#b4232f" : "#b7791f";
    ctx.beginPath();
    ctx.arc(x, y, 11, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = "#172536";
  ctx.font = "bold 20px Tahoma";
  ctx.fillText("เส้นทางจริง = ระยะทาง", 48, height - 18);
  ctx.fillStyle = "#2563eb";
  ctx.fillText("ลูกศรตรง = การกระจัด", 320, height - 18);
}

function drawArrow(ctx, x1, y1, x2, y2, color, width = 4) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(x2 - 16 * Math.cos(angle - Math.PI / 6), y2 - 16 * Math.sin(angle - Math.PI / 6));
  ctx.lineTo(x2 - 16 * Math.cos(angle + Math.PI / 6), y2 - 16 * Math.sin(angle + Math.PI / 6));
  ctx.closePath();
  ctx.fill();
}

function updateMissionOneMetrics(route) {
  const metrics = routeMetrics(route.points);
  $("#m1-metrics").innerHTML = metricHtml([
    ["ระยะทาง", `${fmt(metrics.distance)} ช่อง`, "เส้นทางจริงทั้งหมด"],
    ["การกระจัด", `${fmt(metrics.displacementMag)} ช่อง`, `dx=${fmt(metrics.dx)}, dy=${fmt(metrics.dy)}`],
    ["ชนิดของระยะทาง", "Scalar", "มีเฉพาะขนาด"],
    ["ชนิดของการกระจัด", "Vector", "มีขนาดและทิศทาง"]
  ]);
}

function speedVelocityMetrics() {
  const metrics = routeMetrics(routeSets[routeKey].points);
  const time = Number($("#m2-time").value);
  return {
    ...metrics,
    time,
    avgSpeed: metrics.distance / time,
    avgVelocityX: metrics.dx / time,
    avgVelocityY: metrics.dy / time
  };
}

function updateMissionTwoMetrics() {
  const metrics = speedVelocityMetrics();
  $("#m2-metrics").innerHTML = metricHtml([
    ["เวลา", `${metrics.time} s`, "ตัวหารร่วม"],
    ["อัตราเร็วเฉลี่ย", `${fmt(metrics.avgSpeed)} ช่อง/s`, "ระยะทาง / เวลา"],
    ["ความเร็วเฉลี่ย", `${fmt(metrics.avgVelocityX)}i, ${fmt(metrics.avgVelocityY)}j`, "การกระจัด / เวลา"],
    ["ข้อสังเกต", routeKey === "roundtrip" ? "velocity = 0" : "ต้องมีทิศทาง", "ดูจาก vector"]
  ]);
  drawBarChart("m2-chart", [
    ["Distance", metrics.distance, "#15803d"],
    ["|Displacement|", metrics.displacementMag, "#2563eb"],
    ["Avg speed", metrics.avgSpeed, "#b4232f"],
    ["|Avg velocity|", Math.hypot(metrics.avgVelocityX, metrics.avgVelocityY), "#7c3aed"]
  ]);
}

function accelerationMetrics() {
  const u = Number($("#m4-u").value);
  const v = Number($("#m4-v").value);
  const t = Number($("#m4-t").value);
  const a = (v - u) / t;
  return { u, v, t, a };
}

function updateMissionFourMetrics() {
  const metrics = accelerationMetrics();
  $("#m4-metrics").innerHTML = metricHtml([
    ["u", `${metrics.u} m/s`, "ความเร็วต้น"],
    ["v", `${metrics.v} m/s`, "ความเร็วปลาย"],
    ["t", `${metrics.t} s`, "ช่วงเวลา"],
    ["a", `${fmt(metrics.a)} m/s²`, "(v-u)/t"]
  ]);
  drawLineChart("m4-chart", metrics.u, metrics.v, metrics.t);
}

function metricHtml(items) {
  return items.map(([label, value, note]) => `<div class="metric"><span>${label}</span><strong>${value}</strong><span>${note}</span></div>`).join("");
}

function drawBarChart(id, bars) {
  const canvas = $(`#${id}`);
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const max = Math.max(1, ...bars.map((bar) => bar[1]));
  bars.forEach(([label, value, color], index) => {
    const x = 90 + index * 190;
    const barHeight = (value / max) * 190;
    ctx.fillStyle = color;
    ctx.fillRect(x, 250 - barHeight, 92, barHeight);
    ctx.fillStyle = "#172536";
    ctx.font = "bold 18px Tahoma";
    ctx.fillText(label, x - 22, 285);
    ctx.fillText(fmt(value), x + 14, 238 - barHeight);
  });
}

function drawLineChart(id, u, v, t) {
  const canvas = $(`#${id}`);
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const pad = 64;
  ctx.strokeStyle = "#d8e1eb";
  for (let i = 0; i <= 5; i += 1) {
    const x = pad + i * ((canvas.width - pad * 1.5) / 5);
    const y = pad / 2 + i * ((canvas.height - pad * 1.4) / 5);
    ctx.beginPath();
    ctx.moveTo(x, 28);
    ctx.lineTo(x, canvas.height - pad);
    ctx.moveTo(pad, y);
    ctx.lineTo(canvas.width - 34, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "#172536";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, 28);
  ctx.lineTo(pad, canvas.height - pad);
  ctx.lineTo(canvas.width - 34, canvas.height - pad);
  ctx.stroke();
  const minV = Math.min(u, v, 0) - 4;
  const maxV = Math.max(u, v, 1) + 4;
  const toX = (time) => pad + (time / t) * (canvas.width - pad * 1.5);
  const toY = (vel) => 28 + ((maxV - vel) / (maxV - minV)) * (canvas.height - pad - 28);
  ctx.strokeStyle = "#7c3aed";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(toX(0), toY(u));
  ctx.lineTo(toX(t), toY(v));
  ctx.stroke();
  ctx.fillStyle = "#172536";
  ctx.font = "bold 18px Tahoma";
  ctx.fillText("v-t graph: slope = acceleration", 72, 26);
  ctx.fillText("t (s)", canvas.width - 92, canvas.height - 22);
  ctx.fillText("v (m/s)", 12, 24);
}

function renderProgressStrip() {
  return `<div class="progress-strip">${missions.map((mission, index) => `<div class="progress-node ${state.missions[mission.id]?.completed ? "done" : ""}">M${index + 1} ${state.missions[mission.id]?.completed ? "เสร็จ" : "รอ"}</div>`).join("")}</div>`;
}

function renderDashboard(root) {
  const missionCompleted = Object.values(state.missions).filter((mission) => mission.completed).length;
  const pre = state.pretest?.score ?? 0;
  const post = state.posttest?.score ?? 0;
  const gain = state.pretest && state.posttest ? ((post - pre) / Math.max(1, assessmentQuestions.length - pre)) : null;
  root.innerHTML = `
    <section>
      <div class="section-head">
        <div>
          <span class="eyebrow">Learning Report</span>
          <h1>รายงานผลการเรียนรู้</h1>
          <p>สรุปหลักฐานจาก Pretest, ภารกิจ, Posttest และ Reflection</p>
        </div>
        <div class="row-actions">
          <button class="primary-button" id="exit-ticket-open" type="button">ทำ Exit Ticket</button>
          <button class="ghost-button" id="export-json" type="button">Export JSON</button>
        </div>
      </div>
      <div class="report-stat">
        <div class="stat"><span>Pretest</span><strong>${state.pretest ? `${pre}/6` : "-"}</strong></div>
        <div class="stat"><span>Posttest</span><strong>${state.posttest ? `${post}/6` : "-"}</strong></div>
        <div class="stat"><span>Mission</span><strong>${missionCompleted}/5</strong></div>
        <div class="stat"><span>Normalized Gain</span><strong>${gain === null ? "-" : fmt(gain, 2)}</strong></div>
      </div>
      <div class="dashboard-grid" style="margin-top:16px;">
        <div class="panel"><div class="panel-body">
          <h2>Misconception Tracking</h2>
          ${renderHeatmap()}
        </div></div>
        <div class="panel"><div class="panel-body">
          <h2>Reflection Evidence</h2>
          ${state.reflections.length ? state.reflections.map((item) => `<div class="feedback"><strong>${item.mission}</strong><p>${escapeHtml(item.text)}</p></div>`).join("") : "<p class='hint'>ยังไม่มี Reflection</p>"}
        </div></div>
      </div>
      <div id="exit-ticket-area" class="panel hidden" style="margin-top:16px;"><div class="panel-body">
        <h2>Exit Ticket</h2>
        <div class="form-grid">
          <label class="field">แนวคิดที่เข้าใจมากที่สุด<textarea id="exit-understand">${escapeHtml(state.exitTicket?.understand || "")}</textarea></label>
          <label class="field">เรื่องที่ยังสับสน<textarea id="exit-confuse">${escapeHtml(state.exitTicket?.confuse || "")}</textarea></label>
        </div>
        <label class="field">ตัวอย่างสถานการณ์ที่ต้องใช้ทิศทาง<textarea id="exit-vector">${escapeHtml(state.exitTicket?.vector || "")}</textarea></label>
        <button class="primary-button" id="save-exit" type="button">บันทึก Exit Ticket</button>
      </div></div>
    </section>
  `;
  $("#exit-ticket-open").addEventListener("click", () => $("#exit-ticket-area").classList.toggle("hidden"));
  $("#save-exit").addEventListener("click", () => {
    state.exitTicket = {
      understand: $("#exit-understand").value.trim(),
      confuse: $("#exit-confuse").value.trim(),
      vector: $("#exit-vector").value.trim(),
      completedAt: new Date().toISOString()
    };
    track("exit_ticket_saved");
    renderDashboard(root);
  });
  $("#export-json").addEventListener("click", () => download("motionverse-learning-report.json", JSON.stringify(state, null, 2), "application/json"));
}

function renderTeacher(root) {
  root.innerHTML = `
    <section>
      <div class="section-head">
        <div>
          <span class="eyebrow">Teacher View | PA Evidence</span>
          <h1>แดชบอร์ดครูและหลักฐาน คศ.2</h1>
          <p>ใช้ตรวจความก้าวหน้า มโนทัศน์ที่ยังคลาดเคลื่อน และจัดทำหลักฐานประกอบการเลื่อนวิทยฐานะ</p>
        </div>
        <div class="row-actions">
          <button class="ghost-button" id="export-csv" type="button">Export CSV</button>
          <button class="danger-button" id="reset-data" type="button">ล้างข้อมูลในเครื่อง</button>
        </div>
      </div>
      <div class="dashboard-grid">
        <div class="panel"><div class="panel-body">
          <h2>Student Summary</h2>
          <p><strong>ชื่อ:</strong> ${escapeHtml(state.profile.name || "-")}</p>
          <p><strong>ชั้น/ห้อง:</strong> ${escapeHtml(state.profile.classroom || "-")} <strong>กลุ่ม:</strong> ${escapeHtml(state.profile.group || "-")}</p>
          ${renderHeatmap()}
        </div></div>
        <div class="panel"><div class="panel-body">
          <h2>PA Artifact Checklist</h2>
          <ul class="evidence-list">
            ${[
              "แผนการจัดการเรียนรู้ที่ใช้ Simulation-Based Learning + Active Learning",
              "แบบทดสอบก่อนเรียน-หลังเรียนพร้อมเฉลยและ Misconception Tag",
              "บันทึกผลภารกิจและ Reflection ของผู้เรียน",
              "รายงาน Pre/Post และ Normalized Gain",
              "ภาพหน้าจอหรือคลิปช่วง Predict-Simulation-Interpret-Reflect",
              "แบบสังเกตพฤติกรรมการมีส่วนร่วมและการอธิบายเหตุผลเชิงฟิสิกส์",
              "บันทึกสะท้อนผลการสอนและแผนปรับปรุงนวัตกรรม"
            ].map((item) => `<li><input type="checkbox"> <span>${item}</span></li>`).join("")}
          </ul>
        </div></div>
      </div>
      <div class="panel" style="margin-top:16px;"><div class="panel-body">
        <h2>Teacher Reflection Log</h2>
        <label class="field">บันทึกหลังสอน / ข้อค้นพบ / แนวทางปรับปรุง
          <textarea id="teacher-notes">${escapeHtml(state.teacherNotes || "")}</textarea>
        </label>
        <button class="primary-button" id="save-teacher-notes" type="button">บันทึก</button>
      </div></div>
    </section>
  `;
  $("#save-teacher-notes").addEventListener("click", () => {
    state.teacherNotes = $("#teacher-notes").value;
    track("teacher_notes_saved");
    alert("บันทึกแล้ว");
  });
  $("#export-csv").addEventListener("click", exportCsv);
  $("#reset-data").addEventListener("click", () => {
    if (confirm("ต้องการล้างข้อมูลทั้งหมดในเครื่องนี้หรือไม่")) {
      localStorage.removeItem(STORAGE_KEY);
      state = defaultState();
      render();
    }
  });
}

function renderHeatmap() {
  const counts = {};
  [state.pretest?.missed, state.posttest?.missed].forEach((missed) => {
    Object.entries(missed || {}).forEach(([tag, value]) => {
      counts[tag] = (counts[tag] || 0) + value;
    });
  });
  missions.forEach((mission) => {
    const result = state.missions[mission.id];
    if (result && result.score < result.total) counts[mission.misconception] = (counts[mission.misconception] || 0) + 1;
  });
  const max = Math.max(1, ...Object.values(counts));
  return `
    <div class="heatmap">
      ${Object.entries(misconceptions).map(([tag, label]) => {
        const value = counts[tag] || 0;
        return `<div class="heat-row"><strong>${label}</strong><div class="bar"><span style="width:${(value / max) * 100}%"></span></div><span>${value}</span></div>`;
      }).join("")}
    </div>
  `;
}

function bindScreenButtons(root = document) {
  $all("[data-screen]", root).forEach((button) => button.addEventListener("click", () => setScreen(button.dataset.screen)));
}

function exportCsv() {
  const rows = [
    ["name", state.profile.name],
    ["classroom", state.profile.classroom],
    ["group", state.profile.group],
    ["pretest", state.pretest?.score ?? ""],
    ["posttest", state.posttest?.score ?? ""],
    ...missions.map((mission) => [mission.id, state.missions[mission.id]?.percent ?? ""])
  ];
  download("motionverse-teacher-summary.csv", rows.map((row) => row.join(",")).join("\n"), "text/csv");
}

function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

$all(".topbar [data-screen]").forEach((button) => {
  button.addEventListener("click", () => setScreen(button.dataset.screen));
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./service-worker.js").catch(() => {});
  });
}

render();
