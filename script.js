// ===== แก้ข้อมูลของคุณตรงนี้ =====
const CONFIG = {
  password: "160926",          // รหัส 6 หลัก
  names: "paint w/ north",
  startDate: "2026-09-16",   // ปี ค.ศ.-เดือน-วัน
  // ชื่อไฟล์รูปเดือนแรก เพิ่มหรือลดได้
  photos: Array.from({ length: 30 }, (_, i) => `m${i + 1}.jpg`),      // m1.jpg ถึง m30.jpg
  quote: "1M บ้าบอไม่อยากจะเชื่่่อเลยว่าเค้า\nจะได้เธอมาเป็นแฟนกันจริงๆคิดว่าฝันอยู่ ถึงช่วงนั้นเป็นช่วงที่ดีมากๆเลยนะสำหรับเค้า",
  photos2: Array.from({ length: 30 }, (_, i) => `m2_${i + 1}.jpg`),  // m2_1.jpg ถึง m2_30.jpg
  quote2: "2M อย่างไวอ่ะ ช่วงนี้\nเราอาจจะทะเลาะกันบางไม่รู้เรียกว่าทะเลาะมั้ย เเต่ก็มีบ้า่งนะที่เค้านอยๆ\nเเต่ก็ยังดีมากๆเลยที่ยังอยู่ด้วยกันได้ทำอะไรหลายๆอย่างได้ปรับ",
  photos3: Array.from({ length: 40 }, (_, i) => `m3_${i + 1}.jpg`),  // m3_1.jpg ถึง m3_40.jpg
  quote3: "3M เเล้วไวจริงไม่ได้้เตรียมอะไรเลยTT\nที่ผ่านๆมาเค้าอยากขอโทษเธอหลายๆอย่างเลยนะที่เค้าน้อยใจงี่เง่าบ้างที่ที่ไม่มีเหตุผล\nเค้าขอโทษนะคะเเต่ที่ผ่านมาเค้าอยากให้เธอรู็ว่าเค้ารักเธอมากๆเข้าพยายามเข้าใจพยายามปรับทุกอย่างเพื่อเธอนะคะ\nช่วงนี้หลายๆไม่ค่อยเป็นใจเลยเนอะเค้าไม่รู้เลยว่าเราจะอยู่ด้วยกันอีกนานเเค่ไหนเเต่เค้าอยากให้เธอรู้ว่า\nเค้ารักเธอมากๆนะคะรักที่สุดเเละรักมากขึ้นทุกวันเลยนะ",
  thanks: "ขอบคุณสำหรับทุกวันที่ผ่านมานะคะ\nขอให้เราอยู่ด้วยกันนานๆ"
};
// =================================

const $ = (id) => document.getElementById(id);
let input = "";
let busy = false;

// เปลี่ยนหน้าแบบนุ่มๆ: หน้าเดิมจางออกก่อน แล้วหน้าใหม่ค่อยเลื่อนเข้ามา
// ท่าเข้า (how): "zoom" ขยายเข้า, "up" ลอยขึ้น, "next" เลื่อนจากขวา, "prev" เลื่อนจากซ้าย
const SCREENS = ["cover", "lock", "home", "month2", "month3"];
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
let moving = false;

function show(id, how = "up") {
  const target = $(id);
  const current = SCREENS.map($).find((el) => !el.hidden);
  if (moving || current === target) return;

  const swap = () => {
    SCREENS.forEach((s) => ($(s).hidden = s !== id));
    window.scrollTo(0, 0);
    if (id === "month3") celebrate();
    if (calm.matches) return;
    target.dataset.in = how;
    target.addEventListener("animationend", () => delete target.dataset.in, { once: true });
  };

  if (!current || calm.matches) return swap();
  moving = true;
  current.classList.add("leaving");
  setTimeout(() => {
    current.classList.remove("leaving");
    swap();
    moving = false;
  }, 350);
}

function drawDots() {
  [...$("dots").children].forEach((dot, i) => dot.classList.toggle("on", i < input.length));
}

function reset() {
  input = "";
  busy = false;
  $("dots").classList.remove("wrong");
  $("message").textContent = "รหัส 6 หลัก";
  drawDots();
}

function press(key) {
  if (busy) return;
  if (key === "del") input = input.slice(0, -1);
  else if (input.length < 6) input += key;
  drawDots();
  if (input.length < 6) return;

  busy = true;
  setTimeout(() => {
    if (input === CONFIG.password) {
      reset();
      show("home");
    } else {
      $("dots").classList.add("wrong");
      $("message").textContent = "รหัสไม่ถูก ลองอีกครั้ง";
      setTimeout(reset, 900);
    }
  }, 250);
}

// สร้างจุดรหัสและแป้นตัวเลข
for (let i = 0; i < 4; i++) $("dots").append(document.createElement("span"));

