const card = document.getElementById("card");
const audio = document.getElementById("bgm");

let step = 0;

const pages = [
  {
    side: "right",
    html: `
      <p>
        Aku bukan orang yang paling jago ngomong,<br>
        Apalagi orang yang paling puitis...<br>
        Tapi ada satu hal yang pengen jujur aku sampaikan.
      </p>
      <button class="btn next" onclick="next()">Lanjut dikit ya..</button>
    `
  },
  {
    side: "left",
    html: `
      <p>
        Aku selalu kagum sama kamu dari awal kita bertemu.<br>
        Aku juga ngerasa kita punya banyak kesamaan.</br>
        Dan aku pengen tau kalo...
      </p>
      <button class="btn next" onclick="next()">apa tuh?.. </button>
    `
  },
  {
    side: "right",
    html: `
      <p>
        Aku makin nyaman dan bahagia tiap kali kita ngobrol<br>
        atau ngabisin waktu bareng.<br>
        Jadi aku putusin buat jujur tentang perasaan aku ke kamu.
      </p>
      <button class="btn next" onclick="next()">Tunggu bentar… 😳</button>
    `
  },
  {
    side: "left",
    html: `
      <p>
        Mau ga kamu jalanin hubungan bareng aku?
      </p>
      <button class="btn next" onclick="next()">Jawaban jujur ya… 💭</button>
    `
  },
  {
    side: "right",
    html: `
      <h1>😃</h1>
      <button class="btn yes" onclick="accept()">Iya 🤍</button>
      <button class="btn no" id="noBtn" onmouseover="run()">Kita temenan dulu</button>
    `
  }
];

function start() {
  audio.volume = 0.4;
  audio.play(); // ✅ pasti ke-play (user click)
  next();
}

function next() {
  card.className = "card slide-in-" + pages[step].side;
  card.innerHTML = pages[step].html;
  step++;
}

function accept() {
    function burstEffect() {
  const items = ["💗", "💕", "💖", "🌸", "✨"];

  for (let i = 0; i < 60; i++) {
    const el = document.createElement("div");
    el.className = "burst";
    el.textContent = items[Math.floor(Math.random() * items.length)];

    const x = (Math.random() - 0.5) * 600 + "px";
    const y = (Math.random() - 0.5) * 600 + "px";

    el.style.left = "50%";
    el.style.top = "50%";
    el.style.setProperty("--x", x);
    el.style.setProperty("--y", y);
    el.style.fontSize = 20 + Math.random() * 20 + "px";

    document.body.appendChild(el);

    setTimeout(() => el.remove(), 1300);
  }
}
    burstEffect();
  card.innerHTML = `
    <h1>🤍</h1>
    <p>
      Makasihh yaaa…<br>
      semoga ini jadi awal yang baik 😆
    </p>
  `;
}

function run() {
  const btn = document.getElementById("noBtn");
  const x = Math.random() * 200 - 100;
  const y = Math.random() * 200 - 100;
  btn.style.transform = `translate(${x}px, ${y}px)`;
}

/* HEART */
const hearts = ["💗","💕","💖","💞","❤️","✨","🌸"];
setInterval(() => {
  const h = document.createElement("div");
  h.className = "heart";
  h.innerText = hearts[Math.floor(Math.random() * hearts.length)];
  h.style.left = Math.random() * 100 + "vw";
  h.style.animationDuration = 4 + Math.random() * 4 + "s";
  document.body.appendChild(h);
  setTimeout(() => h.remove(), 7000);
}, 400);

/* BUBBLE */
setInterval(() => {
  const b = document.createElement("div");
  b.className = "bubble";
  b.style.left = Math.random() * 100 + "vw";
  const size = 60 + Math.random() * 120;
  b.style.width = b.style.height = size + "px";
  document.body.appendChild(b);
  setTimeout(() => b.remove(), 25000);
}, 3000);
