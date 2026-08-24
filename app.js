// Premium Instagram Influencer Data Collector Script
// Handles state, events, validations, local storage.

// App State
let influencers = [];

// DOM Elements
let form, inputs, successBanner;

const INSTAGRAM_LOGO_AVATAR = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDAgMTAwIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCI+PGRlZnM+PGxpbmVhckdyYWRpZW50IGlkPSJpbnN0YUdyYWQiIHgxPSIwJSIgeTE9IjEwMCUiIHgyPSIxMDAlIiB5Mj0iMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0b3AtY29sb3I9IiNmMDk0MzMiLz48c3RvcCBvZmZzZXQ9IjI1JSIgc3RvcC1jb2xvcj0iI2U2NjgzYyIvPjxzdG9wIG9mZnNldD0iNTAlIiBzdG9wLWNvbG9yPSIjZGMyNzQzIi8+PHN0b3Agb2Zmc2V0PSI3NSUiIHN0b3AtY29sb3I9IiNjYzIzNjYiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNiYzE4ODgiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgZmlsbD0idXJsKCNpbnN0YUdyYWQpIi8+PHBhdGggZD0iTTUwIDI4YzcuMTYgMCA4IC4wMyAxMC44My4xNiAyLjYyLjEyIDQgLjU1IDUgMWE4LjMgOC4zIDAgMCAxIDQuNzggNC43OGMuNDEuOTMuODQgMi4zMy45NSA1IC4xMyAyLjgyLjE2IDMuNjYuMTYgMTAuODNzMCA4LS4xNiAxMC44M2MtLjExIDIuNjItLjU0IDQtLjk1IDVhOC4zIDguMyAwIDAgMS00Ljc4IDQuNzhjLS45My40MS0yLjMzLjg0LTUgLjk1LTIuODIgLjEzLTMuNjYuMTYtMTAuODMuMTZzLTggMC0xMC44My0uMTZjLTIuNjItLjExLTQtLjU0LTUtLjk1YTguMyA4LjMgMCAwIDEtNC43OC00Ljc4Yy0uNDEtLjkzLS44NC0yLjMzLS45NS01LS4xMy0yLjgyLS4xNi0zLjY2LS4xNi0xMC44M3MwIDgtLjE2LTEwLjgzYy4xMS0yLjYyLjU0LTQgLjk1LTVhOC4zIDguMyAwIDAgMSA0Ljc4LTQuNzhjLjkzLS40MSAyLjMzLS44NCA1LS45NSAyLjgyLS4xMyAzLjY2LS4xNiAxMC44My0uMTZtMC00Yy03LjI4IDAtOC4yLjAzLTExLjA2LjE2LTIuODYuMTMtNC44MS41OC02LjUyIDEuMjVhMTIuMyAxMi4zIDAgMCAwLTcuODkgNy44OWMtLjY3IDEuNzEtMS4xMiAzLjY2LTEuMjUgNi41MkMyMy4xNCA0MS44IDIzLjExIDQyLjcyIDIzLjExIDUwczAgOC4yLjE2IDExLjA2Yy4xMyAyLjg2LjU4IDQuODEgMS4yNSA2LjUyYTEyLjMgMTIuMyAwIDAgMCA3Ljg5IDcuODljMS43MS42NyAzLjY2IDEuMTIgNi41MiAxLjI1IDIuODYuMTMgMy43OC4xNiAxMS4wNi4xNnM4LjItLjAzIDExLjA2LS4xNmMyLjg2LS4xMyA0LjgxLS41OCA2LjUyLTEuMjVhMTIuMyAxMi4zIDAgMCAwIDcuODktNy44OWMuNjctMS43MSAxLjEyLTMuNjYgMS4yNS02LjUyLjEzLTIuODYuMTYtMy43OC4xNi0xMS4wNnMwLTguMi0uMTYtMTEuMDZjLS4xMy0yLjg2LS41OC00LjgxLTEuMjUtNi41MmExMi4zIDEyLjMgMCAwIDAtNy44OS03Ljg5Yy0xLjcxLS42Ny0zLjY2LS4xMi02LjUyLTEuMjVDNTguMiAyNC4xNCA1Ny4yOCAyNC4xMSA1MCAyNC4xMXoiIGZpbGw9IiNmZmZmZmYiLz48cGF0aCBkPSJNNTAgMzYuNjlBMTMuMzEgMTMuMzEgMCAxIDAgNjMuMzEgNTAgMTMuMyAxMy4zIDAgMCAwIDUwIDM2LjY5em0wIDIyLjYyQTkuMzEgOS4zMSAwIDEgMSA1OS4zMSA1MCA5LjMyIDkuMzIgMCAwIDEgNTAgNTkuMzF6IiBmaWxsPSIjZmZmZmZmIi8+PGNpcmNsZSBjeD0iNjMuOSIgY3k9IjM2LjEiIHI9IjMuMTEiIGZpbGw9IiNmZmZmZmYiLz48L3N2Zz4=";

