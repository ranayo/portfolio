document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const fadeElements = document.querySelectorAll('.fade-in');
  const tiltCards = document.querySelectorAll('[data-tilt]');

  const modalOverlay = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalSubtitle = document.getElementById('modalSubtitle');
  const modalBody = document.getElementById('modalBody');
  const modalClose = document.getElementById('modalClose');
  const viewDetailsBtns = document.querySelectorAll('.view-details-btn');
  const particlesCanvas = document.getElementById('particles');

  const projectDetails = {
    agromind: {
      title: 'AgroMind – Project Details',
      subtitle: 'AI-Based Smart Irrigation and Fertilization Decision Support System',
      sections: [
        {
          heading: 'Overview',
          type: 'text',
          content: 'AgroMind is an intelligent decision support system for precision agriculture that combines crop simulation models, weather data, optimization algorithms, and a mobile application to generate daily irrigation and fertilization recommendations.',
        },
        {
          heading: 'System Architecture',
          type: 'text',
          content: 'The system integrates AquaCrop crop simulations with Genetic Algorithm optimization in a Rolling Window / MPC-like planning workflow. Simulation results and optimization outputs are connected into a structured mobile workflow, enabling farmers to receive actionable daily recommendations.',
        },
        {
          heading: 'Key Features',
          type: 'list',
          items: [
            'Daily irrigation and nitrogen fertilization recommendations',
            'AquaCrop crop simulation integration',
            'Genetic Algorithm optimization workflow',
            'Weather data integration',
            'AI-generated explanations using Gemini API',
            'AI Plan vs. User Plan comparison with confidence scores',
            'Optimization result evaluation and greenhouse data validation',
            'Mobile interface designed for farmers',
          ],
        },
        {
          heading: 'Technologies',
          type: 'tags',
          tags: ['Android', 'Kotlin', 'Jetpack Compose', 'Python', 'REST APIs', 'Gemini API', 'AquaCrop', 'Genetic Algorithms', 'SQLite/Firebase', 'Data Processing', 'Optimization'],
        },
        {
          heading: 'My Role',
          type: 'text',
          content: 'As AI Software Project Developer at Volcani Institute, I developed mobile features for farmers including daily recommendations, confidence indicators, Gemini-based explanations, and AI vs. user plan comparisons. I connected AquaCrop simulation results and Genetic Algorithm optimization outputs into the mobile workflow, and participated in what-if analysis, output validation, QA testing, and technical documentation for an international research publication.',
        },
      ],
    },
    campusflow: {
      title: 'CampusFlow – Project Details',
      subtitle: 'Smart Academic Request Management System',
      sections: [
        {
          heading: 'Overview',
          type: 'text',
          content: 'Developed a role-based academic request management platform for students, lecturers, secretaries, and administrators, supporting request submission, tracking, approval workflows, dashboards, notifications, reports, and AI chatbot support.',
        },
        {
          heading: 'Key Features',
          type: 'list',
          items: [
            'Role-based access for students, lecturers, secretaries, and administrators',
            'Request submission, tracking, and approval workflows',
            'Dashboards, notifications, and reporting',
            'AI chatbot support for academic requests',
            'Agile teamwork with CI workflow integration',
          ],
        },
        {
          heading: 'Technologies',
          type: 'tags',
          tags: ['Python', 'Django', 'SQLite', 'HTML', 'CSS', 'JavaScript', 'Jira', 'GitHub', 'Jenkins', 'OpenAI API'],
        },
        {
          heading: 'My Role',
          type: 'text',
          content: 'Full-stack development, testing, documentation, Agile teamwork, and CI workflow support.',
        },
      ],
    },
    compiler: {
      title: 'Compiler Construction Project – Details',
      subtitle: 'Custom Procedural Programming Language Compiler',
      sections: [
        {
          heading: 'Overview',
          type: 'text',
          content: 'Built a compiler for a custom procedural programming language, including lexical analysis, parsing, AST construction, semantic validation, and intermediate code generation.',
        },
        {
          heading: 'Key Features',
          type: 'list',
          items: [
            'Lexical analysis with Lex',
            'Parsing with Yacc',
            'AST construction and semantic validation',
            'Symbol table handling',
            'Three-address intermediate code generation',
            'CI integration with Jenkins',
          ],
        },
        {
          heading: 'Technologies',
          type: 'tags',
          tags: ['C', 'Lex', 'Yacc', 'Jenkins', 'AST', 'Symbol Table', 'Three-Address Code'],
        },
        {
          heading: 'My Role',
          type: 'text',
          content: 'Implemented parsing logic, semantic checks, symbol table handling, and three-address code generation.',
        },
      ],
    },
    ebook: {
      title: 'eBook Library Service – Details',
      subtitle: 'Digital Library Management System',
      sections: [
        {
          heading: 'Overview',
          type: 'text',
          content: 'Developed an eBook library management system with user roles, borrowing limits, catalog management, payment processing, and secure transactions.',
        },
        {
          heading: 'Key Features',
          type: 'list',
          items: [
            'User roles and borrowing limits',
            'Catalog and library management',
            'Payment processing with PayPal',
            'Secure transactions with SSL',
            'Backend and database functionality',
          ],
        },
        {
          heading: 'Technologies',
          type: 'tags',
          tags: ['C#', 'HTML', 'CSS', 'JavaScript', 'ASP.NET', 'SSMS', 'PayPal', 'SSL'],
        },
        {
          heading: 'My Role',
          type: 'text',
          content: 'Worked on backend logic, database functionality, payment flow, and secure system features.',
        },
      ],
    },
    blockchain: {
      title: 'Blockchain Project – Details',
      subtitle: 'Real-Time Data Processing with Blockchain',
      sections: [
        {
          heading: 'Overview',
          type: 'text',
          content: 'Built a backend system for decentralized and secure data management using blockchain concepts, smart contracts, and Python processing.',
        },
        {
          heading: 'Key Features',
          type: 'list',
          items: [
            'Decentralized and secure data management',
            'Smart contract concepts and implementation',
            'Real-time data processing with Python',
            'Secure backend data flow',
          ],
        },
        {
          heading: 'Technologies',
          type: 'tags',
          tags: ['Blockchain', 'Smart Contracts', 'Python'],
        },
        {
          heading: 'My Role',
          type: 'text',
          content: 'Focused on backend processing, smart contract concepts, and secure data flow.',
        },
      ],
    },
    'children-game': {
      title: "Children's Game App – Details",
      subtitle: 'Educational Game Application',
      sections: [
        {
          heading: 'Overview',
          type: 'text',
          content: 'Developed an educational game application using C# and Python, focusing on interactive features and backend functionality.',
        },
        {
          heading: 'Key Features',
          type: 'list',
          items: [
            'Interactive educational gameplay',
            'Game logic and user interaction',
            'Backend functionality and data handling',
            'Cross-language integration with C# and Python',
          ],
        },
        {
          heading: 'Technologies',
          type: 'tags',
          tags: ['C#', 'Python', 'Game Development'],
        },
        {
          heading: 'My Role',
          type: 'text',
          content: 'Built game logic, interactive features, and backend-related functionality.',
        },
      ],
    },
  };

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Header scroll state ── */
  function handleHeaderScroll() {
    header.classList.toggle('scrolled', window.scrollY > 30);
  }

  /* ── Active nav link ── */
  function setActiveNavLink() {
    const scrollPos = window.scrollY + header.offsetHeight + 120;
    let currentSection = '';

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentSection}`);
    });
  }

  /* ── Smooth scroll ── */
  navLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        window.scrollTo({
          top: target.offsetTop - header.offsetHeight,
          behavior: 'smooth',
        });
      }
      closeMobileNav();
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    if (anchor.classList.contains('nav-link')) return;
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href.length > 1) {
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          window.scrollTo({
            top: target.offsetTop - header.offsetHeight,
            behavior: 'smooth',
          });
        }
      }
    });
  });

  /* ── Mobile nav ── */
  function closeMobileNav() {
    navMenu.classList.remove('open');
    navToggle.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
  }

  navToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    navToggle.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
  });

  document.addEventListener('click', (e) => {
    if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
      closeMobileNav();
    }
  });

  /* ── Fade-in on scroll ── */
  const fadeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 80);
          fadeObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -50px 0px' }
  );

  fadeElements.forEach((el) => fadeObserver.observe(el));

  /* ── 3D Card Tilt ── */
  function initTilt() {
    if (prefersReducedMotion || window.innerWidth < 768) return;

    tiltCards.forEach((card) => {
      let rafId = null;

      card.addEventListener('mousemove', (e) => {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(() => {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;
          const rotateX = ((y - centerY) / centerY) * -6;
          const rotateY = ((x - centerX) / centerX) * 6;

          card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(8px)`;
          card.style.boxShadow = `${rotateY * 2}px ${-rotateX * 2 + 16}px 48px rgba(124, 107, 196, 0.15)`;
        });
      });

      card.addEventListener('mouseleave', () => {
        if (rafId) cancelAnimationFrame(rafId);
        card.style.transform = '';
        card.style.boxShadow = '';
      });
    });
  }

  initTilt();

  /* ── Hero orb parallax ── */
  function initOrbParallax() {
    if (prefersReducedMotion) return;

    const orbs = document.querySelectorAll('.orb');
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 2;
      const y = (e.clientY / window.innerHeight - 0.5) * 2;

      orbs.forEach((orb, i) => {
        const depth = (i + 1) * 8;
        orb.style.transform = `translate(${x * depth}px, ${y * depth}px)`;
      });
    });
  }

  initOrbParallax();

  /* ── Floating particles ── */
  function initParticles() {
    if (!particlesCanvas || prefersReducedMotion) return;

    const ctx = particlesCanvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
      particlesCanvas.width = window.innerWidth;
      particlesCanvas.height = window.innerHeight;
    }

    function createParticles() {
      const count = Math.min(60, Math.floor(window.innerWidth / 25));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * particlesCanvas.width,
        y: Math.random() * particlesCanvas.height,
        radius: Math.random() * 2 + 0.5,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        opacity: Math.random() * 0.35 + 0.1,
        color: ['#a594e8', '#8ec5e8', '#72d4c4', '#e8d4c0'][Math.floor(Math.random() * 4)],
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, particlesCanvas.width, particlesCanvas.height);

      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.opacity;
        ctx.fill();

        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x < 0) p.x = particlesCanvas.width;
        if (p.x > particlesCanvas.width) p.x = 0;
        if (p.y < 0) p.y = particlesCanvas.height;
        if (p.y > particlesCanvas.height) p.y = 0;
      });

      ctx.globalAlpha = 1;
      animationId = requestAnimationFrame(draw);
    }

    resize();
    createParticles();
    draw();

    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });

    return () => cancelAnimationFrame(animationId);
  }

  initParticles();

  /* ── Project Details Modal ── */
  function renderModalSection(section) {
    const wrapper = document.createElement('div');
    wrapper.className = 'modal-section';

    const heading = document.createElement('h3');
    heading.textContent = section.heading;
    wrapper.appendChild(heading);

    if (section.type === 'text') {
      const p = document.createElement('p');
      p.textContent = section.content;
      wrapper.appendChild(p);
    } else if (section.type === 'list') {
      const ul = document.createElement('ul');
      section.items.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
      });
      wrapper.appendChild(ul);
    } else if (section.type === 'tags') {
      const tags = document.createElement('div');
      tags.className = 'tech-tags';
      section.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.textContent = tag;
        tags.appendChild(span);
      });
      wrapper.appendChild(tags);
    }

    return wrapper;
  }

  function openProjectModal(projectId) {
    const project = projectDetails[projectId];
    if (!project) return;

    modalTitle.textContent = project.title;
    modalSubtitle.textContent = project.subtitle;
    modalBody.innerHTML = '';
    project.sections.forEach((section) => {
      modalBody.appendChild(renderModalSection(section));
    });

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  viewDetailsBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectModal(btn.dataset.project);
    });
  });

  modalClose.addEventListener('click', closeModal);

  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  /* ── Scroll listeners ── */
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(() => {
        handleHeaderScroll();
        setActiveNavLink();
        ticking = false;
      });
      ticking = true;
    }
  });

  handleHeaderScroll();
  setActiveNavLink();
});
