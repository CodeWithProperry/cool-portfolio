const yearEl = document.getElementById('year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

const themePicker = document.querySelector('.theme-picker');
const themeToggle = document.querySelector('.theme-toggle');
const themeMenu = document.querySelector('.theme-menu');
const themeVideo = document.querySelector('.theme-video');
const themeChoices = document.querySelectorAll('[data-theme-choice]');
const themeName = document.querySelector('[data-current-theme]');
const availableThemes = {
  barbie: 'Barbie',
  wizarding: 'Harry Potter',
  christmas: 'Christmas',
};
const themeVideoSources = {
  barbie: 'assets/theme-videos/barbie.mp4',
  wizarding: 'assets/theme-videos/wizarding.mp4',
  christmas: 'assets/theme-videos/christmas.mp4',
};
const mobileWizardingVideoQuery = window.matchMedia('(max-width: 600px)');
const mobileWizardingVideoSource = 'assets/theme-videos/wizarding-mobile.mp4';

function getThemeVideoSource(theme) {
  if (theme === 'wizarding' && mobileWizardingVideoQuery.matches) {
    return mobileWizardingVideoSource;
  }

  return themeVideoSources[theme];
}

function updateThemeVideo(theme) {
  if (!themeVideo) {
    return;
  }

  const source = getThemeVideoSource(theme);
  if (themeVideo.getAttribute('src') !== source) {
    themeVideo.src = source;
    themeVideo.load();
  }
}

function startThemeVideo() {
  if (!themeVideo || document.hidden) {
    return;
  }

  themeVideo.play().catch((error) => {
    if (error.name !== 'AbortError') {
      console.warn('Could not start the portfolio background video.', error);
    }
  });
}

if (themeVideo) {
  themeVideo.addEventListener('loadeddata', startThemeVideo);
  themeVideo.addEventListener('error', () => {
    console.error('Could not load the portfolio background video.', themeVideo.error);
  });
  document.addEventListener('visibilitychange', startThemeVideo);
}

window.addEventListener('resize', () => {
  if (document.documentElement.dataset.theme === 'wizarding') {
    updateThemeVideo('wizarding');
  }
});

function setTheme(theme) {
  if (!Object.prototype.hasOwnProperty.call(availableThemes, theme)) {
    return;
  }

  document.documentElement.dataset.theme = theme;
  themeName.textContent = availableThemes[theme];
  updateThemeVideo(theme);

  themeChoices.forEach((choice) => {
    choice.setAttribute('aria-pressed', String(choice.dataset.themeChoice === theme));
  });
}

if (themePicker && themeToggle && themeMenu && themeName) {
  function closeThemeMenu() {
    themeMenu.hidden = true;
    themeToggle.setAttribute('aria-expanded', 'false');
  }

  themeToggle.addEventListener('click', () => {
    const isExpanded = themeToggle.getAttribute('aria-expanded') === 'true';
    themeMenu.hidden = isExpanded;
    themeToggle.setAttribute('aria-expanded', String(!isExpanded));
  });

  document.addEventListener('click', (event) => {
    if (!themePicker.contains(event.target)) {
      closeThemeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !themeMenu.hidden) {
      closeThemeMenu();
      themeToggle.focus();
    }
  });

  let savedTheme = 'barbie';

  try {
    savedTheme = localStorage.getItem('portfolio-theme') || savedTheme;
  } catch (error) {
    console.warn('Could not read the saved portfolio theme.', error);
  }

  if (!Object.prototype.hasOwnProperty.call(availableThemes, savedTheme)) {
    savedTheme = 'barbie';
  }

  setTheme(savedTheme);

  themeChoices.forEach((choice) => {
    choice.addEventListener('click', () => {
      const { themeChoice } = choice.dataset;
      setTheme(themeChoice);

      try {
        localStorage.setItem('portfolio-theme', themeChoice);
      } catch (error) {
        console.warn('Could not save the selected portfolio theme.', error);
      }

      closeThemeMenu();
    });
  });
}
