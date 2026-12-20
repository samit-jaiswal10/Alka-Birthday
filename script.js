
document.addEventListener("DOMContentLoaded", () => {

  // ==================================
  // 1. RIGHT SIDE PAGE INDICATOR
  // ==================================

  const sections = document.querySelectorAll(".world");
  const dots = document.querySelectorAll(".scroll-dot");

  const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        const currentId = entry.target.id;

        dots.forEach((dot) => {

          dot.classList.toggle(
            "active",
            dot.getAttribute("href") === `#${currentId}`
          );

        });

      }

    });

  }, {
    threshold: 0.55
  });

  sections.forEach((section) => {
    observer.observe(section);
  });


  // ==================================
  // 2. SMOOTH PAGE NAVIGATION
  // ==================================

  document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

      const targetId = link.getAttribute("href");
      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

    });

  });


  // ==================================
  // 3. FALLING FLOWER PETALS
  // ==================================

  const petalContainer = document.getElementById("petalContainer");

  function createPetal() {

    if (!petalContainer) return;

    const petal = document.createElement("span");

    const petals = ["✿", "❀", "❁", "✾"];

    petal.className = "petal";
    petal.textContent = petals[
      Math.floor(Math.random() * petals.length)
    ];

    petal.style.left = Math.random() * 100 + "%";
    petal.style.fontSize = (12 + Math.random() * 15) + "px";
    petal.style.animationDuration = (5 + Math.random() * 6) + "s";
    petal.style.setProperty(
      "--drift",
      (Math.random() * 180 - 90) + "px"
    );

    petalContainer.appendChild(petal);

    setTimeout(() => {
      petal.remove();
    }, 12000);

  }

  setInterval(createPetal, 350);


  // ==================================
  // 4. FIREWORKS SYSTEM
  // ==================================

  const canvas = document.getElementById("fireworks-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;

  let particles = [];
  let fireworksRunning = false;
  let animationId = null;
  let launchTimer = null;

  function resizeCanvas() {

    if (!canvas) return;

    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  }

  resizeCanvas();

  window.addEventListener("resize", resizeCanvas);


  function createFirework(x, y) {

    const colors = [
      "#ffcf70",
      "#ff6b9d",
      "#a78bfa",
      "#70e1ff",
      "#ffffff",
      "#ff9e6d"
    ];

    const color = colors[
      Math.floor(Math.random() * colors.length)
    ];

    const count = 90;

    for (let i = 0; i < count; i++) {

      const angle = (Math.PI * 2 * i) / count;
      const speed = Math.random() * 4.5 + 1.5;

      particles.push({

        x: x,
        y: y,

        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,

        life: 100,
        maxLife: 100,

        size: Math.random() * 2.3 + 1,

        color: color

      });

    }

  }


  function animateFireworks() {

    if (!fireworksRunning || !ctx) return;

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle) => {

      particle.x += particle.vx;
      particle.y += particle.vy;

      particle.vy += 0.025;

      particle.vx *= 0.99;
      particle.vy *= 0.99;

      particle.life -= 1.1;

      ctx.globalAlpha = Math.max(
        0,
        particle.life / particle.maxLife
      );

      ctx.fillStyle = particle.color;
      ctx.shadowBlur = 15;
      ctx.shadowColor = particle.color;

      ctx.beginPath();

      ctx.arc(
        particle.x,
        particle.y,
        particle.size,
        0,
        Math.PI * 2
      );

      ctx.fill();

    });

    particles = particles.filter(
      (particle) => particle.life > 0
    );

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    animationId = requestAnimationFrame(animateFireworks);

  }


  function launchFirework() {

    if (!fireworksRunning) return;

    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight * 0.55;

    createFirework(x, y);

    launchTimer = setTimeout(launchFirework, 650);

  }


  function startFireworks() {

    if (!canvas || !ctx || fireworksRunning) return;

    fireworksRunning = true;

    animateFireworks();
    launchFirework();

  }


  function stopFireworks() {

    fireworksRunning = false;

    clearTimeout(launchTimer);
    cancelAnimationFrame(animationId);

    particles = [];

    if (ctx) {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }

  }


  // ==================================
  // 5. GIFT OPENING
  // ==================================

  const openGiftButton = document.getElementById("openGift");
  const giftBox = document.getElementById("giftBox");
  const finalWish = document.getElementById("finalWish");

  let giftOpened = false;

  if (openGiftButton) {

    openGiftButton.addEventListener("click", () => {

      if (giftOpened) return;

      giftOpened = true;

      giftBox.classList.add("open");

      openGiftButton.textContent = "Surprise Unlocked! ✨";
      openGiftButton.disabled = true;

      finalWish.classList.add("show");

      startFireworks();

    });

  }


  // ==================================
  // 6. RUN FIREWORKS ONLY ON SURPRISE
  // ==================================

  const surpriseSection = document.getElementById("surprise");

  if (surpriseSection) {

    const surpriseObserver = new IntersectionObserver((entries) => {

      entries.forEach((entry) => {

        if (!entry.isIntersecting) {
          stopFireworks();
        }

      });

    }, {
      threshold: 0.1
    });

    surpriseObserver.observe(surpriseSection);

  }

});
