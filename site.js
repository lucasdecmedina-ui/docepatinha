const motionPreference = window.matchMedia('(prefers-reduced-motion: no-preference)');

if ('IntersectionObserver' in window && motionPreference.matches) {
  const sections = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });

  for (const section of sections) {
    if (section.getBoundingClientRect().top >= window.innerHeight) {
      section.classList.add('will-reveal');
      observer.observe(section);
    }
  }

  motionPreference.addEventListener('change', () => {
    if (!motionPreference.matches) {
      observer.disconnect();
      for (const section of sections) section.classList.remove('will-reveal');
    }
  });
}
