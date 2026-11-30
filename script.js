// צעירי הפירוד (אתר סאטירי)
(function () {
  "use strict";

  // --- כותרות רצות (טיקר) ---
  const headlines = [
    "בלעדי: הצעירים פילגו את כולם כל כך חזק שבסוף כל אחד נשאר מפלגה בפני עצמו",
    "סקר פנימי: 100% מהחברים בעד הפילוג, 100% לא מסכימים על מה",
    "מקור בכיר בתנועה: \"נכנסנו תנועה אחת, יצאנו שלוש\"",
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
    "✂️ נרשמת! (לא באמת, זה אתר סאטירי) — אבל הפילוג אמיתי.",
    "קיבלנו! הכובע שלך בדואר. הדואר גם סאטירי.",
    "מזל טוב, אתה עכשיו צעיר מפלג רשמית* (*לא רשמית).",
    "פילוג אושר ✅ נותרו 0 כובעים במלאי.",
  ];
  let clicks = 0;

  if (joinBtn) {
    joinBtn.addEventListener("click", function () {
      clicks += 1;
      const msg = reactions[(clicks - 1) % reactions.length];
      joinBtn.textContent = msg;
      spawnScissors();
      setTimeout(function () {
        joinBtn.textContent = "עוד פעם! ✂️";
      }, 2200);
    });
  }

  // --- גשם קטן של ✂️ לכיף ---
  function spawnScissors() {
    for (let i = 0; i < 14; i++) {
      const f = document.createElement("div");
      f.textContent = "✂️";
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
