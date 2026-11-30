// צעירים בוערים — על הליכוד! (אתר סאטירי)
(function () {
  "use strict";

  // --- כותרות רצות (טיקר) ---
  const headlines = [
    "בלעדי: הצעירים בערו כל כך חזק שהתלקחו ישר לכיוון כחול־לבן",
    "סקר פנימי: 100% מהחברים בעד, 100% לא זוכרים למה",
    "מקור בכיר בתנועה: \"התכנסנו לדיון, יצאנו בעצרת\"",
    "דחוף: נגמרו הכובעים. שוב.",
    "הוועדה המרכזית החליטה פה אחד שאין צורך בוועדה מרכזית",
  ];

  const track = document.getElementById("tickerTrack");
  if (track) {
    // משכפלים פעמיים כדי שהגלילה תהיה רציפה
    const content = headlines.concat(headlines);
    content.forEach(function (text) {
      const span = document.createElement("span");
      span.textContent = text;
      track.appendChild(span);
    });
  }

  // --- ספירת מספרים כשנכנסים לתצוגה ---
  const nums = document.querySelectorAll(".stat-num");

  function animateCount(el) {
    const target = parseInt(el.dataset.target, 10) || 0;
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(target * eased).toLocaleString("he-IL");
      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    }
    requestAnimationFrame(tick);
  }

  if ("IntersectionObserver" in window && nums.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.6 }
    );
    nums.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    nums.forEach(animateCount);
  }

  // --- כפתור ההצטרפות ---
  const joinBtn = document.getElementById("joinBtn");
  const reactions = [
    "🔥 נרשמת! (לא באמת, זה אתר סאטירי) — אבל האש אמיתית.",
    "קיבלנו! הכובע שלך בדואר. הדואר גם סאטירי.",
    "מזל טוב, אתה עכשיו צעיר בוער רשמית* (*לא רשמית).",
    "התלהבות אושרה ✅ נותרו 0 כובעים במלאי.",
  ];
  let clicks = 0;

  if (joinBtn) {
    joinBtn.addEventListener("click", function () {
      clicks += 1;
      const msg = reactions[(clicks - 1) % reactions.length];
      joinBtn.textContent = msg;
      spawnFlames();
      setTimeout(function () {
        joinBtn.textContent = "עוד פעם! 🔥";
      }, 2200);
    });
  }

  // --- גשם של אש קטן לכיף ---
  function spawnFlames() {
    for (let i = 0; i < 14; i++) {
      const f = document.createElement("div");
      f.textContent = "🔥";
      f.style.position = "fixed";
      f.style.left = Math.random() * 100 + "vw";
      f.style.top = "-40px";
      f.style.fontSize = 18 + Math.random() * 26 + "px";
      f.style.pointerEvents = "none";
      f.style.zIndex = "9999";
      f.style.transition = "transform 1.6s ease-in, opacity 1.6s ease-in";
      document.body.appendChild(f);
      requestAnimationFrame(function () {
        f.style.transform =
          "translateY(" + (window.innerHeight + 80) + "px) rotate(" +
          (Math.random() * 360) + "deg)";
        f.style.opacity = "0";
      });
      setTimeout(function () {
        f.remove();
      }, 1700);
    }
  }

  // --- שנה בפוטר ---
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
