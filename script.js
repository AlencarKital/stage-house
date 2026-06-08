/* 
  Stage House - Interactivity & Logic
  Author: Antigravity AI
*/

document.addEventListener('DOMContentLoaded', () => {
  
  // -------------------------------------------------------
  // 1. HEADER SCROLL EFFECT (SHRINK)
  // -------------------------------------------------------
  const header = document.getElementById('header');
  const scrollThreshold = 50;

  const handleHeaderScroll = () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('shrink');
    } else {
      header.classList.remove('shrink');
    }
  };

  window.addEventListener('scroll', handleHeaderScroll);
  // Initial check in case page starts scrolled
  handleHeaderScroll();

  // -------------------------------------------------------
  // 2. MOBILE MENU NAVIGATION
  // -------------------------------------------------------
  const navToggle = document.querySelector('.mobile-nav-toggle');
  const primaryNav = document.getElementById('primary-navigation');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpened = navToggle.getAttribute('aria-expanded') === 'true';
      
      navToggle.setAttribute('aria-expanded', !isOpened);
      primaryNav.classList.toggle('open');
      
      // Prevent background scrolling when menu is open
      document.body.style.overflow = !isOpened ? 'hidden' : '';
    });

    // Close menu when clicking on a link
    const navLinks = primaryNav.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.setAttribute('aria-expanded', 'false');
        primaryNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // -------------------------------------------------------
  // 3. INTERACTIVE BEFORE & AFTER SLIDER
  // -------------------------------------------------------
  const initBeforeAfterSliders = () => {
    const sliders = document.querySelectorAll('.before-after-slider');
    
    sliders.forEach(slider => {
      const rangeInput = slider.querySelector('.slider-range-input');
      
      // Set initial value to 50%
      slider.style.setProperty('--clip-pos', '50%');
      
      rangeInput.addEventListener('input', (e) => {
        const value = e.target.value;
        slider.style.setProperty('--clip-pos', `${value}%`);
      });
    });
  };
  
  initBeforeAfterSliders();

  // -------------------------------------------------------
  // 4. DIALOG / MODAL CONTROLLER ("Solicitar Orçamento")
  // -------------------------------------------------------
  const budgetDialog = document.getElementById('budget-dialog');
  const openModalButtons = document.querySelectorAll('.open-quote-modal');
  const closeModalButtons = document.querySelectorAll('.close-quote-modal, .close-quote-modal-btn');
  const modalSubjectInput = document.getElementById('modal-subject-hidden');
  const modalMessageTextarea = document.getElementById('modal-message');

  if (budgetDialog) {
    // Open modal event
    openModalButtons.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Pre-fill subject if button had a specific service context
        const subject = e.currentTarget.getAttribute('data-subject');
        if (subject && modalSubjectInput) {
          modalSubjectInput.value = subject;
          if (modalMessageTextarea) {
            modalMessageTextarea.value = `Olá, gostaria de solicitar um orçamento para o serviço de "${subject}" em meu imóvel.`;
          }
        } else {
          if (modalSubjectInput) modalSubjectInput.value = "Geral";
          if (modalMessageTextarea) modalMessageTextarea.value = "";
        }
        
        budgetDialog.showModal();
        document.body.style.overflow = 'hidden'; // prevent page scroll background
      });
    });

    // Close modal event
    closeModalButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        budgetDialog.close();
      });
    });

    // Close dialog when dialog close event fires (handles Esc key too)
    budgetDialog.addEventListener('close', () => {
      document.body.style.overflow = '';
      // Reset dialog success screen to form screen when closing
      document.getElementById('modal-success').style.display = 'none';
      document.getElementById('modal-quote-form').style.display = 'flex';
    });

    // Close dialog when clicking on the backdrop area outside wrapper
    budgetDialog.addEventListener('click', (e) => {
      const dialogDimensions = budgetDialog.getBoundingClientRect();
      if (
        e.clientX < dialogDimensions.left ||
        e.clientX > dialogDimensions.right ||
        e.clientY < dialogDimensions.top ||
        e.clientY > dialogDimensions.bottom
      ) {
        budgetDialog.close();
      }
    });
  }

  // -------------------------------------------------------
  // 5. BRAZILIAN WHATSAPP/PHONE INPUT MASK
  // -------------------------------------------------------
  const phoneInputs = document.querySelectorAll('.phone-mask');

  const maskPhone = (value) => {
    let cleanValue = value.replace(/\D/g, '');
    
    // limit size
    if (cleanValue.length > 11) {
      cleanValue = cleanValue.substring(0, 11);
    }
    
    if (cleanValue.length === 0) return '';
    
    // Format: (XX) XXXXX-XXXX or (XX) XXXX-XXXX
    if (cleanValue.length <= 2) {
      return `(${cleanValue}`;
    } else if (cleanValue.length <= 6) {
      return `(${cleanValue.substring(0, 2)}) ${cleanValue.substring(2)}`;
    } else if (cleanValue.length <= 10) {
      return `(${cleanValue.substring(0, 2)}) ${cleanValue.substring(2, 6)}-${cleanValue.substring(6)}`;
    } else {
      return `(${cleanValue.substring(0, 2)}) ${cleanValue.substring(2, 7)}-${cleanValue.substring(7)}`;
    }
  };

  phoneInputs.forEach(input => {
    input.addEventListener('input', (e) => {
      const selectionStart = e.target.selectionStart;
      const lengthBefore = e.target.value.length;
      
      const maskedValue = maskPhone(e.target.value);
      e.target.value = maskedValue;
      
      // Adjust cursor position after inserting formatting characters
      const lengthAfter = maskedValue.length;
      let newCursorPos = selectionStart + (lengthAfter - lengthBefore);
      
      // Bound check
      if (newCursorPos < 0) newCursorPos = 0;
      if (newCursorPos > lengthAfter) newCursorPos = lengthAfter;
      
      e.target.setSelectionRange(newCursorPos, newCursorPos);
    });
  });

  // -------------------------------------------------------
  // 6. FORM SUBMISSION SIMULATION
  // -------------------------------------------------------
  
  // A. Contact Section Form
  const contactForm = document.getElementById('contact-form');
  const contactSuccess = document.getElementById('form-success');
  const resetFormBtn = document.querySelector('.reset-form-btn');

  if (contactForm && contactSuccess) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Loading State
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Enviando... <i class="fa-solid fa-circle-notch fa-spin" style="margin-left: 8px;"></i>';
      
      // Simulate API submit delay
      setTimeout(() => {
        // Reset button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        // Hide form and show success panels
        contactForm.style.display = 'none';
        contactSuccess.style.display = 'flex';
        
        // Reset fields
        contactForm.reset();
      }, 1500);
    });

    if (resetFormBtn) {
      resetFormBtn.addEventListener('click', () => {
        contactSuccess.style.display = 'none';
        contactForm.style.display = 'flex';
      });
    }
  }

  // B. Modal Quote Form
  const modalForm = document.getElementById('modal-quote-form');
  const modalSuccess = document.getElementById('modal-success');

  if (modalForm && modalSuccess) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Loading State
      const submitBtn = modalForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Enviando... <i class="fa-solid fa-circle-notch fa-spin" style="margin-left: 8px;"></i>';
      
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        
        modalForm.style.display = 'none';
        modalSuccess.style.display = 'flex';
        
        modalForm.reset();
      }, 1500);
    });
  }

  // -------------------------------------------------------
  // 7. SCROLL REVEAL ANIMATIONS (INTERSECTION OBSERVER)
  // -------------------------------------------------------
  const revealElements = document.querySelectorAll('.scroll-reveal');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Once animated, no need to track again
          observer.unobserve(entry.target);
        }
      });
    }, {
      root: null, // viewport
      threshold: 0.05,
      rootMargin: '0px 0px -40px 0px' // triggers slightly before entering view
    });

    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // -------------------------------------------------------
  // 7.5. INTERACTIVE SHOWCASE ACCORDION
  // -------------------------------------------------------
  const showcaseItems = document.querySelectorAll('.showcase-item');
  const showcaseImages = document.querySelectorAll('.showcase-img-item');

  const activateShowcaseIndex = (index) => {
    // Deactivate all items
    showcaseItems.forEach(item => item.classList.remove('active'));
    showcaseImages.forEach(img => img.classList.remove('active'));

    // Activate selected items
    const selectedItem = document.querySelector(`.showcase-item[data-index="${index}"]`);
    const selectedImg = document.querySelector(`.showcase-img-item[data-index="${index}"]`);

    if (selectedItem) selectedItem.classList.add('active');
    if (selectedImg) selectedImg.classList.add('active');
  };

  showcaseItems.forEach(item => {
    const index = item.getAttribute('data-index');

    // Hover (mouseenter) trigger for desktop
    item.addEventListener('mouseenter', () => {
      activateShowcaseIndex(index);
    });

    // Click trigger for mobile/tablets
    item.addEventListener('click', () => {
      activateShowcaseIndex(index);
    });
  });

  // -------------------------------------------------------
  // 8. ACTIVE NAVIGATION LINK ON SCROLL
  // -------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const highlightNav = () => {
    let scrollPos = window.scrollY + 120; // offset for sticky header

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav);
  highlightNav(); // run initially
});
