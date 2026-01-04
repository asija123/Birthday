/* COUNTDOWN */
let count = 5;
const cd = document.getElementById("countdown");

const timer = setInterval(() => {
  cd.innerText = count;
  count--;
  if (count < 0) {
    clearInterval(timer);
    nextScreen(0, 1);
  }
}, 1000);

/* SCREEN CHANGE */
function nextScreen(from, to) {
  document.getElementById(`screen${from}`).classList.remove("active");
  document.getElementById(`screen${to}`).classList.add("active");

  if (to === 3) createBalloons();
}

/* CAKE FLOW */
let cakeStep = 0;
function handleCake() {
  const btn = document.getElementById("cakeBtn");
  const flame = document.getElementById("flame");

  if (cakeStep === 0) {
    btn.innerText = "🔥 Light the Candle";
    cakeStep++;
  } else if (cakeStep === 1) {
    flame.style.display = "block";
    btn.innerText = "🎈 Pop the Balloons →";
    cakeStep++;
  } else {
    nextScreen(2, 3);
  }
}

/* BALLOONS */
let popped = 0;
const messages = ["You", "Are", "A", "Cutiee 💖"];

function createBalloons() {
  const container = document.getElementById("balloons");
  const popText = document.getElementById("popText");

  container.innerHTML = "";
  popText.innerText = "";
  popText.classList.remove("show");
  popped = 0;

  const colors = ["red", "yellow", "green", "blue"];

  for (let i = 0; i < 4; i++) {
    const wrap = document.createElement("div");
    wrap.className = "balloon-wrap";

    const balloon = document.createElement("div");
    balloon.className = `balloon ${colors[i]}`;

    const string = document.createElement("div");
    string.className = "string";

    balloon.onclick = () => {
      wrap.style.display = "none";

      // SHOW TEXT SEQUENCE
      popText.innerText = messages[popped];
      popText.classList.add("show");

      popped++;

      if (popped === 4) {
        setTimeout(() => nextScreen(3, 4), 1200);
      }
    };

    wrap.appendChild(balloon);
    wrap.appendChild(string);
    container.appendChild(wrap);
  }
}
let slideIndex = 0;

function startSlider() {
  const slides = document.querySelector(".slides");
  const totalSlides = slides.children.length;

  setInterval(() => {
    slideIndex = (slideIndex + 1) % totalSlides;
    slides.style.transform = `translateX(-${slideIndex * 300}px)`;
  }, 1500); // 3.5 seconds
}

/* Start slider when screen4 appears */
const observer = new MutationObserver(() => {
  const screen4 = document.getElementById("screen4");
  if (screen4.classList.contains("active")) {
    startSlider();
    observer.disconnect();
  }
});

observer.observe(document.body, { attributes: true, subtree: true });
function playMusic() {
  const music = document.getElementById("bgMusic");
  music.volume = 0.5;

  music.play().catch(() => {
    // mobile will block here
    console.log("Autoplay blocked, will play on user interaction");
  });
}
