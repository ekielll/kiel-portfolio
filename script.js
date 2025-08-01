document.addEventListener('DOMContentLoaded', function () {
  // --- Mobile menu toggle ---
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileMenu = document.querySelector('.mobile-menu');
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // --- Typewriter effect ---
  const typewriterElement = document.getElementById('typewriter-text');
  if (typewriterElement) {
    const text = "A Full-Stack Developer specializing in creating modern, responsive, and user-friendly web applications.";
    let i = 0;
    function type() {
      if (i < text.length) {
        typewriterElement.innerHTML += text.charAt(i);
        i++;
        setTimeout(type, 50);
      }
    }
    type();
  }

  // --- Contact Button ---
  const contactBtn = document.querySelector('.contact-btn');
  if (contactBtn) {
    contactBtn.addEventListener('click', function(e) {
      e.preventDefault();
      
      // Scroll to contact section immediately
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // --- Skill Transition Animation ---
  const skillTransitionContainer = document.querySelector('.skill-transition-container');
  if (skillTransitionContainer) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      {
        threshold: 0.3,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    observer.observe(skillTransitionContainer);
  }

  // --- Navigation indicator ---
  const navLinks = document.querySelectorAll('.nav-container .nav-link');
  const navIndicator = document.querySelector('.nav-indicator');
  const navContainer = document.querySelector('.nav-container');
  const sections = document.querySelectorAll('section[id]');

  if (navLinks.length > 0 && navIndicator && navContainer) {
    // Progress-bar style indicator
    const moveIndicatorProgress = (element) => {
      const firstLink = navLinks[0];
      const lastLink = element;
      const containerRect = navContainer.getBoundingClientRect();
      const firstRect = firstLink.getBoundingClientRect();
      const lastRect = lastLink.getBoundingClientRect();

      const left = firstRect.left - containerRect.left;
      const width = (lastRect.left + lastRect.width) - firstRect.left;

      navIndicator.style.left = `${left}px`;
      navIndicator.style.width = `${width}px`;
    };

    // Function to determine which section is currently in view
    const getCurrentSection = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          return section.id;
        }
      }
      return 'home';
    };

    // Function to update active navigation link
    const updateActiveNavLink = () => {
      const currentSectionId = getCurrentSection();
      navLinks.forEach(link => {
        if (link.getAttribute('data-section') === currentSectionId) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
      const activeLink = document.querySelector(`[data-section="${currentSectionId}"]`);
      if (activeLink) {
        moveIndicatorProgress(activeLink);
      }
    };

    // Hover effects (show progress up to hovered link)
    navLinks.forEach(link => {
      link.addEventListener('mouseenter', (e) => moveIndicatorProgress(e.target));
    });

    navContainer.addEventListener('mouseleave', () => {
      updateActiveNavLink();
    });

    // Update indicator on scroll
    window.addEventListener('scroll', () => {
      if (!window.scrollTimeout) {
        window.scrollTimeout = setTimeout(() => {
          updateActiveNavLink();
          window.scrollTimeout = null;
        }, 100);
      }
    });

    // Set initial position for the indicator on the current section
    setTimeout(() => {
      updateActiveNavLink();
    }, 200);
  }
});