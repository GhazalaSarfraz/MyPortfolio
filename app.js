// Ghazala Sarfraz Ultra Portfolio - JavaScript Logic & Direct Email Handler
function initPortfolio() {

  // --- Preloader Dismissal ---
  const preloader = document.getElementById('preloader');
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add('hidden');
    }, 900);
  }

  // --- Scroll Reveal Animations ---
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const staggerContainers = document.querySelectorAll('.stagger-container');

  revealElements.forEach(el => el.classList.add('revealed'));
  staggerContainers.forEach(el => el.classList.add('revealed'));

  if ('IntersectionObserver' in window) {
    const scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, { threshold: 0.05 });

    revealElements.forEach(el => scrollObserver.observe(el));
    staggerContainers.forEach(el => scrollObserver.observe(el));
  }

  // --- Typewriter Animated Subtitles ---
  const typewriterText = document.getElementById('typewriter-target');
  if (typewriterText) {
    const titles = [
      'Full-Stack Developer',
      'Flutter Mobile App Developer',
      'AI & ML Developer',
      'Laravel Web Platform Architect',
      'RunPod GPU Cloud & AI Specialist',
      'REST API & Database Systems Specialist'
    ];
    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const currentTitle = titles[titleIndex];

      if (isDeleting) {
        typewriterText.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typewriterText.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
      }

      let speed = isDeleting ? 35 : 75;

      if (!isDeleting && charIndex === currentTitle.length) {
        speed = 2200;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        speed = 400;
      }

      setTimeout(type, speed);
    }
    type();
  }

  // --- Interactive Particle Background ---
  const canvas = document.getElementById('particles-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray = [];
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    });

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.size = Math.random() * 2 + 1;
        this.speedX = (Math.random() - 0.5) * 0.7;
        this.speedY = (Math.random() - 0.5) * 0.7;
        this.color = Math.random() > 0.5 ? 'rgba(139, 92, 246, 0.45)' : 'rgba(6, 182, 212, 0.45)';
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x < 0 || this.x > width) this.speedX *= -1;
        if (this.y < 0 || this.y > height) this.speedY *= -1;
      }
      draw() {
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function initParticles() {
      particlesArray = [];
      const particleCount = Math.floor((width * height) / 18000);
      for (let i = 0; i < particleCount; i++) {
        particlesArray.push(new Particle());
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
        particlesArray[i].draw();

        for (let j = i + 1; j < particlesArray.length; j++) {
          const dx = particlesArray[i].x - particlesArray[j].x;
          const dy = particlesArray[i].y - particlesArray[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 110) {
            ctx.strokeStyle = `rgba(139, 92, 246, ${0.16 - distance / 700})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
            ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
            ctx.stroke();
          }
        }
      }
      requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();
  }

  // --- Email Click & Copy Handler ---
  const emailLinks = document.querySelectorAll('.email-trigger');
  emailLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'ghazalawattoo123@gmail.com';
      
      navigator.clipboard.writeText(email).then(() => {
        showToast('Email address copied: ghazalawattoo123@gmail.com');
      }).catch(() => {});

      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent('Portfolio Inquiry / Project Request')}`;
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
    });
  });

  // --- Certificate Details Modal Handler ---
  const certModalBtns = document.querySelectorAll('.cert-modal-btn');
  const modalOverlay = document.getElementById('modal-overlay');
  const modalBody = document.getElementById('modal-body');
  const modalCloseBtn = document.getElementById('modal-close');

  certModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const certTitle = e.currentTarget.getAttribute('data-cert');
      const issuer = e.currentTarget.getAttribute('data-issuer');
      const date = e.currentTarget.getAttribute('data-date');

      modalBody.innerHTML = `
        <div style="text-align: center; padding: 20px 10px;">
          <div style="width: 80px; height: 80px; border-radius: 50%; background: rgba(16, 185, 129, 0.15); color: var(--accent-green); display: flex; align-items: center; justify-content: center; font-size: 2.5rem; margin: 0 auto 20px;">
            <i class="fa-solid fa-award"></i>
          </div>
          <h2 style="font-size: 1.8rem; margin-bottom: 10px;" class="gradient-text">${certTitle}</h2>
          <div style="font-size: 1.05rem; color: var(--accent-cyan); font-weight: 700; margin-bottom: 6px;">Issued by: ${issuer}</div>
          <div style="font-size: 0.9rem; color: var(--text-muted); margin-bottom: 24px;">Verified Date / Credentials: ${date}</div>

          <div style="background: var(--bg-glass); border: 1px solid var(--border-color); border-radius: 16px; padding: 20px; text-align: left; margin-bottom: 24px;">
            <h4 style="font-size: 1rem; color: var(--text-heading); margin-bottom: 8px;">
              <i class="fa-solid fa-circle-check" style="color: var(--accent-green);"></i> Verification Summary
            </h4>
            <p style="font-size: 0.9rem; color: var(--text-main);">
              This professional training credential verifies Ghazala Sarfraz's competency in ${certTitle}. Completed with distinction under ${issuer} curriculum guidelines.
            </p>
          </div>

          <button class="btn btn-primary" onclick="closeModal()">Back to Portfolio</button>
        </div>
      `;
      modalOverlay.classList.add('active');
    });
  });

  // --- Projects Data Registry ---
  const projectsData = [
    {
      id: 'wrist-and-wonder',
      title: 'Wrist & Wonder — Luxury E-Commerce Platform',
      category: 'cloud-db',
      type: 'Full-Stack E-Commerce',
      github: 'https://github.com/GhazalaSarfraz/wrist_and_wonder',
      image: 'assets/images/wrist_and_wonder.jpg',
      tech: ['Laravel 11', 'JavaScript (SPA)', 'MySQL', 'PHP', 'EasyPaisa API', 'CSS3'],
      shortDesc: 'Full-stack jewelry e-commerce platform with single-page architecture, EasyPaisa/JazzCash advance payments, and interactive admin dashboard.',
      fullDesc: 'Wrist & Wonder is a full-stack luxury jewelry e-commerce platform built for online retail. Features a responsive SPA frontend with dynamic URL hash routing, custom cart with selective item checkout, manual payment proof (EasyPaisa/JazzCash) upload, and an admin dashboard for order status tracking, sales metrics, and slip verifications.',
      architecture: [
        {
          name: '1️⃣ SPA Frontend Interface (/index.html, /app.js, /styles.css)',
          tech: 'Vanilla HTML5, CSS3 (Custom Dark & Gold Theme), JavaScript (ES6+)',
          desc: 'Single Page Application featuring dynamic URL hash routing, state management, shopping cart, wishlist synchronization, and responsive design.'
        },
        {
          name: '2️⃣ Laravel REST API Backend (/laravel-backend)',
          tech: 'Laravel 11, PHP 8.2+, MySQL 8',
          desc: 'Handles secure user authentication (Login/Register with bcrypt hashing), product catalog management, order processing, status updates, and payment slip upload handling.'
        },
        {
          name: '3️⃣ Order & Payment Verification Engine',
          tech: 'MySQL Database, Image Storage',
          desc: 'Manages half-advance & full-payment order workflows, EasyPaisa transaction ID validation, slip image uploads, and visual order delivery status steppers.'
        }
      ],
      features: [
        'Complete product catalog with live search & size selection',
        'User authentication (Login/Register) with user-scoped order tracking',
        'Shopping cart with selective checkout & item-based shipping calculator',
        'EasyPaisa & JazzCash half-advance payment proof upload system',
        'Interactive Order Tracker with visual delivery steppers (Pending → Shipped → Delivered)',
        'Full Admin Dashboard for order status updates, revenue metrics, and slip verifications'
      ]
    },
    {
      id: 'dress-room',
      title: 'Virtual Dress Room (FYP)',
      category: 'ai-ar',
      type: 'Final Year Project',
      github: 'https://github.com/GhazalaSarfraz/Virtual-Dress-Room',
      image: 'assets/images/virtual_dress_room.png',
      tech: ['Flutter', 'Laravel', 'RunPod GPU', 'PyTorch AI', 'MySQL', 'FastAPI'],
      shortDesc: 'AI-powered mobile & web platform with 3-tier architecture: Flutter UI, Laravel API Gateway, and RunPod RTX 3090 GPU AI Engine.',
      fullDesc: 'Virtual Dress Room is an enterprise-grade AI virtual fitting platform. Built with a modular 3-tier architecture featuring a cross-platform Flutter app, a unified Laravel web store & admin platform, and a cloud RunPod GPU AI inference engine.',
      architecture: [
        {
          name: '1️⃣ Mobile Frontend (/Mobile-App-Flutter)',
          tech: 'Flutter, Dart',
          desc: 'Cross-platform mobile UI enabling users to capture photos, browse apparel catalogs, select garments, and initiate virtual fitting requests.'
        },
        {
          name: '2️⃣ Unified Laravel Web Platform & API Gateway (/Backend-Laravel)',
          tech: 'Laravel (PHP), MySQL, Luxury Custom CSS, JS',
          desc: 'Web Client (Catalog, Cart, Wishlist, Purchases, 5-Star Reviews), Admin Dashboard (Product management, review moderation, order status), and secure API Gateway to GPU server.'
        },
        {
          name: '3️⃣ AI Engine & API (/RunPod-GPU-Server)',
          tech: 'RunPod, RTX 3090 GPU, PyTorch, VirtualFit AI Model (15GB VRAM), Python FastAPI',
          desc: 'Loads massive 15GB VirtualFit AI model into GPU VRAM for high-quality virtual try-on inference in under 30 seconds asynchronously.'
        }
      ],
      features: [
        'Real-time virtual clothing fitting & body alignment',
        'RunPod GPU accelerated AI model inference (<30 seconds)',
        'Unified Web Client with catalog, wishlist, and 5-star reviews',
        'Comprehensive Admin Dashboard for order & inventory management',
        'Secure API Gateway connecting Flutter, Laravel, and GPU workers'
      ]
    },
    {
      id: 'prayer-app',
      title: 'Prayer App',
      category: 'mobile',
      type: 'Islamic Mobile App',
      github: 'https://github.com/GhazalaSarfraz',
      image: 'assets/images/prayer_app.png',
      tech: ['Flutter', 'Firebase', 'Google Maps API', 'Location Services'],
      shortDesc: 'Comprehensive Islamic mobile app with prayer timings, Qibla compass, mosque locator, and scholar interactions.',
      fullDesc: 'A complete spiritual utility mobile application designed for everyday Islamic needs. Provides precise location-based prayer schedules, Qibla direction finder, scholar search, and local mosque finder.',
      features: [
        'GPS-based dynamic daily prayer timings',
        'Monthly prayer calendar schedule',
        'High-precision digital Qibla direction compass',
        'Nearby mosque finder using Google Maps API',
        'Islamic Scholar search and query submission'
      ]
    },
    {
      id: 'library-sys',
      title: 'Library Management System',
      category: 'cloud-db',
      type: 'Full-Stack System',
      github: 'https://github.com/GhazalaSarfraz/Library-Management-system',
      image: 'assets/images/library_app.png',
      tech: ['Flutter', 'Firebase', 'MySQL', 'REST API', 'Auth'],
      shortDesc: 'Complete library management system featuring dual Student and Admin portals for automated book issuance and inventory.',
      fullDesc: 'Robust mobile management system streamlining library operations. Features dual portal architecture with role-based access control for students and administrators.',
      features: [
        'Secure Student and Admin registration/login',
        'Real-time book availability and catalog search',
        'Book issuing, returning, and borrowing history',
        'Admin dashboard for inventory CRUD operations',
        'User account & permissions management'
      ]
    },
    {
      id: 'location-tracker',
      title: 'Location Tracker App',
      category: 'mobile',
      type: 'GPS Tracking App',
      github: 'https://github.com/GhazalaSarfraz',
      workingUIRender: `
        <div class="working-ui-preview" style="background: linear-gradient(145deg, #022c22, #064e3b);">
          <div class="ui-header-bar">
            <span><i class="fa-solid fa-location-crosshairs" style="color: #10b981;"></i> GPS Live Tracker</span>
            <span style="color: #10b981;">45 km/h</span>
          </div>
          <div class="ui-body-screen">
            <div style="font-size: 0.75rem; color: #a7f3d0; margin-bottom: 4px;">LIVE MAP NAVIGATION</div>
            <div style="height: 60px; background: rgba(0,0,0,0.5); border-radius: 8px; border: 1px dashed #10b981; display: flex; align-items: center; justify-content: center; gap: 8px; font-weight: 700; color: #34d399;">
              <i class="fa-solid fa-route" style="font-size: 1.4rem;"></i> 31.5204° N, 74.3587° E
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 0.75rem; color: #6ee7b7; margin-top: 6px;">
              <span>Accuracy: 99.8%</span>
              <span>Google Maps API</span>
            </div>
          </div>
        </div>
      `,
      tech: ['Flutter', 'Google Maps API', 'GPS', 'Location Services'],
      shortDesc: 'Real-time GPS location tracking application with custom interactive Google Maps overlays.',
      fullDesc: 'A responsive mobile application designed for live position tracking, route visualization, and real-time GPS coordinate updates using Flutter and Google Maps API.',
      features: [
        'Live GPS location tracking & updates',
        'Custom interactive Google Maps integration',
        'High accuracy location display and metrics',
        'Responsive cross-platform mobile UI'
      ]
    },
    {
      id: 'expense-tracker',
      title: 'Expense Tracker App',
      category: 'utilities',
      type: 'Finance App',
      github: 'https://github.com/GhazalaSarfraz/expense-Tracker-input-',
      image: 'assets/images/expense_tracker.png',
      tech: ['Flutter', 'SQLite', 'Shared Preferences', 'Dart'],
      shortDesc: 'Personal finance application to log income/expenses, monitor budgets, and store data offline with SQLite.',
      fullDesc: 'Expense Tracker helps users take control of personal finances through intuitive input forms, automated category summaries, and secure offline SQLite database storage.',
      features: [
        'Income and expense logging with categories',
        'Local data persistence via SQLite & Shared Preferences',
        'Visual expense summaries & financial statistics',
        'User-friendly analytics dashboard'
      ]
    },
    {
      id: 'login-work-manager',
      title: 'Login & Today\'s Work Manager',
      category: 'cloud-db',
      type: 'Auth & Task App',
      github: 'https://github.com/GhazalaSarfraz/-Flutter-Login-and-Todays-Work-Manager-App',
      workingUIRender: `
        <div class="working-ui-preview" style="background: linear-gradient(145deg, #1e1b4b, #312e81);">
          <div class="ui-header-bar">
            <span><i class="fa-solid fa-user-shield" style="color: #818cf8;"></i> Work Manager Dashboard</span>
            <span style="color: #818cf8;">Firebase Auth</span>
          </div>
          <div class="ui-body-screen">
            <div style="font-size: 0.8rem; font-weight: 700; color: #e0e7ff; margin-bottom: 6px;">Today's Tasks Checklist</div>
            <div style="display: flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.08); padding: 6px 10px; border-radius: 6px; font-size: 0.78rem; color: #a5b4fc;">
              <i class="fa-solid fa-circle-check" style="color: #34d399;"></i> API Endpoint Deployment
            </div>
            <div style="display: flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.08); padding: 6px 10px; border-radius: 6px; font-size: 0.78rem; color: #a5b4fc; margin-top: 4px;">
              <i class="fa-solid fa-circle-check" style="color: #34d399;"></i> Firestore Database Sync
            </div>
          </div>
        </div>
      `,
      tech: ['Flutter', 'Firebase Auth', 'Cloud Firestore', 'Validation'],
      shortDesc: 'Secure authentication system integrated with a daily task and work manager built on Firebase.',
      fullDesc: 'End-to-end user authentication and productivity mobile application allowing users to manage accounts securely and keep track of daily work tasks in real-time.',
      features: [
        'Firebase Authentication with form validation',
        'Cloud Firestore database sync for work tasks',
        'Session management and persistent login state',
        'Daily work task CRUD operations'
      ]
    },
    {
      id: 'ecommerce-app',
      title: 'Ecommerce Product App',
      category: 'mobile',
      type: 'Shopping App',
      github: 'https://github.com/GhazalaSarfraz/Ecommerce-product',
      workingUIRender: `
        <div class="working-ui-preview" style="background: linear-gradient(145deg, #451a03, #78350f);">
          <div class="ui-header-bar">
            <span><i class="fa-solid fa-cart-shopping" style="color: #fbbf24;"></i> Fashion Store Catalog</span>
            <span style="color: #fbbf24;">4.9 ★★★★★</span>
          </div>
          <div class="ui-body-screen">
            <div style="display: flex; gap: 10px; align-items: center;">
              <div style="width: 44px; height: 44px; border-radius: 8px; background: #fbbf24; display: flex; align-items: center; justify-content: center; color: #000; font-size: 1.2rem;">
                <i class="fa-solid fa-shirt"></i>
              </div>
              <div>
                <div style="font-size: 0.82rem; font-weight: 700; color: #fff;">Luxury Apparel Item</div>
                <div style="font-size: 0.78rem; color: #fde68a;">$89.99 • In Stock</div>
              </div>
            </div>
            <div style="margin-top: 8px; text-align: center; background: #f59e0b; color: #000; font-weight: 700; font-size: 0.75rem; padding: 4px; border-radius: 6px;">
              Add to Shopping Cart
            </div>
          </div>
        </div>
      `,
      tech: ['Flutter', 'UI/UX', 'State Management', 'Dart'],
      shortDesc: 'Modern mobile shopping application showcasing product catalogs, cart management, and sleek UI layouts.',
      fullDesc: 'An elegant e-commerce application designed with smooth screen transitions, interactive product grids, category filtering, and cart checkout preview.',
      features: [
        'Interactive product catalog grid & details view',
        'Dynamic cart item addition & price calculation',
        'Product search and category sorting',
        'Sleek modern Flutter UI design'
      ]
    },
    {
      id: 'bmi-calc',
      title: 'BMI Calculator App',
      category: 'utilities',
      type: 'Health Utility',
      github: 'https://github.com/GhazalaSarfraz/BMI-Calculator',
      workingUIRender: `
        <div class="working-ui-preview" style="background: linear-gradient(145deg, #4c0519, #881337);">
          <div class="ui-header-bar">
            <span><i class="fa-solid fa-heart-pulse" style="color: #f43f5e;"></i> Body Mass Gauge</span>
            <span style="color: #f43f5e;">Score: 22.4</span>
          </div>
          <div class="ui-body-screen">
            <div style="text-align: center;">
              <div style="font-size: 1.3rem; font-weight: 800; color: #fb7185;">NORMAL WEIGHT</div>
              <div style="font-size: 0.75rem; color: #fecdd3; margin-top: 4px;">Height: 175cm | Weight: 68kg</div>
            </div>
            <div style="height: 8px; background: rgba(255,255,255,0.2); border-radius: 4px; overflow: hidden; margin-top: 8px;">
              <div style="width: 65%; height: 100%; background: #f43f5e;"></div>
            </div>
          </div>
        </div>
      `,
      tech: ['Flutter', 'Dart', 'Custom Math Widgets'],
      shortDesc: 'Health utility application that calculates Body Mass Index with category visual indicators.',
      fullDesc: 'Fast, responsive BMI calculation app providing instantaneous body mass index feedback, health recommendations, and height/weight slider controls.',
      features: [
        'Instant BMI score calculation',
        'Custom sliders for weight, height, and age',
        'Health category classification & advice',
        'Clean minimal user interface'
      ]
    },
    {
      id: 'student-mgmt',
      title: 'Student Management System',
      category: 'cloud-db',
      type: 'Academic Database',
      github: 'https://github.com/GhazalaSarfraz',
      workingUIRender: `
        <div class="working-ui-preview" style="background: linear-gradient(145deg, #172554, #1e3a8a);">
          <div class="ui-header-bar">
            <span><i class="fa-solid fa-graduation-cap" style="color: #60a5fa;"></i> Student Record Portal</span>
            <span style="color: #60a5fa;">ID: STU-8821</span>
          </div>
          <div class="ui-body-screen">
            <div style="display: flex; justify-content: space-between; align-items: center;">
              <div>
                <div style="font-weight: 700; font-size: 0.85rem; color: #fff;">Academic Profile</div>
                <div style="font-size: 0.75rem; color: #93c5fd;">Status: Active Enrolled</div>
              </div>
              <div style="background: #3b82f6; color: #fff; padding: 4px 10px; border-radius: 8px; font-weight: 800; font-size: 0.8rem;">
                3.85 GPA
              </div>
            </div>
          </div>
        </div>
      `,
      tech: ['Flutter', 'Firebase Firestore', 'CRUD'],
      shortDesc: 'Mobile application to manage academic student records with complete Firebase CRUD functionality.',
      fullDesc: 'Efficient student record app enabling school staff to register students, update profiles, search records, and manage academic data in real-time.',
      features: [
        'Student registration and profile creation',
        'Real-time Firestore database updates',
        'Search & filter student records',
        'Full CRUD operations for academic logs'
      ]
    },
    {
      id: 'fingerprint-auth',
      title: 'Fingerprint Authentication App',
      category: 'utilities',
      type: 'Security App',
      github: 'https://github.com/GhazalaSarfraz',
      workingUIRender: `
        <div class="working-ui-preview" style="background: linear-gradient(145deg, #0c4a6e, #0369a1);">
          <div class="ui-header-bar">
            <span><i class="fa-solid fa-fingerprint" style="color: #38bdf8;"></i> Biometric Security</span>
            <span style="color: #38bdf8;">Encrypted</span>
          </div>
          <div class="ui-body-screen" style="align-items: center; justify-content: center; text-align: center;">
            <i class="fa-solid fa-fingerprint" style="font-size: 2.2rem; color: #38bdf8; filter: drop-shadow(0 0 10px #38bdf8);"></i>
            <div style="font-size: 0.78rem; font-weight: 700; color: #7dd3fc; margin-top: 6px;">FINGERPRINT VERIFIED</div>
          </div>
        </div>
      `,
      tech: ['Flutter', 'Local Authentication', 'Biometrics', 'Security'],
      shortDesc: 'Biometric security app using native hardware fingerprint recognition for fast user verification.',
      fullDesc: 'Enhanced mobile security application leveraging Flutter local_auth package to authenticate users via device biometric sensors.',
      features: [
        'Hardware fingerprint biometric sensor login',
        'Fallback passcode security mechanism',
        'Secure session initialization',
        'High-security mobile access control'
      ]
    },
    {
      id: 'static-notepad',
      title: 'Static Notepad App',
      category: 'utilities',
      type: 'Offline Notes App',
      github: 'https://github.com/GhazalaSarfraz',
      workingUIRender: `
        <div class="working-ui-preview" style="background: linear-gradient(145deg, #451a03, #78350f);">
          <div class="ui-header-bar">
            <span><i class="fa-solid fa-note-sticky" style="color: #f59e0b;"></i> SQLite Offline Notes</span>
            <span style="color: #f59e0b;">Auto-Saved</span>
          </div>
          <div class="ui-body-screen">
            <div style="font-size: 0.8rem; font-weight: 700; color: #fef3c7;">Meeting Notes & Action Items</div>
            <div style="font-size: 0.75rem; color: #fde68a; margin-top: 4px;">• SQLite local database cache enabled...</div>
            <div style="font-size: 0.75rem; color: #fde68a;">• Instant offline CRUD notes...</div>
          </div>
        </div>
      `,
      tech: ['Flutter', 'SQLite', 'Offline Storage'],
      shortDesc: 'Lightweight offline note-taking mobile application with instant local database persistence.',
      fullDesc: 'Secure, offline note-taking app allowing users to write, edit, search, and store personal notes directly on device storage using SQLite.',
      features: [
        'Create, edit, search, and delete personal notes',
        'Fast SQLite offline database storage',
        'Distraction-free note editor interface',
        'Instant auto-save capability'
      ]
    },
    {
      id: 'qr-generator',
      title: 'QR Code Generator',
      category: 'utilities',
      type: 'Tool App',
      github: 'https://github.com/GhazalaSarfraz',
      workingUIRender: `
        <div class="working-ui-preview" style="background: linear-gradient(145deg, #1e293b, #334155);">
          <div class="ui-header-bar">
            <span><i class="fa-solid fa-qrcode" style="color: #94a3b8;"></i> Instant QR Encoder</span>
            <span style="color: #38bdf8;">Scannable</span>
          </div>
          <div class="ui-body-screen" style="align-items: center; justify-content: center;">
            <i class="fa-solid fa-qrcode" style="font-size: 2.8rem; color: #ffffff; background: #000; padding: 8px; border-radius: 8px;"></i>
            <div style="font-size: 0.75rem; color: #cbd5e1; margin-top: 4px;">Convert Text & URL to QR</div>
          </div>
        </div>
      `,
      tech: ['Flutter', 'QR Code SDK', 'Dart'],
      shortDesc: 'Instant QR code generator converting custom text strings and web URLs into high-res QR images.',
      fullDesc: 'Utility mobile application designed to instantly encode raw text, contact info, or website URLs into downloadable and scannable QR codes.',
      features: [
        'Convert plain text & web links to QR codes',
        'Instant vector rendering of QR codes',
        'Share and save generated QR images',
        'Simple, responsive design'
      ]
    }
  ];

  // --- Render Function ---
  const projectsGrid = document.getElementById('projects-grid');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('project-search');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const contactForm = document.getElementById('contact-form');
  const resumeModalBtn = document.getElementById('resume-modal-btn');

  function renderProjects(items) {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = '';

    items.forEach(proj => {
      const card = document.createElement('div');
      card.className = 'project-card';

      let coverHTML = '';
      if (proj.image) {
        coverHTML = `<img src="${proj.image}" alt="${proj.title}" loading="lazy" />`;
      } else if (proj.workingUIRender) {
        coverHTML = proj.workingUIRender;
      }

      card.innerHTML = `
        <div class="project-img-wrapper">
          ${coverHTML}
          <span class="project-type-tag">${proj.type}</span>
        </div>
        <div class="project-content">
          <h3 class="project-title">${proj.title}</h3>
          <p class="project-desc">${proj.shortDesc}</p>
          <div class="project-tech">
            ${proj.tech.map(t => `<span class="tech-mini-tag">${t}</span>`).join('')}
          </div>
          <div class="project-footer-links">
            <button class="btn btn-outline btn-sm view-details-btn" data-id="${proj.id}">
              <i class="fa-solid fa-circle-info"></i> Details
            </button>
            <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
              <i class="fa-brands fa-github"></i> Code
            </a>
          </div>
        </div>
      `;
      projectsGrid.appendChild(card);
    });

    function bindDetailButtons() {
      document.querySelectorAll('.view-details-btn').forEach(btn => {
        btn.onclick = (e) => {
          const projId = e.currentTarget.getAttribute('data-id');
          openProjectModal(projId);
        };
      });
    }

    bindDetailButtons();
  }

  renderProjects(projectsData);

  // --- Filtering & Search ---
  let currentFilter = 'all';

  function filterAndSearch() {
    const searchTerm = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const filtered = projectsData.filter(proj => {
      const matchesCategory = (currentFilter === 'all') || (proj.category === currentFilter);
      const matchesSearch = proj.title.toLowerCase().includes(searchTerm) ||
                            proj.shortDesc.toLowerCase().includes(searchTerm) ||
                            proj.tech.some(t => t.toLowerCase().includes(searchTerm));
      return matchesCategory && matchesSearch;
    });
    renderProjects(filtered);
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.getAttribute('data-filter');
      filterAndSearch();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', filterAndSearch);
  }

  // --- Modal Logic ---
  function openProjectModal(id) {
    const proj = projectsData.find(p => p.id === id);
    if (!proj) return;

    let archHTML = '';
    if (proj.architecture) {
      archHTML = `
        <div style="margin-bottom: 24px; background: rgba(139, 92, 246, 0.08); padding: 20px; border-radius: 14px; border: 1px solid rgba(139, 92, 246, 0.25);">
          <h4 style="font-size: 1.15rem; margin-bottom: 14px; color: var(--accent-cyan);">
            <i class="fa-solid fa-sitemap"></i> Modular 3-Tier Architecture Breakdown
          </h4>
          ${proj.architecture.map(a => `
            <div style="margin-bottom: 12px; padding-bottom: 12px; border-bottom: 1px solid var(--border-color);">
              <div style="font-weight: 700; color: var(--text-heading);">${a.name}</div>
              <div style="font-size: 0.85rem; color: var(--accent-purple); font-weight: 600; margin-bottom: 4px;">Tech: ${a.tech}</div>
              <div style="font-size: 0.9rem; color: var(--text-muted);">${a.desc}</div>
            </div>
          `).join('')}
        </div>
      `;
    }

    modalBody.innerHTML = `
      <div style="margin-bottom: 20px;">
        <span class="status-badge" style="margin-bottom: 12px;">${proj.type}</span>
        <h2 style="font-size: 2rem; margin-bottom: 12px;" class="gradient-text">${proj.title}</h2>
        <p style="color: var(--text-muted); font-size: 1.05rem; margin-bottom: 20px;">${proj.fullDesc}</p>
      </div>

      ${archHTML}

      <div style="margin-bottom: 24px;">
        <h4 style="font-size: 1.1rem; margin-bottom: 12px; color: var(--text-heading);">
          <i class="fa-solid fa-star" style="color: var(--accent-purple); margin-right: 8px;"></i> Key Features
        </h4>
        <ul style="list-style: none; padding: 0;">
          ${proj.features.map(f => `
            <li style="display: flex; align-items: center; gap: 10px; margin-bottom: 8px; color: var(--text-main);">
              <i class="fa-solid fa-check-circle" style="color: var(--accent-green);"></i> ${f}
            </li>
          `).join('')}
        </ul>
      </div>

      <div style="margin-bottom: 28px;">
        <h4 style="font-size: 1.1rem; margin-bottom: 12px; color: var(--text-heading);">Technologies Used</h4>
        <div style="display: flex; flex-wrap: wrap; gap: 8px;">
          ${proj.tech.map(t => `<span class="skill-tag">${t}</span>`).join('')}
        </div>
      </div>

      <div style="display: flex; gap: 16px; flex-wrap: wrap;">
        <a href="${proj.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <i class="fa-brands fa-github"></i> View GitHub Repository
        </a>
        <button class="btn btn-outline" onclick="closeModal()">Close</button>
      </div>
    `;

    modalOverlay.classList.add('active');
  }

  window.closeModal = function() {
    if (modalOverlay) modalOverlay.classList.remove('active');
  };

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // --- Executive Printable CV Modal Builder ---
  if (resumeModalBtn) {
    resumeModalBtn.addEventListener('click', () => {
      modalBody.innerHTML = `
        <div class="cv-document">
          <!-- Header with Profile Photo & Contact Details -->
          <div style="display: flex; gap: 24px; align-items: center; border-bottom: 2px solid var(--accent-purple); padding-bottom: 20px; margin-bottom: 24px; flex-wrap: wrap;">
            <img src="assets/images/hero_avatar.png" alt="Ghazala Sarfraz Photo" style="width: 125px; height: 145px; border-radius: 18px; object-fit: cover; border: 3px solid var(--accent-purple); box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);" />
            <div style="flex-grow: 1;">
              <h1 style="font-size: 2.2rem; margin-bottom: 4px; font-family: 'Syne', sans-serif;" class="gradient-text">Ghazala Sarfraz</h1>
              <div style="font-size: 1.15rem; color: var(--accent-cyan); font-weight: 700; margin-bottom: 8px;">
                Full-Stack Web & Mobile Engineer
              </div>
              <div style="font-size: 0.88rem; color: var(--text-muted); display: flex; flex-direction: column; gap: 4px;">
                <span><i class="fa-solid fa-envelope" style="color: var(--accent-purple);"></i> ghazalawattoo123@gmail.com</span>
                <span><i class="fa-brands fa-linkedin" style="color: var(--accent-cyan);"></i> linkedin.com/in/ghazala-sarfraz</span>
                <span><i class="fa-brands fa-github"></i> github.com/GhazalaSarfraz</span>
                <span><i class="fa-solid fa-location-dot" style="color: var(--accent-pink);"></i> Remote & Onsite Available</span>
              </div>
            </div>
          </div>

          <!-- Academic Education Section -->
          <div style="margin-bottom: 22px;">
            <h3 class="cv-section-title" style="font-size: 1.2rem; color: var(--accent-purple); border-bottom: 1px solid var(--border-color); padding-bottom: 6px; margin-bottom: 10px;">
              <i class="fa-solid fa-graduation-cap"></i> Academic Education
            </h3>
            <div style="display: flex; justify-content: space-between; flex-wrap: wrap;">
              <strong style="font-size: 1rem;">Bachelor of Science in Information Technology (BSIT)</strong>
              <span style="font-size: 0.9rem; color: var(--accent-cyan); font-weight: 700;">CGPA: 3.63 / 4.00</span>
            </div>
            <div style="font-size: 0.9rem; color: var(--text-muted);">Baba Guru Nanak University, Nankana Sahib (2022 – 2026)</div>
            <div style="font-size: 0.86rem; color: var(--text-main); margin-top: 4px;">
              <em>Relevant Coursework:</em> Artificial Intelligence, Machine Learning, Data Structures & Algorithms, Object Oriented Programming (OOP), Database Systems, Web Development, Mobile App Development, Software Engineering, Cybersecurity, Information Security.
            </div>
          </div>

          <!-- Professional Executive Summary -->
          <div style="margin-bottom: 22px;">
            <h3 class="cv-section-title" style="font-size: 1.2rem; color: var(--accent-purple); border-bottom: 1px solid var(--border-color); padding-bottom: 6px; margin-bottom: 10px;">
              <i class="fa-solid fa-user-gear"></i> Professional Executive Summary
            </h3>
            <p style="font-size: 0.94rem; color: var(--text-main); line-height: 1.6;">
              Results-driven <strong>Full-Stack Web & Mobile Engineer</strong> specializing in cross-platform Flutter mobile applications, Laravel PHP web platforms, RESTful APIs, and database architecture. Creator of 10+ production-grade software solutions with strong problem-solving skills, clean code principles, and database management expertise.
            </p>
          </div>

          <!-- Core Technical Skills -->
          <div style="margin-bottom: 22px;">
            <h3 class="cv-section-title" style="font-size: 1.2rem; color: var(--accent-purple); border-bottom: 1px solid var(--border-color); padding-bottom: 6px; margin-bottom: 10px;">
              <i class="fa-solid fa-laptop-code"></i> Technical Competencies & Tech Stack
            </h3>
            <div style="font-size: 0.92rem; color: var(--text-main); line-height: 1.8;">
              • <strong>Mobile & Web Development:</strong> Flutter, Dart, Laravel (PHP), React.js, Node.js, JavaScript, HTML5, CSS3.<br>
              • <strong>Databases & APIs:</strong> MySQL, SQLite, Oracle DB, Firebase Firestore, RESTful APIs, Postman Integration.<br>
              • <strong>Cloud & Tools:</strong> cPanel Hosting, Git, GitHub, Version Control, Debugging, Android Studio, VS Code.
            </div>
          </div>

          <!-- Key Projects Showcase -->
          <div style="margin-bottom: 22px;">
            <h3 class="cv-section-title" style="font-size: 1.2rem; color: var(--accent-purple); border-bottom: 1px solid var(--border-color); padding-bottom: 6px; margin-bottom: 10px;">
              <i class="fa-solid fa-diagram-project"></i> Key Engineering Projects
            </h3>
            <div style="margin-bottom: 10px;">
              <strong style="color: var(--accent-cyan); font-size: 0.98rem;">1. Virtual Dress Room (Final Year Project - 3-Tier Architecture)</strong>
              <div style="font-size: 0.88rem; color: var(--text-muted);">
                Architected an enterprise AI/AR mobile & web fitting system connecting Flutter UI, Laravel API Gateway, and RunPod RTX 3090 PyTorch GPU inference engine (&lt;30s speed).
              </div>
            </div>
            <div style="margin-bottom: 10px;">
              <strong style="color: var(--accent-cyan); font-size: 0.98rem;">2. Wrist & Wonder (Full-Stack E-Commerce Platform)</strong>
              <div style="font-size: 0.88rem; color: var(--text-muted);">
                Engineered a luxury jewelry e-commerce SPA with Laravel 11 REST API, MySQL 8, EasyPaisa half-advance payment proof uploads, and full Admin Dashboard.
              </div>
            </div>
            <div style="margin-bottom: 10px;">
              <strong style="color: var(--accent-cyan); font-size: 0.98rem;">3. Prayer App (Islamic Mobile Suite)</strong>
              <div style="font-size: 0.88rem; color: var(--text-muted);">
                Built with Flutter, Firebase, & Google Maps API. Features GPS prayer schedules, monthly calendar, digital Qibla compass, and nearby mosque locator.
              </div>
            </div>
            <div style="margin-bottom: 10px;">
              <strong style="color: var(--accent-cyan); font-size: 0.98rem;">4. Library Management System</strong>
              <div style="font-size: 0.88rem; color: var(--text-muted);">
                Full-Stack management system with dual Student & Admin portals, book issuance tracking, and MySQL database CRUD operations.
              </div>
            </div>
            <div style="margin-bottom: 10px;">
              <strong style="color: var(--accent-cyan); font-size: 0.98rem;">5. Location Tracker, Expense Tracker, Ecommerce & Biometric Security Apps</strong>
              <div style="font-size: 0.88rem; color: var(--text-muted);">
                Engineered responsive mobile applications with SQLite local databases, live GPS route overlays, and local hardware fingerprint authentication.
              </div>
            </div>
          </div>

          <!-- Work Experience -->
          <div style="margin-bottom: 22px;">
            <h3 class="cv-section-title" style="font-size: 1.2rem; color: var(--accent-purple); border-bottom: 1px solid var(--border-color); padding-bottom: 6px; margin-bottom: 10px;">
              <i class="fa-solid fa-briefcase"></i> Work Experience
            </h3>
            <div style="margin-bottom: 10px;">
              <div style="display: flex; justify-content: space-between; flex-wrap: wrap;">
                <strong style="font-size: 0.98rem;">Web Design & Development Intern</strong>
                <span style="font-size: 0.85rem; color: var(--accent-cyan); font-weight: 600;">TechnoHacks Solutions Pvt. Ltd. (May 2025 – Jun 2025)</span>
              </div>
              <div style="font-size: 0.88rem; color: var(--text-muted);">Contributed to real-world web design tasks, refined front-end user interfaces, and optimized layout responsiveness using HTML, CSS, and JS.</div>
            </div>
            <div>
              <div style="display: flex; justify-content: space-between; flex-wrap: wrap;">
                <strong style="font-size: 0.98rem;">Full-Stack Web & Mobile Developer</strong>
                <span style="font-size: 0.85rem; color: var(--accent-cyan); font-weight: 600;">Academic & Freelance (2024 – Present)</span>
              </div>
              <div style="font-size: 0.88rem; color: var(--text-muted);">Engineered 10+ production applications spanning Flutter mobile apps, Laravel web portals, REST APIs, and database systems.</div>
            </div>
          </div>

          <!-- Certifications & Training -->
          <div style="margin-bottom: 24px;">
            <h3 class="cv-section-title" style="font-size: 1.2rem; color: var(--accent-purple); border-bottom: 1px solid var(--border-color); padding-bottom: 6px; margin-bottom: 10px;">
              <i class="fa-solid fa-award"></i> Training & Certifications
            </h3>
            <div style="font-size: 0.9rem; color: var(--text-main); line-height: 1.7;">
              • <strong>Google Foundations of Cybersecurity</strong> — Coursera<br>
              • <strong>Google Foundations of Digital Marketing & E-commerce</strong> — Coursera<br>
              • <strong>AI for Beginners</strong> — HP LIFE (Apr 2025)<br>
              • <strong>Cybersecurity Awareness</strong> — HP LIFE (May 2025)<br>
              • <strong>MS Office Course Certification</strong> (Word, Excel, PowerPoint)
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="cv-no-print" style="display: flex; justify-content: center; gap: 16px; border-top: 1px solid var(--border-color); padding-top: 20px;">
            <button class="btn btn-primary" onclick="window.print()">
              <i class="fa-solid fa-print"></i> Print / Save PDF Resume
            </button>
            <button class="btn btn-outline" onclick="closeModal()">Close</button>
          </div>
        </div>
      `;
      modalOverlay.classList.add('active');
    });
  }

  // --- Theme Toggle ---
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('portfolio-theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeToggleBtn) return;
    themeToggleBtn.innerHTML = theme === 'dark' ?
      '<i class="fa-solid fa-sun"></i>' :
      '<i class="fa-solid fa-moon"></i>';
  }

  // --- Contact Form Handler ---
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('form-name')?.value || 'Guest';
      const email = document.getElementById('form-email')?.value || '';
      const subject = document.getElementById('form-subject')?.value || 'Portfolio Inquiry';
      const message = document.getElementById('form-message')?.value || '';

      // 1. Display prominent on-screen feedback banner inside the form
      let statusDiv = document.getElementById('form-status-msg');
      if (!statusDiv) {
        statusDiv = document.createElement('div');
        statusDiv.id = 'form-status-msg';
        statusDiv.style.cssText = 'padding: 14px 18px; margin-top: 18px; border-radius: 10px; background: rgba(16, 185, 129, 0.15); border: 1px solid #10b981; color: #34d399; font-size: 0.95rem; text-align: center; display: flex; align-items: center; justify-content: center; gap: 10px; font-weight: 600; box-shadow: 0 4px 15px rgba(16, 185, 129, 0.2);';
        contactForm.appendChild(statusDiv);
      }
      statusDiv.innerHTML = `<i class="fa-solid fa-circle-check" style="font-size: 1.3rem;"></i> Successfully contacted Ghazala! Opening your email client to dispatch message...`;

      // 2. Toast notification
      showToast(`Successfully contacted Ghazala! Thank you, ${name}.`);

      // 3. Launch Gmail / Mailto prefilled with Ghazala's email so the message is actually delivered
      const emailTarget = 'ghazalawattoo123@gmail.com';
      const mailBody = `Hello Ghazala,\n\n${message}\n\n-------------------------\nSender Name: ${name}\nSender Email: ${email}`;
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailTarget)}&su=${encodeURIComponent(subject + ' - ' + name)}&body=${encodeURIComponent(mailBody)}`;
      
      setTimeout(() => {
        window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      }, 300);

      contactForm.reset();
    });
  }

  function showToast(message) {
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <i class="fa-solid fa-circle-check" style="font-size: 1.4rem; color: var(--accent-green);"></i>
      <span>${message}</span>
    `;

    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 4500);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initPortfolio);
} else {
  initPortfolio();
}