["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "del"].forEach((key) => {
  const btn = document.createElement("button");
  btn.type = "button";
  if (key === "del") {
    btn.innerHTML = '<svg class="icon"><use href="#i-delete"/></svg>';
    btn.setAttribute("aria-label", "ลบ");
  } else {
    btn.textContent = key;
    if (key === "0") btn.className = "zero";
  }
  btn.addEventListener("click", () => press(key));
  $("keypad").append(btn);
});

// พิมพ์จากคีย์บอร์ดได้ด้วย
document.addEventListener("keydown", (e) => {
  if ($("lock").hidden) return;
  if (/^[0-9]$/.test(e.key)) press(e.key);
  if (e.key === "Backspace") press("del");
});

// ข้อมูลจอหลัก
const [y, m, d] = CONFIG.startDate.split("-").map(Number);
const start = new Date(y, m - 1, d);
const today = new Date();
today.setHours(0, 0, 0, 0);

$("names").textContent = CONFIG.names;
$("days").textContent = Math.round((today - start) / 86400000).toLocaleString("th-TH");
$("since").textContent = "ตั้งแต่ " + start.toLocaleDateString("th-TH", { dateStyle: "long" });
$("quote").textContent = CONFIG.quote;
$("quote2").textContent = CONFIG.quote2;

// กองรูปเต็มความกว้างจอ
const SHIFT_X = [0, 5, -4, 3, -5, 2, 4, -2, 1, -3, 5];   // ขยับซ้ายขวา (%)
const SHIFT_Y = [0, 45, 12, 34, -6, 54, 20];              // ขยับขึ้นลง (px)
const ANGLES = [-14, 10, -6, 13, -17, 8, -9, 15, -3];     // องศาที่เอียง
const piles = [];

function buildPile(pileId, photos, gap, spread) {
  const cards = photos.map((file, i) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "polaroid";
    card.style.setProperty("--i", i); // ลำดับการร่วงลงมา
    card.setAttribute("aria-label", "ดูรูปที่ " + (i + 1));
    card.innerHTML = '<span class="frame"><svg class="icon big"><use href="#i-image"/></svg></span>';

    const img = document.createElement("img");
    img.alt = "";
    img.onerror = () => img.remove();
    img.src = file;
    card.firstChild.append(img);

    // แตะรูปเพื่อดึงขึ้นมาบนสุด แตะอีกครั้งเพื่อวางกลับ
    card.addEventListener("click", () => {
      const open = !card.classList.contains("front");
      document.querySelectorAll(".polaroid.front").forEach((c) => c.classList.remove("front"));
      card.classList.toggle("front", open);
    });
    $(pileId).append(card);
    return card;
  });
  piles.push({ pileId, cards, gap, spread });
}

// จัดตำแหน่งตามความกว้างจอ: จอกว้างจะมีหลายแถวตั้งขึ้น
function layout() {
  const screenWidth = document.documentElement.clientWidth;
  const cols = Math.min(8, Math.max(3, Math.floor(screenWidth / 150)));
  const width = 112 / cols; // ความกว้างรูป (%)
  const size = (screenWidth * width) / 100; // ความกว้างรูป (px)

  piles.forEach(({ pileId, cards, gap, spread }) => {
    let lowest = 0;
    cards.forEach((card, i) => {
      const col = i % cols;
      const left = (col / (cols - 1)) * (100 - width) + SHIFT_X[i % SHIFT_X.length] * spread;
      const top = Math.max(0, Math.floor(i / cols) * size * gap + SHIFT_Y[i % SHIFT_Y.length] * spread);
      lowest = Math.max(lowest, top);
      card.style.width = width + "%";
      card.style.left = Math.min(101 - width, Math.max(-1, left)) + "%";
      card.style.top = top + "px";
      card.style.rotate = ANGLES[i % ANGLES.length] * spread + "deg";
      card.style.transformOrigin = col === 0 ? "left" : col === cols - 1 ? "right" : "center";
    });
    $(pileId).style.height = lowest + size * 1.3 + "px";
  });
}

// ตัวเลข: ระยะห่างแถว (เท่าของขนาดรูป), ความกระจาย
buildPile("pile", CONFIG.photos, 0.85, 1);
buildPile("pile2", CONFIG.photos2, 1, 1.3);
buildPile("pile3", CONFIG.photos3, 0.8, 1.5); // หน้าจบ: รูปเยอะและแน่นที่สุด
layout();
window.addEventListener("resize", layout);

$("nextBtn").addEventListener("click", () => show("month2", "next"));
$("prevBtn").addEventListener("click", () => show("home", "prev"));

$("photoBtn").addEventListener("click", () => show("lock", "zoom"));
$("backBtn").addEventListener("click", () => { reset(); show("cover", "zoom"); });
$("albumBtn").addEventListener("click", () => {
  const open = $("album").hidden;
  $("album").hidden = !open;
  $("albumBtn").setAttribute("aria-expanded", open);
  $("albumText").textContent = open ? "ปิดอัลบั้ม" : "รวมรูปเดือนแรก";
});

// ===== ของตกแต่ง =====
$("coverNames").textContent = CONFIG.names;

