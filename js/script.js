document.addEventListener('DOMContentLoaded', () => {
  console.log('HTML Odyssey client initialization started.');

  // === Native Dialog Modal Controls ===
  const dialog = document.getElementById('odyssey-dialog');
  const openDialogBtn = document.getElementById('open-dialog-btn');
  const closeDialogBtn = document.getElementById('close-dialog-btn');
  const confirmDialogBtn = document.getElementById('confirm-dialog-btn');

  if (dialog && openDialogBtn) {
    openDialogBtn.addEventListener('click', () => {
      dialog.showModal();
    });
  }

  if (dialog && closeDialogBtn) {
    closeDialogBtn.addEventListener('click', () => {
      dialog.close();
    });
  }

  if (dialog && confirmDialogBtn) {
    confirmDialogBtn.addEventListener('click', () => {
      dialog.close();
    });
  }

  // === Live Sandbox Compiler ===
  const sandboxTextarea = document.getElementById('sandbox-textarea');
  const sandboxIframe = document.getElementById('sandbox-iframe');
  const clearSandboxBtn = document.getElementById('clear-sandbox-btn');

  function compileSandbox() {
    if (sandboxTextarea && sandboxIframe) {
      const htmlCode = sandboxTextarea.value;
      sandboxIframe.srcdoc = htmlCode;
    }
  }

  if (sandboxTextarea) {
    // Initial compile
    compileSandbox();

    // Re-compile on user input
    sandboxTextarea.addEventListener('input', compileSandbox);
  }

  if (clearSandboxBtn && sandboxTextarea) {
    clearSandboxBtn.addEventListener('click', () => {
      sandboxTextarea.value = '';
      compileSandbox();
      sandboxTextarea.focus();
    });
  }

  // === Range Slider Experience Indicator ===
  const experienceInput = document.getElementById('experience');
  const rangeValDisplay = document.getElementById('range-val');

  if (experienceInput && rangeValDisplay) {
    experienceInput.addEventListener('input', (e) => {
      rangeValDisplay.textContent = e.target.value;
    });
  }

  // === Intersection Observer for Active Nav Highlighting ===
  const sections = document.querySelectorAll('main > section');
  const headerLinks = document.querySelectorAll('nav a.nav-link');
  const sidebarLinks = document.querySelectorAll('.sidebar-link');

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px', // Trigger when section is in middle of viewport
    threshold: 0
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        
        // Update Header Links
        headerLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });

        // Update Sidebar Links
        sidebarLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => {
    observer.observe(section);
  });
});
