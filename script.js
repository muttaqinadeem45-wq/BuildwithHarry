// ===============================
// 🚀 SMOOTH REVEAL (ADVANCED)
// ===============================
const revealElements = document.querySelectorAll(
  ".section, .services, .service-box, .card, .counter-section, .portfolio-column"
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("active");
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach(el => {
  el.classList.add("reveal");
  revealObserver.observe(el);
});


// ===============================
// 🔥 MAGNETIC BUTTON EFFECT (BIG UPGRADE)
// ===============================
document.querySelectorAll(".btn, .read-btn, .call-box a").forEach(btn => {
  btn.addEventListener("mousemove", (e) => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    btn.style.transform = `translate(${(x - rect.width/2)/5}px, ${(y - rect.height/2)/5}px)`;
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "translate(0,0)";
  });
});


// ===============================
// ⚡ COUNTER (SMOOTH + FAST)
// ===============================
const counters = document.querySelectorAll(".counter-box h2");

counters.forEach(counter => {
  counter.innerText = "0";

  const update = () => {
    const target = +counter.dataset.target;
    const current = +counter.innerText;
    const step = target / 60;

    if (current < target) {
      counter.innerText = Math.ceil(current + step);
      requestAnimationFrame(update);
    } else {
      counter.innerText = target;
    }
  };

  update();
});


// ===============================
// 🌊 PARALLAX HERO EFFECT
// ===============================
window.addEventListener("scroll", () => {
  const hero = document.querySelector(".hero");
  if (hero) {
    let offset = window.pageYOffset;
    hero.style.backgroundPositionY = offset * 0.5 + "px";
  }
});


// ===============================
// ✨ NAVBAR GLASS EFFECT ON SCROLL
// ===============================
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");

  if (window.scrollY > 50) {
    header.style.backdropFilter = "blur(10px)";
    header.style.background = "rgba(255,255,255,0.8)";
    header.style.transition = "0.3s";
  } else {
    header.style.backdropFilter = "none";
    header.style.background = "white";
  }
});


// ===============================
// 💥 CLICK RIPPLE EFFECT
// ===============================
document.addEventListener("click", function (e) {
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.style.left = e.clientX + "px";
  ripple.style.top = e.clientY + "px";
  document.body.appendChild(ripple);

  setTimeout(() => {
    ripple.remove();
  }, 600);
});