// หัวใจและประกายลอยขึ้นเป็นฉากหลัง
for (let i = 0; i < 18; i++) {
  const bit = document.createElement("span");
  bit.className = "drift c" + (i % 3);
  bit.innerHTML = `<svg class="icon fill"><use href="#${i % 4 === 3 ? "i-sparkle" : "i-heart"}"/></svg>`;
  bit.style.left = Math.random() * 96 + "vw";
  bit.style.width = bit.style.height = 12 + Math.random() * 20 + "px";
  bit.style.animationDuration = 10 + Math.random() * 10 + "s";
  bit.style.animationDelay = -Math.random() * 20 + "s";
  $("sky").append(bit);
}

// สายหัวใจ
document.querySelectorAll(".garland").forEach((g) => {
  for (let i = 0; i < 9; i++) {
    g.insertAdjacentHTML("beforeend", `<svg class="icon fill" style="--i:${i}"><use href="#i-heart"/></svg>`);
  }
});

// ธงราวหน้าเดือนที่สอง
// ธงราว: rows คือจำนวนสาย (หน้าจบมี 2 สาย)
function makeBunting(el, rows) {
  const colors = ["#d9577a", "#f0b840", "#8fd0cf"];
  let out = "";
  for (let r = 0; r < rows; r++) {
    const lift = r * 32;
    out += `<path d="M0 ${6 + lift} Q200 ${74 + lift} 400 ${6 + lift}" fill="none" stroke="#2b2230" stroke-width="1.8"/>`;
    for (let k = 0; k < 9; k++) {
      const t = (k + 0.5) / 9;
      const x = 400 * t;
      const y = 6 + lift + 68 * t * (1 - t);
      out += `<path d="M${x - 15} ${y - 1}L${x + 15} ${y - 1}L${x} ${y + 30}z" fill="${colors[(k + r) % 3]}" stroke="#2b2230" stroke-width="1.6" stroke-linejoin="round"/>`;
    }
  }
  el.innerHTML = out;
}
makeBunting($("bunting"), 1);
makeBunting($("bunting3"), 2);

// ===== หน้าจบ: พลุ กระดาษสี และตัวเลขนับขึ้น =====
$("quote3").textContent = CONFIG.quote3;
$("thanks").textContent = CONFIG.thanks;

// ประกายหมุนรอบหัวใจ
for (let k = 0; k < 8; k++) {
  $("orbit").insertAdjacentHTML("beforeend",
    `<svg class="icon fill" style="--a:${k * 45}deg;color:${k % 2 ? "#e9a825" : "#d9577a"}"><use href="#i-sparkle"/></svg>`);
}

function burst(x, y) {
  const colors = ["#d9577a", "#e9a825", "#3d9a99", "#2b2230"];
  for (let i = 0; i < 18; i++) {
    const angle = (i / 18) * Math.PI * 2;
    const dist = 70 + Math.random() * 80;
    const pop = document.createElement("span");
    pop.className = "pop";
    pop.style.cssText = `left:${x}px;top:${y}px;color:${colors[i % 4]};--dx:${Math.cos(angle) * dist}px;--dy:${Math.sin(angle) * dist}px`;
    pop.innerHTML = `<svg class="icon fill"><use href="#${i % 3 ? "i-sparkle" : "i-heart"}"/></svg>`;
    $("fx").append(pop);
    setTimeout(() => pop.remove(), 1300);
  }
}

function confetti(count) {
  const colors = ["#d9577a", "#e9a825", "#3d9a99", "#2b2230"];
  for (let i = 0; i < count; i++) {
    const bit = document.createElement("span");
    bit.className = "bit";
    bit.style.cssText = `left:${Math.random() * 100}vw;background:${colors[i % 4]};--sway:${Math.random() * 120 - 60}px;animation-duration:${3 + Math.random() * 3}s;animation-delay:${Math.random() * 1.5}s`;
    $("fx").append(bit);
    setTimeout(() => bit.remove(), 7500);
  }
}

function celebrate() {
  const total = Math.round((today - start) / 86400000);
  const label = $("days3");
  if (calm.matches) {
    label.textContent = total.toLocaleString("th-TH");
    return;
  }
  const t0 = performance.now();
  (function tick(now) {
    const p = Math.min(1, (now - t0) / 1800);
    label.textContent = Math.round(total * (1 - (1 - p) ** 3)).toLocaleString("th-TH");
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
  for (let b = 0; b < 6; b++) {
    setTimeout(() => burst(innerWidth * (0.15 + Math.random() * 0.7), innerHeight * (0.12 + Math.random() * 0.4)), 500 + b * 450);
  }
  confetti(70);
}

$("nextBtn2").addEventListener("click", () => show("month3", "next"));
$("prev3Btn").addEventListener("click", () => show("month2", "prev"));
$("boomBtn").addEventListener("click", celebrate);
$("restartBtn").addEventListener("click", () => { reset(); show("cover", "zoom"); });