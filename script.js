document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================
     THEME TOGGLER
     ========================================== */
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  // Check LocalStorage for saved theme
  const savedTheme = localStorage.getItem('theme') || 'dark';
  if (savedTheme === 'light') {
    body.classList.add('light-theme');
    body.classList.remove('dark-theme');
  } else {
    body.classList.add('dark-theme');
    body.classList.remove('light-theme');
  }

  // Event listener for theme toggle button
  themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-theme')) {
      body.classList.replace('dark-theme', 'light-theme');
      localStorage.setItem('theme', 'light');
    } else {
      body.classList.replace('light-theme', 'dark-theme');
      localStorage.setItem('theme', 'dark');
    }
  });

  /* ==========================================
     MOBILE NAVIGATION DRAWER
     ========================================== */
  const menuBtn = document.getElementById('menu-btn');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  menuBtn.addEventListener('click', () => {
    menuBtn.classList.toggle('active');
    mobileNav.classList.toggle('open');
  });

  // Close mobile nav when clicking any link
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuBtn.classList.remove('active');
      mobileNav.classList.remove('open');
    });
  });

  /* ==========================================
     TYPEWRITER EFFECT
     ========================================== */
  const typewriterElement = document.getElementById('typewriter');
  const words = ["Frontend Developer", "Tech Enthusiast", "UI/UX Specialist", "Problem Solver"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingDelay = 120;

  function type() {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      typewriterElement.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingDelay = 50; // faster deleting
    } else {
      typewriterElement.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingDelay = 120; // normal typing speed
    }

    if (!isDeleting && charIndex === currentWord.length) {
      // Pause at full word
      typingDelay = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      // Move to next word
      wordIndex = (wordIndex + 1) % words.length;
      typingDelay = 500; // brief pause before typing next
    }

    setTimeout(type, typingDelay);
  }

  // Start typewriter if element exists
  if (typewriterElement) {
    type();
  }

  /* ==========================================
     SCROLL INDICATORS & ACTIVE LINKS
     ========================================== */
  const scrollProgress = document.getElementById('scroll-progress');
  const header = document.getElementById('header');
  const backToTop = document.getElementById('back-to-top');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // 1. Scroll Progress Bar
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (totalHeight > 0) {
      const progress = (window.scrollY / totalHeight) * 100;
      scrollProgress.style.width = `${progress}%`;
    }

    // 2. Shrink Header on Scroll
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // 3. Back-to-top visibility
    if (window.scrollY > 500) {
      backToTop.classList.add('show');
    } else {
      backToTop.classList.remove('show');
    }

    // 4. Highlight Nav Links on Scroll
    let currentActive = "";
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= (sectionTop - 150)) {
        currentActive = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentActive}`) {
        link.classList.add('active');
      }
    });
  });

  // Back to top scroll handler
  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  /* ==========================================
     SKILL BAR INITIALIZATION & ANIMATION ON SCROLL
     ========================================== */
  const skillFills = document.querySelectorAll('.skill-bar-fill');
  
  // Store initial target widths and reset to 0 for scroll triggers
  skillFills.forEach(fill => {
    const targetWidth = fill.style.width || '0%';
    fill.dataset.targetWidth = targetWidth;
    fill.style.width = '0%';
  });

  /* ==========================================
     INTERSECTION OBSERVER FOR REVEAL ANIMATIONS
     ========================================== */
  const revealElements = document.querySelectorAll('.reveal');
  
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Trigger skill bars inside this section if they exist
        const fills = entry.target.querySelectorAll('.skill-bar-fill');
        if (fills.length > 0) {
          fills.forEach(fill => {
            fill.style.width = fill.dataset.targetWidth;
          });
        }

        // Unobserve to run animation only once
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });

  /* ==========================================
     CONTACT FORM VALIDATION & INTERACTIVE STATE
     ========================================== */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const closeSuccessBtn = document.getElementById('success-close-btn');

  // Input fields
  const nameInput = document.getElementById('form-name');
  const emailInput = document.getElementById('form-email');
  const messageInput = document.getElementById('form-message');

  function validateEmail(email) {
    const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return re.test(String(email).toLowerCase());
  }

  function checkInput(input, condition, errorId) {
    const formGroup = input.parentElement;
    if (condition) {
      formGroup.classList.remove('invalid');
      return true;
    } else {
      formGroup.classList.add('invalid');
      return false;
    }
  }

  // Real-time validation listeners
  nameInput.addEventListener('input', () => {
    checkInput(nameInput, nameInput.value.trim().length >= 3);
  });

  emailInput.addEventListener('input', () => {
    checkInput(emailInput, validateEmail(emailInput.value.trim()));
  });

  messageInput.addEventListener('input', () => {
    checkInput(messageInput, messageInput.value.trim().length >= 10);
  });

  // Submit Handler
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Perform validation checks
    const isNameValid = checkInput(nameInput, nameInput.value.trim().length >= 3);
    const isEmailValid = checkInput(emailInput, validateEmail(emailInput.value.trim()));
    const isMessageValid = checkInput(messageInput, messageInput.value.trim().length >= 10);

    if (isNameValid && isEmailValid && isMessageValid) {
      // Form is valid - enter loading state
      contactForm.classList.add('loading');
      const submitBtn = contactForm.querySelector('.btn-submit');
      submitBtn.disabled = true;

      // Simulate API submit delay (1.5 seconds)
      setTimeout(() => {
        contactForm.classList.remove('loading');
        submitBtn.disabled = false;
        
        // Show success alert overlay
        formSuccess.classList.remove('hidden');
        
        // Clear all inputs
        contactForm.reset();
        
        // Reset floating labels (by triggering blur layout)
        document.querySelectorAll('.form-group').forEach(group => {
          group.classList.remove('invalid');
        });
      }, 1500);
    }
  });

  // Close Success Alert
  closeSuccessBtn.addEventListener('click', () => {
    formSuccess.classList.add('hidden');
  });
});
