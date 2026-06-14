document.addEventListener('DOMContentLoaded', () => {
  // --- Navbar scroll state ---
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    const onScroll = () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // --- Scroll reveal for sections ---
  const revealTargets = document.querySelectorAll(
    '.glass-panel, .features-grid, .section:not(.glass-panel) > .section-title'
  );
  revealTargets.forEach((el) => el.classList.add('reveal'));

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    revealTargets.forEach((el) => revealObserver.observe(el));
  } else {
    revealTargets.forEach((el) => el.classList.add('visible'));
  }

  // --- Author Disclosure Toggle ---
  const toggleBtn = document.getElementById('toggle-authors');
  const anonText = document.getElementById('authors-anon');
  const disclosedBlock = document.getElementById('authors-disclosed');

  if (toggleBtn && anonText && disclosedBlock) {
    toggleBtn.addEventListener('click', () => {
      const isAnon = anonText.classList.toggle('hidden');
      disclosedBlock.classList.toggle('visible', isAnon);
      
      const span = toggleBtn.querySelector('span');
      if (isAnon) {
        span.textContent = 'Hide Author Information';
      } else {
        span.textContent = 'Show Author Information';
      }
    });
  }

  // --- Interactive Tab Switching for Videos ---
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(button => {
    button.addEventListener('click', () => {
      const targetTab = button.getAttribute('data-tab');

      // Update active button state
      tabButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      // Update active content state
      tabContents.forEach(content => {
        if (content.id === `tab-${targetTab}`) {
          content.classList.add('active');
          // Play all videos in the active tab
          const activeVideos = content.querySelectorAll('video');
          activeVideos.forEach(vid => {
            vid.currentTime = 0;
            vid.play().catch(err => console.log('Video play error on tab switch:', err));
          });
        } else {
          content.classList.remove('active');
          // Pause videos in inactive tabs to save resources
          const inactiveVideos = content.querySelectorAll('video');
          inactiveVideos.forEach(vid => vid.pause());
        }
      });
    });
  });

  // --- Copy BibTeX Citation ---
  const copyBtn = document.getElementById('btn-copy-bib');
  const bibtexContent = document.getElementById('bibtex-content');

  if (copyBtn && bibtexContent) {
    copyBtn.addEventListener('click', () => {
      const textToCopy = bibtexContent.textContent;
      
      navigator.clipboard.writeText(textToCopy).then(() => {
        // Success feedback state
        copyBtn.classList.add('success');
        const span = copyBtn.querySelector('span');
        const originalText = span.textContent;
        span.textContent = 'Copied!';
        
        // Save original SVG and replace it or keep it simple
        const originalSvg = copyBtn.querySelector('svg').innerHTML;
        copyBtn.querySelector('svg').innerHTML = '<polyline points="20 6 9 17 4 12"></polyline>'; // Checkmark icon

        setTimeout(() => {
          copyBtn.classList.remove('success');
          span.textContent = originalText;
          copyBtn.querySelector('svg').innerHTML = originalSvg;
        }, 2000);
      }).catch(err => {
        console.error('Failed to copy text: ', err);
      });
    });
  }

  // --- Scroll Tracking for Active Navbar Links ---
  const sections = document.querySelectorAll('section, header');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= (sectionTop - 150)) {
        current = section.getAttribute('id') || '';
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href').substring(1);
      if (href === current) {
        link.classList.add('active');
      }
    });
  });
});
