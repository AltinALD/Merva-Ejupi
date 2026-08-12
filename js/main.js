(function () {
  'use strict';

  const header = document.getElementById('header');
  const nav = document.getElementById('nav');
  const navToggle = document.getElementById('navToggle');
  const navBackdrop = document.getElementById('navBackdrop');
  const navLinks = document.querySelectorAll('.nav__link');

  /* Scroll shadow on header */
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 20);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile nav */
  function closeNav() {
    nav.classList.remove('is-open');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navBackdrop.hidden = true;
    document.body.style.overflow = '';
  }

  function openNav() {
    nav.classList.add('is-open');
    navToggle.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  navToggle.addEventListener('click', function () {
    if (nav.classList.contains('is-open')) {
      closeNav();
    } else {
      openNav();
    }
  });

  navBackdrop.addEventListener('click', closeNav);

  navLinks.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  /* Active nav link on scroll */
  const sections = document.querySelectorAll('section[id]');

  function setActiveLink() {
    const scrollPos = window.scrollY + 100;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('href') === '#' + id);
        });
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });
  setActiveLink();

  /* Reveal on scroll */
  const reveals = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    reveals.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  /* ===== Chemi mascot ===== */
  const tips = [
    'H₂O nuk është vetëm ujë — është molekula e jetës! 💧',
    'Tabela periodike është harta jote e kimisë. Mësoje hap pas hapi! 🗺️',
    'pH 7 = neutral. Më i ulët = acid, më i lartë = bazë. 🔬',
    'Moli = 6.022 × 10²³ grimca. Numri i Avogadros! ✨',
    'Në Kimi Analitike, çdo titrim ka një ekuacion. Gjeni n₁V₁! 🧮',
    'Kimia nuk është e vështirë — duhet vetëm metoda e duhur. 💡',
    'Redoks: oksidimi humb elektrone, reduktimi i fiton. ⚡',
    'Fillo me konceptet, pastaj ushtrimet. Kjo është formula e suksesit! 🎓',
    'Një ekuacion i balancuar tregon se masa ruhet. ⚖️',
    'Kliko sërish — kam edhe tipa të tjerë! 🧪'
  ];

  const heroLines = [
    'Përshëndetje! Unë jam <strong>Chemi</strong> 🧪',
    'Gati për të eksploruar kiminë? ✨',
    'Mëso. Kupto. Eksploro. — ky është motto im!',
    'Kimi Analitike? Unë jam këtu për ty! 🎓',
    'Çdo formulë bëhet e lehtë hap pas hapi. 💡',
    'Kliko përsëri — kam diçka të re! 🔬'
  ];

  let tipIndex = 0;
  let heroIndex = 0;

  const mascotBtn = document.getElementById('mascotBtn');
  const heroSpeech = document.getElementById('heroSpeech');
  const floatBtn = document.getElementById('floatBtn');
  const floatBubble = document.getElementById('floatBubble');
  const floatTip = document.getElementById('floatTip');
  const floatClose = document.getElementById('floatClose');

  function burstParticles(x, y) {
    const colors = ['#14b8a6', '#818cf8', '#fbbf24', '#f472b6', '#2dd4bf'];
    for (let i = 0; i < 10; i++) {
      const p = document.createElement('span');
      p.className = 'chem-particle';
      const angle = (Math.PI * 2 * i) / 10;
      const dist = 40 + Math.random() * 50;
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
      p.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
      document.body.appendChild(p);
      setTimeout(function () { p.remove(); }, 700);
    }
  }

  function reactMascot(el) {
    el.classList.remove('is-reacting');
    void el.offsetWidth;
    el.classList.add('is-reacting');
    setTimeout(function () {
      el.classList.remove('is-reacting');
    }, 550);
  }

  if (mascotBtn && heroSpeech) {
    /* Intro greeting after short delay */
    setTimeout(function () {
      heroSpeech.hidden = false;
      heroSpeech.querySelector('p').innerHTML = heroLines[0];
    }, 900);

    mascotBtn.addEventListener('click', function (e) {
      mascotBtn.style.transform = '';
      heroIndex = (heroIndex + 1) % heroLines.length;
      heroSpeech.hidden = false;
      heroSpeech.querySelector('p').innerHTML = heroLines[heroIndex];
      reactMascot(mascotBtn);
      burstParticles(e.clientX, e.clientY);

      /* wink occasionally */
      if (heroIndex % 2 === 0) {
        mascotBtn.classList.add('is-winking');
        setTimeout(function () {
          mascotBtn.classList.remove('is-winking');
        }, 400);
      }
    });

    /* Follow mouse slightly with eyes feel via tilt */
    mascotBtn.addEventListener('mousemove', function (e) {
      const rect = mascotBtn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / rect.width;
      const dy = (e.clientY - cy) / rect.height;
      mascotBtn.style.transform =
        'translateY(-6px) rotate(' + (dx * 6) + 'deg) translateX(' + (dx * 8) + 'px)';
    });

    mascotBtn.addEventListener('mouseleave', function () {
      mascotBtn.style.transform = '';
    });
  }

  if (floatBtn && floatBubble && floatTip) {
    floatBtn.addEventListener('click', function (e) {
      tipIndex = (tipIndex + 1) % tips.length;
      floatTip.textContent = tips[tipIndex];
      floatBubble.hidden = false;
      reactMascot(floatBtn);
      burstParticles(e.clientX, e.clientY);
    });

    if (floatClose) {
      floatClose.addEventListener('click', function () {
        floatBubble.hidden = true;
      });
    }

    /* Auto tip once after user scrolls a bit */
    let tipShown = false;
    window.addEventListener(
      'scroll',
      function () {
        if (!tipShown && window.scrollY > 400) {
          tipShown = true;
          floatTip.textContent = 'Psst… kliko mua për tipa kimi! 🧪';
          floatBubble.hidden = false;
          setTimeout(function () {
            if (floatTip.textContent.indexOf('Psst') === 0) {
              floatBubble.hidden = true;
            }
          }, 4500);
        }
      },
      { passive: true }
    );
  }

  /* ===== Course level filters ===== */
  const levelTabs = document.querySelectorAll('.level-tab');
  const courseCards = document.querySelectorAll('.course-card[data-level]');

  levelTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      const filter = tab.getAttribute('data-filter');
      levelTabs.forEach(function (t) {
        t.classList.toggle('is-active', t === tab);
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      courseCards.forEach(function (card) {
        const match = filter === 'all' || card.getAttribute('data-level') === filter;
        card.classList.toggle('is-filtered-out', !match);
      });
    });
  });

  /* ===== 3D tilt on cards ===== */
  document.querySelectorAll('.tilt-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      const rotX = (0.5 - y) * 10;
      const rotY = (x - 0.5) * 12;
      card.style.transform = 'perspective(700px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) scale(1.02)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

  /* ===== Lightbox gallery ===== */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const lightboxPrev = document.getElementById('lightboxPrev');
  const lightboxNext = document.getElementById('lightboxNext');
  const lightboxTriggers = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
  let lightboxIndex = 0;

  function openLightbox(index) {
    if (!lightbox || !lightboxTriggers.length) return;
    lightboxIndex = (index + lightboxTriggers.length) % lightboxTriggers.length;
    const trigger = lightboxTriggers[lightboxIndex];
    lightboxImg.src = trigger.getAttribute('data-src');
    lightboxImg.alt = trigger.querySelector('img') ? trigger.querySelector('img').alt : '';
    lightboxCaption.textContent = trigger.getAttribute('data-caption') || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightboxImg.src = '';
    document.body.style.overflow = '';
  }

  lightboxTriggers.forEach(function (btn, i) {
    btn.addEventListener('click', function () {
      openLightbox(i);
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', function () {
      openLightbox(lightboxIndex - 1);
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', function () {
      openLightbox(lightboxIndex + 1);
    });
  }
  if (lightbox) {
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(lightboxIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(lightboxIndex + 1);
  });

  /* ===== Mini quiz ===== */
  const quizData = [
    {
      q: 'Cila është formula e ujit?',
      options: [
        { text: 'CO₂', correct: false },
        { text: 'H₂O', correct: true },
        { text: 'NaCl', correct: false },
        { text: 'O₂', correct: false }
      ],
      good: 'Saktë! H₂O — dy hidrogjene, një oksigjen. 💧',
      bad: 'Jo ende… Formula e ujit është H₂O.'
    },
    {
      q: 'Çfarë mat pH?',
      options: [
        { text: 'Temperatura', correct: false },
        { text: 'Acidet/bazat', correct: true },
        { text: 'Masa', correct: false },
        { text: 'Volumin', correct: false }
      ],
      good: 'Po! pH tregon sa acid ose bazë është një tretësirë. 🔬',
      bad: 'pH mat aciditetin dhe bazicitetin e tretësirës.'
    },
    {
      q: 'Sa grimca ka 1 mol?',
      options: [
        { text: '1000', correct: false },
        { text: '6.022×10²³', correct: true },
        { text: '12', correct: false },
        { text: '3.14', correct: false }
      ],
      good: 'Bravo! Numri i Avogadros. ✨',
      bad: '1 mol = 6.022 × 10²³ grimca (numri i Avogadros).'
    },
    {
      q: 'Në redoks, oksidimi do të thotë…',
      options: [
        { text: 'Fiton elektrone', correct: false },
        { text: 'Humb elektrone', correct: true },
        { text: 'Humb protone', correct: false },
        { text: 'Fiton neutrone', correct: false }
      ],
      good: 'Saktë! Oksidimi = humbje elektronesh. ⚡',
      bad: 'Oksidimi = humbje elektronesh; reduktimi = fitim.'
    }
  ];

  let quizIndex = 0;
  const quizQuestion = document.getElementById('quizQuestion');
  const quizOptions = document.getElementById('quizOptions');
  const quizFeedback = document.getElementById('quizFeedback');
  const quizNextBtn = document.getElementById('quizNext');

  function renderQuiz() {
    if (!quizQuestion || !quizOptions) return;
    const item = quizData[quizIndex];
    quizQuestion.textContent = item.q;
    quizFeedback.hidden = true;
    quizFeedback.className = 'quiz__feedback';
    quizNextBtn.hidden = true;
    quizOptions.innerHTML = '';
    item.options.forEach(function (opt) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz__opt';
      btn.textContent = opt.text;
      btn.setAttribute('data-correct', opt.correct ? 'true' : 'false');
      btn.addEventListener('click', function () {
        handleQuizAnswer(btn, item);
      });
      quizOptions.appendChild(btn);
    });
  }

  function handleQuizAnswer(btn, item) {
    const options = quizOptions.querySelectorAll('.quiz__opt');
    const correct = btn.getAttribute('data-correct') === 'true';
    options.forEach(function (o) {
      o.disabled = true;
      if (o.getAttribute('data-correct') === 'true') o.classList.add('is-correct');
    });
    if (!correct) btn.classList.add('is-wrong');
    quizFeedback.hidden = false;
    quizFeedback.textContent = correct ? item.good : item.bad;
    quizFeedback.classList.add(correct ? 'is-good' : 'is-bad');
    quizNextBtn.hidden = false;
    if (correct) burstParticles(btn.getBoundingClientRect().left + 40, btn.getBoundingClientRect().top);
  }

  if (quizNextBtn) {
    quizNextBtn.addEventListener('click', function () {
      quizIndex = (quizIndex + 1) % quizData.length;
      renderQuiz();
    });
  }
  renderQuiz();

  /* Soft auto-scroll photo strip hint */
  const photoStrip = document.getElementById('photoStrip');
  if (photoStrip) {
    let stripDir = 1;
    let stripPaused = false;
    photoStrip.addEventListener('mouseenter', function () { stripPaused = true; });
    photoStrip.addEventListener('mouseleave', function () { stripPaused = false; });
    photoStrip.addEventListener('touchstart', function () { stripPaused = true; }, { passive: true });
    setInterval(function () {
      if (document.hidden || stripPaused) return;
      const max = photoStrip.scrollWidth - photoStrip.clientWidth;
      if (max <= 0) return;
      if (photoStrip.scrollLeft >= max - 4) stripDir = -1;
      if (photoStrip.scrollLeft <= 4) stripDir = 1;
      photoStrip.scrollBy({ left: stripDir * 0.8, behavior: 'auto' });
    }, 50);
  }
})();
