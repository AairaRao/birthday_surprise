// Interactive elements for Eisha's website

function handleImageError(img, name) {
  const currentSrc = img.src;
  if (currentSrc.endsWith('.jpeg')) {
    img.src = `images/${name}.jpg`;
    img.onerror = function() { showPlaceholder(img); };
  } else {
    showPlaceholder(img);
  }
}

function showPlaceholder(img) {
  img.style.display = 'none';
  const placeholder = img.nextElementSibling;
  if (placeholder) placeholder.style.display = 'flex';
}

document.addEventListener('DOMContentLoaded', () => {
  const glassBoxes = document.querySelectorAll('.glass-box');
  const overlays = document.querySelectorAll('.fullscreen-overlay');
  const closeButtons = document.querySelectorAll('.close-panel');
  const cake = document.getElementById('cake');
  const confettiOverlay = document.getElementById('confetti');
  const birthdaySongBtn = document.getElementById('birthdaySongBtn');
  const birthdayCelebration = document.getElementById('birthdayCelebration');

  // Map targets to overlay IDs
  const targetToOverlay = {
    letter: 'letter-overlay',
    gallery: 'gallery-overlay',
    message: 'message-overlay'
  };

  // Open full-screen overlay when clicking a glass box
  glassBoxes.forEach(box => {
    box.addEventListener('click', () => {
      const target = box.dataset.target;
      const overlayId = targetToOverlay[target];
      const overlay = document.getElementById(overlayId);

      // Close any open overlays first
      overlays.forEach(o => o.classList.remove('active'));

      // Open the target overlay
      if (overlay) {
        overlay.classList.add('active');
      }
    });
  });

  // Close overlay when clicking close button
  closeButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const target = btn.dataset.close;
      const overlay = document.getElementById(`${target}-overlay`);
      if (overlay) overlay.classList.remove('active');
    });
  });

  // Close overlay when clicking on the overlay background (not the panel)
  overlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
      }
    });
  });

  // Cake click - confetti surprise!
  cake.addEventListener('click', () => {
    createConfetti();
    confettiOverlay.classList.add('active');
    setTimeout(() => {
      confettiOverlay.classList.remove('active');
      confettiOverlay.innerHTML = '';
    }, 3000);
  });

  // Birthday Song Button - full celebration!
  let birthdayAudio = null;
  let isSongPlaying = false;

  birthdaySongBtn.addEventListener('click', () => {
    // Don't restart if song is already playing
    if (isSongPlaying && birthdayAudio && !birthdayAudio.paused) {
      return;
    }

    // Show "Happy Birthday Eisha"
    birthdayCelebration.classList.add('active');

    // Confetti + party popper (only on first click)
    if (!isSongPlaying) {
      createConfetti();
      createPartyPopper();
      confettiOverlay.classList.add('active');

      // Keep confetti for a while
      setTimeout(() => {
        confettiOverlay.classList.remove('active');
        confettiOverlay.innerHTML = '';
      }, 8000);
    }

    // Play Happy Birthday song (won't restart if already playing)
    playHappyBirthdaySong();

    // Hide celebration overlay after song (about 15 seconds)
    setTimeout(() => {
      birthdayCelebration.classList.remove('active');
    }, 15000);
  });

  function createConfetti() {
    const colors = ['#ff9a9e', '#f8b4d9', '#e8d5f2', '#a8edea', '#ffecd2', '#9b6b9e'];
    const shapes = ['♥', '✦', '•', '♡', '✿', '🎉'];

    for (let i = 0; i < 80; i++) {
      const particle = document.createElement('div');
      particle.className = 'confetti-particle';
      particle.textContent = shapes[Math.floor(Math.random() * shapes.length)];
      particle.style.cssText = `
        position: absolute;
        left: ${Math.random() * 100}vw;
        top: -20px;
        font-size: ${14 + Math.random() * 20}px;
        color: ${colors[Math.floor(Math.random() * colors.length)]};
        animation: confettiFall ${2 + Math.random() * 2}s linear forwards;
        animation-delay: ${Math.random() * 0.5}s;
        pointer-events: none;
      `;
      confettiOverlay.appendChild(particle);
      setTimeout(() => particle.remove(), 5000);
    }

    if (!document.getElementById('confetti-styles')) {
      const style = document.createElement('style');
      style.id = 'confetti-styles';
      style.textContent = `
        @keyframes confettiFall {
          0% { transform: translateY(0) rotate(0deg); opacity: 1; }
          100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }
  }

  function createPartyPopper() {
    const popper = document.createElement('div');
    popper.className = 'party-popper-burst';
    popper.innerHTML = '🎉🎊🎉';
    popper.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 5rem;
      z-index: 998;
      animation: popperBurst 1s ease-out forwards;
      pointer-events: none;
    `;
    document.body.appendChild(popper);

    if (!document.getElementById('popper-styles')) {
      const style = document.createElement('style');
      style.id = 'popper-styles';
      style.textContent = `
        @keyframes popperBurst {
          0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
          50% { transform: translate(-50%, -50%) scale(1.5); opacity: 1; }
          100% { transform: translate(-50%, -50%) scale(2); opacity: 0; }
        }
      `;
      document.head.appendChild(style);
    }

    setTimeout(() => popper.remove(), 1500);
  }

  function playHappyBirthdaySong() {
    if (birthdayAudio && !birthdayAudio.paused) {
      return; // Already playing, don't restart
    }

    birthdayAudio = new Audio('happybirthday.mp3');
    birthdayAudio.volume = 1;
    isSongPlaying = true; // Set immediately to prevent double-click

    birthdayAudio.addEventListener('ended', () => { isSongPlaying = false; });
    birthdayAudio.addEventListener('pause', () => { isSongPlaying = false; });

    birthdayAudio.play().catch(err => {
      console.log('Audio play failed:', err);
      isSongPlaying = false;
    });
  }
});
