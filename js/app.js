document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  });
    });

    nextBtn.addEventListener('click', () => {
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 15) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
      }
    });

    track.addEventListener('scroll', updateCounter, { passive: true });

    // Subtle Auto-Glide (Pauses on Hover / Touch)
    let autoSlideTimer = setInterval(() => {
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 15) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
      }
    }, 5500);

    track.addEventListener('mouseenter', () => clearInterval(autoSlideTimer));
    track.addEventListener('touchstart', () => clearInterval(autoSlideTimer), { passive: true });
  }
});
