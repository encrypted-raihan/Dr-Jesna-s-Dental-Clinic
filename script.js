document.addEventListener("DOMContentLoaded", () => {

  // ---------------- NAV ----------------
  const nav = document.getElementById("nav");
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");

  burger.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    burger.setAttribute("aria-expanded", String(open));
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      burger.setAttribute("aria-expanded", "false");
    });
  });

  // ---------------- CAROUSEL ----------------
  const track = document.getElementById("carouselTrack");

  if (track) {
    const items = [
      "Dental Implants","Teeth Whitening","Orthodontics","Root Canal",
      "Cosmetic Dentistry","Paediatric Care","Smile Designing",
      "Crowns & Bridges","Veneers","Gum Treatment"
    ];

    const loopItems = [...items, ...items, ...items];

    loopItems.forEach(text => {
      const el = document.createElement("div");
      el.className = "carousel-item";
      el.innerHTML = `<span class="dot"></span><span>${text}</span>`;
      track.appendChild(el);
    });

    let scrollX = 0;
    let speed = 0.5;

    function animate() {
      const singleWidth = track.scrollWidth / 3;
      if (singleWidth === 0) return requestAnimationFrame(animate);

      scrollX += speed;
      if (scrollX >= singleWidth * 2) scrollX = singleWidth;

      track.style.transform = `translateX(-${scrollX}px)`;
      requestAnimationFrame(animate);
    }

    animate();

    // hover (desktop)
    track.addEventListener("mouseenter", () => speed = 0);
    track.addEventListener("mouseleave", () => speed = 0.5);

    // touch (mobile)
    track.addEventListener("touchstart", () => speed = 0);
    track.addEventListener("touchend", () => speed = 0.5);
  }

  // ---------------- REVEAL ----------------
  const revealEls = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach(el => observer.observe(el));

  // ---------------- HOVER TILT ----------------
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (canHover) {
    document.querySelectorAll(".service, .card, .testi").forEach(card => {
      card.addEventListener("mousemove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          `translateY(-3px) perspective(900px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

});