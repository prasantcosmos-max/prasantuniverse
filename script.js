const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll-triggered reveal: content is visible by default, then gently animates in.
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!prefersReducedMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-motion");
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  document.querySelectorAll(".reveal").forEach(section => revealObserver.observe(section));
}

const discordButton = document.getElementById("discord-copy");
if (discordButton) {
  discordButton.addEventListener("click", async () => {
    const handle = discordButton.dataset.discord;
    const feedback = document.getElementById("discord-feedback");
    try {
      await navigator.clipboard.writeText(handle);
      feedback.textContent = "Discord username copied: " + handle;
    } catch (error) {
      feedback.textContent = "Discord username: " + handle + " (copy it manually)";
    }
  });
}

// Animate headings word by word as they enter the viewport.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reduceMotion) {
  const wordTargets = document.querySelectorAll("[data-word-reveal]");
  wordTargets.forEach(target => {
    let wordIndex = 0;
    const wrapWords = node => {
      [...node.childNodes].forEach(child => {
        if (child.nodeType === Node.TEXT_NODE && child.nodeValue.trim()) {
          const parts = child.nodeValue.split(/(\s+)/);
          const fragment = document.createDocumentFragment();
          parts.forEach(part => {
            if (!part.trim()) fragment.appendChild(document.createTextNode(part));
            else {
              const word = document.createElement("span");
              word.className = "reveal-word";
              word.style.setProperty("--word-index", Math.min(wordIndex++, 12));
              word.textContent = part;
              fragment.appendChild(word);
            }
          });
          child.replaceWith(fragment);
        } else if (child.nodeType === Node.ELEMENT_NODE && !["BR"].includes(child.tagName)) {
          wrapWords(child);
        }
      });
    };
    wrapWords(target);
  });
  if ("IntersectionObserver" in window) {
    const wordObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("words-visible");
          observer.unobserve(entry.target);
        }
      });
    }, {threshold: 0.2, rootMargin: "0px 0px -30px 0px"});
    wordTargets.forEach(target => wordObserver.observe(target));
  } else {
    wordTargets.forEach(target => target.classList.add("words-visible"));
  }

  // Lightweight scroll parallax: animate transform only, avoiding background repaints.
  const backdrop = document.querySelector(".cosmic-backdrop");
  let parallaxTicking = false;
  window.addEventListener("scroll", () => {
    if (!backdrop || parallaxTicking) return;
    parallaxTicking = true;
    requestAnimationFrame(() => {
      const offset = Math.min(window.scrollY * 0.035, 90);
      backdrop.style.setProperty("--scroll-shift", `${offset}px`);
      backdrop.style.transform = `translate3d(0, ${offset}px, 0) scale(1.08)`;
      parallaxTicking = false;
    });
  }, {passive:true});
} else {
  document.querySelectorAll("[data-word-reveal]").forEach(target => target.classList.add("words-visible"));
}

// The decorative planet belongs only to the opening hero and fades away as it leaves view.
const heroPlanet = document.querySelector(".hero-planet");
const heroSection = document.querySelector(".hero-cosmic");
if (heroPlanet && heroSection && "IntersectionObserver" in window) {
  const planetObserver = new IntersectionObserver(([entry]) => {
    heroPlanet.classList.toggle("is-departing", !entry.isIntersecting);
  }, {threshold:0.12});
  planetObserver.observe(heroSection);
}

// Cinematic hero background slideshow with slow crossfades.
(() => {
  const hero=document.querySelector(".hero-cinematic");
  if(!hero)return;
  const slides=[...hero.querySelectorAll(".hero-visual")];
  const dots=[...hero.querySelectorAll(".hero-scene-dots i")];
  const label=document.getElementById("hero-scene-label");
  const names=["01 / EARTH","02 / EARTH FROM ORBIT","03 / NEBULA","04 / DEEP SPACE"];
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches || slides.length<2)return;
  let active=0, timer=null;
  const show=(next)=>{
    slides[active].classList.remove("is-active");
    if(dots[active])dots[active].classList.remove("active");
    active=next%slides.length;
    slides[active].classList.add("is-active");
    if(dots[active])dots[active].classList.add("active");
    if(label)label.textContent=names[active]||"DEEP SPACE";
  };
  const start=()=>{if(!timer)timer=window.setInterval(()=>show(active+1),8500)};
  const stop=()=>{if(timer){clearInterval(timer);timer=null}};
  document.addEventListener("visibilitychange",()=>document.hidden?stop():start());
  start();
})();