// Helper: Generate custom handle from name
function generateHandle(name) {
  return name.toLowerCase().trim().replace(/[^a-z0-9_.]/g, '_').substring(0, 18) || 'influencer';
}

// Helper: Extract Instagram username from URL or handle
function extractUsername(urlOrHandle) {
  let clean = urlOrHandle.trim();
  if (!clean) return "";
  
  // Remove query parameters if present
  clean = clean.split('?')[0];
  
  // Check if it's a URL
  if (clean.includes('instagram.com/')) {
    const parts = clean.split('instagram.com/');
    if (parts.length > 1) {
      const segment = parts[1].replace(/\/$/, ""); // remove trailing slash
      return segment.split('/')[0];
    }
  }
  
  // Check if it starts with @
  if (clean.startsWith('@')) {
    return clean.substring(1);
  }
  
  return clean.replace(/\/$/, "");
}

// Load Data from LocalStorage
function loadData() {
  const stored = localStorage.getItem('influencers_data_v3');
  if (stored) {
    influencers = JSON.parse(stored);
  } else {
    influencers = [];
    saveData();
  }
}

// Save Data to LocalStorage
function saveData() {
  localStorage.setItem('influencers_data_v3', JSON.stringify(influencers));
}

// Error handling validation functions
function showInputError(input, message) {
  const group = input.closest('.form-group');
  const errorEl = group.querySelector('.error-msg');
  
  if (input.type === 'hidden' && group.querySelector('.custom-select-trigger')) {
    group.querySelector('.custom-select-trigger').classList.add('invalid');
  } else {
    input.classList.add('invalid');
  }
  
  if (errorEl) {
    errorEl.textContent = message;
    errorEl.classList.add('visible');
  }
}

function clearInputErrors() {
  inputs.forEach(input => {
    input.classList.remove('invalid');
    const group = input.closest('.form-group');
    if (group) {
      const errorEl = group.querySelector('.error-msg');
      if (errorEl) {
        errorEl.classList.remove('visible');
        errorEl.textContent = '';
      }
    }
  });
  
  const trigger = document.querySelector('.custom-select-trigger');
  if (trigger) {
    trigger.classList.remove('invalid');
  }
}

// Form Validation logic
function validateForm() {
  clearInputErrors();
  let isValid = true;

  const nameVal = document.getElementById('name').value.trim();
  const locationVal = document.getElementById('location').value.trim();
  const instagramLinkVal = document.getElementById('instagramLink').value.trim();
  const phoneVal = document.getElementById('phone').value.trim();
  const followersVal = document.getElementById('followers').value.trim();
  const nicheVal = document.getElementById('niche').value;
  const minRateVal = document.getElementById('minRate').value.trim();
  const maxRateVal = document.getElementById('maxRate').value.trim();

  // Validate Location
  if (!locationVal) {
    showInputError(document.getElementById('location'), "Location is required.");
    isValid = false;
  } else if (locationVal.length < 2) {
    showInputError(document.getElementById('location'), "Location must be at least 2 characters.");
    isValid = false;
  }

  // Validate Instagram Link
  if (!instagramLinkVal) {
    showInputError(document.getElementById('instagramLink'), "Instagram profile link is required.");
    isValid = false;
  } else if (!instagramLinkVal.toLowerCase().includes('instagram.com/')) {
    showInputError(document.getElementById('instagramLink'), "Enter a valid Instagram profile link (e.g. instagram.com/username).");
    isValid = false;
  }

  // Validate Phone
  const phoneRegex = /^\+?[0-9\s\-()]{7,18}$/;
  if (!phoneVal) {
    showInputError(document.getElementById('phone'), "Phone number is required.");
    isValid = false;
  } else if (!phoneRegex.test(phoneVal)) {
    showInputError(document.getElementById('phone'), "Enter a valid phone number (e.g. +91 98765 43210).");
    isValid = false;
  }

  // Validate Name
  if (!nameVal) {
    showInputError(document.getElementById('name'), "Name is required.");
    isValid = false;
  } else if (nameVal.length < 2) {
    showInputError(document.getElementById('name'), "Name must be at least 2 characters.");
    isValid = false;
  }

  // Validate Niche Category select
  if (!nicheVal) {
    showInputError(document.getElementById('niche'), "Niche category is required.");
    isValid = false;
  }

  // Validate Followers count
  const followersNum = Number(followersVal);
  if (!followersVal) {
    showInputError(document.getElementById('followers'), "Followers count is required.");
    isValid = false;
  } else if (isNaN(followersNum) || followersNum < 0 || !Number.isInteger(followersNum)) {
    showInputError(document.getElementById('followers'), "Followers must be a positive integer.");
    isValid = false;
  }

  // Validate Minimum Rate
  const minRateNum = Number(minRateVal);
  if (!minRateVal) {
    showInputError(document.getElementById('minRate'), "Minimum rate is required.");
    isValid = false;
  } else if (isNaN(minRateNum) || minRateNum < 0) {
    showInputError(document.getElementById('minRate'), "Rate must be a positive number.");
    isValid = false;
  }

  // Validate Maximum Rate
  const maxRateNum = Number(maxRateVal);
  if (!maxRateVal) {
    showInputError(document.getElementById('maxRate'), "Maximum rate is required.");
    isValid = false;
  } else if (isNaN(maxRateNum) || maxRateNum < 0) {
    showInputError(document.getElementById('maxRate'), "Rate must be a positive number.");
    isValid = false;
  } else if (maxRateNum < minRateNum) {
    showInputError(document.getElementById('maxRate'), "Maximum rate must be greater than or equal to minimum rate.");
    isValid = false;
  }

  return isValid;
}

// Reset Form fields
function resetForm() {
  form.reset();
  clearInputErrors();
  
  // Reset Niche custom select state
  const triggerText = document.querySelector('.custom-select-trigger .trigger-text');
  const hiddenInput = document.getElementById('niche');
  const options = document.querySelectorAll('.custom-option');
  if (triggerText && hiddenInput) {
    hiddenInput.value = "";
    triggerText.textContent = "Select Niche Category";
    triggerText.style.color = "var(--text-muted)";
  }
  if (options) {
    options.forEach(o => o.classList.remove('selected'));
  }
  
  // Reset live preview to default placeholder state
  const profileImg = document.getElementById('profile-preview-img');
  const profileName = document.getElementById('profile-preview-name');
  const profileHandle = document.getElementById('profile-preview-handle');
  if (profileImg) {
    profileImg.src = INSTAGRAM_LOGO_AVATAR;
  }
  if (profileName) {
    profileName.textContent = "New Creator";
  }
  if (profileHandle) {
    profileHandle.textContent = "@username";
  }
}

// Init Setup on DOM Content Loaded
document.addEventListener('DOMContentLoaded', () => {
  // Bind DOM elements
  form = document.getElementById('influencer-form');
  inputs = document.querySelectorAll('.form-input');
  successBanner = document.getElementById('success-banner');
  
  // Load Data
  loadData();

  // Hero CTA button events
  const heroCtaRegister = document.getElementById('hero-cta-register');

  if (heroCtaRegister) {
    heroCtaRegister.addEventListener('click', () => {
      const viewPanel = document.getElementById('register-view');
      if (viewPanel) {
        viewPanel.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  // Live preview updates
  const nameInput = document.getElementById('name');
  const instagramLinkInput = document.getElementById('instagramLink');
  const profileImg = document.getElementById('profile-preview-img');
  const profileName = document.getElementById('profile-preview-name');
  const profileHandle = document.getElementById('profile-preview-handle');
  const avatarFileInput = document.getElementById('avatar-file-input');

  if (nameInput && profileName) {
    nameInput.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      profileName.textContent = val || "New Creator";
    });
  }

  if (avatarFileInput && profileImg) {
    avatarFileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (file) {
        // Compress avatar image using canvas to ensure payload stays small (< 15KB)
        const reader = new FileReader();
        reader.onload = function(event) {
          const img = new Image();
          img.onload = function() {
            const canvas = document.createElement('canvas');
            const maxDim = 150;
            let width = img.width;
            let height = img.height;
            if (width > height) {
              if (width > maxDim) {
                height = Math.round((height * maxDim) / width);
                width = maxDim;
              }
            } else {
              if (height > maxDim) {
                width = Math.round((width * maxDim) / height);
                height = maxDim;
              }
            }
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            profileImg.src = canvas.toDataURL('image/jpeg', 0.7);
          };
          img.src = event.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  if (profileImg) {
    profileImg.addEventListener('error', function() {
      profileImg.src = INSTAGRAM_LOGO_AVATAR;
    });
  }

  if (instagramLinkInput && profileHandle) {
    instagramLinkInput.addEventListener('input', (e) => {
      const val = e.target.value.trim();
      const username = extractUsername(val);
      if (username) {
        profileHandle.textContent = `@${username}`;
      } else {
        profileHandle.textContent = "@username";
      }
    });
  }

  // Form submission handling
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      
      if (!validateForm()) {
        return;
      }
      
      // Form is valid - build new influencer object
      const name = document.getElementById('name').value.trim();
      const location = document.getElementById('location').value.trim();
      const instagramLink = document.getElementById('instagramLink').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const followers = parseInt(document.getElementById('followers').value.trim(), 10);
      const niche = document.getElementById('niche').value;
      const minRate = parseFloat(document.getElementById('minRate').value.trim());
      const maxRate = parseFloat(document.getElementById('maxRate').value.trim());
      
      let avatarBase64 = "";
      const profileImg = document.getElementById('profile-preview-img');
      if (profileImg && profileImg.src && !profileImg.src.startsWith('data:image/svg+xml')) {
        avatarBase64 = profileImg.src;
        // Truncate if avatar string is still unusually large
        if (avatarBase64.length > 30000) {
          avatarBase64 = avatarBase64.substring(0, 30000);
        }
      }

      // Extract raw handle
      const rawHandle = instagramLink ? `@${extractUsername(instagramLink)}` : `@${generateHandle(name)}`;
      
      const newInfluencer = {
        id: 'inf-' + Date.now(),
        name,
        handle: rawHandle,
        instagramLink,
        phone,
        location,
        followers,
        niche,
        minRate,
        maxRate,
        avatar: avatarBase64
      };

      // Instantly save to local array & localStorage cache for responsiveness
      influencers.unshift(newInfluencer);
      saveData();

      // Show loader state on submit button
      const submitBtn = form.querySelector('.btn-submit');
      const submitText = submitBtn ? submitBtn.querySelector('span') : null;
      const submitIcon = submitBtn ? submitBtn.querySelector('i') : null;
      
      let originalText = "Submit Influencer Data";
      if (submitText) originalText = submitText.textContent;

      if (submitBtn) {
        submitBtn.disabled = true;
        if (submitText) submitText.textContent = "Registering...";
        if (submitIcon) {
          submitIcon.className = "fas fa-spinner fa-spin";
        }
      }

      // Trigger WhatsApp redirection with pre-filled details (executed synchronously to bypass popup blocker)
      const waMessage = `*New Creator Registration* 🚀\n\n` +
        `*Name:* ${newInfluencer.name}\n` +
        `*Instagram:* ${newInfluencer.instagramLink}\n` +
        `*Handle:* ${newInfluencer.handle}\n` +
        `*Niche:* ${newInfluencer.niche}\n` +
        `*Location:* ${newInfluencer.location}\n` +
        `*Followers:* ${newInfluencer.followers.toLocaleString()}\n` +
        `*Rates:* ₹${newInfluencer.minRate.toLocaleString()} - ₹${newInfluencer.maxRate.toLocaleString()}\n` +
        `*Phone:* ${newInfluencer.phone}`;
      
      const waUrl = `https://wa.me/917012452855?text=${encodeURIComponent(waMessage)}`;
      window.open(waUrl, '_blank');

      const API_URL = "https://script.google.com/macros/s/AKfycbxj0L9zQss380b4eBVi-o9S0rEkSAPAvly4b0TM4gt1O0iA2d32STl7LdpW4FfymWP5/exec";

      fetch(API_URL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain"
        },
        body: JSON.stringify(newInfluencer)
      })
      .then(() => {
        showSuccess();
      })
      .catch(err => {
        console.error("Google Sheets API error:", err);
        showSuccess();
      })
      .finally(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          if (submitText) submitText.textContent = originalText;
          if (submitIcon) {
            submitIcon.className = "fas fa-arrow-right";
          }
        }
        resetForm();
      });

      function saveOffline() {
        // Fallback: Add to local array and update localstorage
        influencers.unshift(newInfluencer);
        saveData();
        showSuccess();
      }

      function showSuccess() {
        if (successBanner) {
          successBanner.style.display = 'flex';
          // Auto hide success banner after 4 seconds
          setTimeout(() => {
            successBanner.style.display = 'none';
          }, 4000);
        }
      }
    });
  }

  // Benefits Carousel Logic
  const track = document.querySelector('.carousel-track');
  const slides = document.querySelectorAll('.carousel-slide');
  const indicators = document.querySelectorAll('.carousel-indicators .indicator');
  const prevBtn = document.querySelector('.carousel-control.prev');
  const nextBtn = document.querySelector('.carousel-control.next');
  let currentSlide = 0;
  let slideInterval;

  function showSlide(index) {
    if (slides.length === 0 || !track) return;
    
    slides[currentSlide].classList.remove('active');
    indicators[currentSlide].classList.remove('active');
    
    currentSlide = (index + slides.length) % slides.length;
    
    slides[currentSlide].classList.add('active');
    indicators[currentSlide].classList.add('active');
    
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoplay() {
    slideInterval = setInterval(nextSlide, 5000);
  }

  function stopAutoplay() {
    clearInterval(slideInterval);
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      prevSlide();
      stopAutoplay();
      startAutoplay();
    });
    
    nextBtn.addEventListener('click', () => {
      nextSlide();
      stopAutoplay();
      startAutoplay();
    });
  }

  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      showSlide(index);
      stopAutoplay();
      startAutoplay();
    });
  });

  // Touch Swipe Support for Mobile
  const carouselContainer = document.querySelector('.benefits-carousel-container');
  let startX = 0;
  let endX = 0;

  if (carouselContainer) {
    carouselContainer.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    carouselContainer.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      handleSwipe();
    }, { passive: true });
    
    carouselContainer.addEventListener('mouseenter', stopAutoplay);
    carouselContainer.addEventListener('mouseleave', startAutoplay);
  }

  function handleSwipe() {
    const threshold = 40;
    if (startX - endX > threshold) {
      nextSlide();
      stopAutoplay();
      startAutoplay();
    } else if (endX - startX > threshold) {
      prevSlide();
      stopAutoplay();
      startAutoplay();
    }
  }

  // Custom Select Dropdown Logic
  const selectWrapper = document.querySelector('.custom-select-wrapper');
  const selectTrigger = document.querySelector('.custom-select-trigger');
  const triggerText = document.querySelector('.custom-select-trigger .trigger-text');
  const hiddenInput = document.getElementById('niche');
  const customOptions = document.querySelectorAll('.custom-option');

  if (selectTrigger && selectWrapper && hiddenInput) {
    // Open/Close dropdown
    selectTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      selectWrapper.classList.toggle('open');
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!selectWrapper.contains(e.target)) {
        selectWrapper.classList.remove('open');
      }
    });

    // Handle Keyboard navigation
    selectTrigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        selectWrapper.classList.add('open');
      }
      if (e.key === 'Escape') {
        selectWrapper.classList.remove('open');
      }
    });

    // Option Selection
    customOptions.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        
        // Remove selected class from other options
        customOptions.forEach(o => o.classList.remove('selected'));
        
        // Add selected class to this option
        opt.classList.add('selected');
        
        // Update value & trigger text
        const val = opt.dataset.value;
        const text = opt.textContent.trim();
        hiddenInput.value = val;
        triggerText.textContent = text;
        triggerText.style.color = 'var(--text-primary)';
        
        // Close dropdown
        selectWrapper.classList.remove('open');
        
        // Clear validation errors for niche if select was valid
        const errorMsg = selectWrapper.closest('.form-group').querySelector('.error-msg');
        if (errorMsg) {
          errorMsg.classList.remove('visible');
          errorMsg.textContent = '';
        }
        selectTrigger.classList.remove('invalid');
      });
    });
  }

  // Navigation Header Scroll Logic
  const headerEl = document.getElementById('app-header');

  // Sticky header background blur effect on scroll
  if (headerEl) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 30) {
        headerEl.classList.add('scrolled');
      } else {
        headerEl.classList.remove('scrolled');
      }
    });
  }

  // Modal Dialog Logic (Privacy Policy & Terms of Service)
  const privacyTriggers = document.querySelectorAll('.modal-trigger-privacy');
  const termsTriggers = document.querySelectorAll('.modal-trigger-terms');
  const privacyModal = document.getElementById('privacy-modal');
  const termsModal = document.getElementById('terms-modal');
  const closeButtons = document.querySelectorAll('[data-close-modal]');

  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  privacyTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(privacyModal);
    });
  });

  termsTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(termsModal);
    });
  });

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modalId = btn.getAttribute('data-close-modal');
      const targetModal = document.getElementById(modalId);
      closeModal(targetModal);
    });
  });

  // Close modals when clicking backdrop
  [privacyModal, termsModal].forEach(modal => {
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeModal(modal);
        }
      });
    }
  });

  // Close modals on Escape key press
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(privacyModal);
      closeModal(termsModal);
    }
  });

  startAutoplay();
});
