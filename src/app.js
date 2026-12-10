import { PROFILE_CONFIG, TRANSLATIONS } from './config.js';

const THEME_ICONS = {
  moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
};

const STORAGE_KEYS = {
  lang: 'isparmo_lang',
  theme: 'isparmo_theme',
};

let currentLang = 'id';
let currentTheme = 'light';
let youtubePlayerMounted = false;
let elfsightLoaded = false;

let currentVideoState = {
  videoId: 'doANt2G1wy0',
  title: 'MIRIP LUMPUR LAPINDO?! Semburan Api & Lumpur 15 Meter di Bangkalan Madura 13 Hari Belum Padam',
  publishedAt: '2026-12-08T22:59:26+00:00',
  url: 'https://www.youtube.com/watch?v=doANt2G1wy0',
};

let toastTimer = null;

/**
 * Ambil teks terjemahan sesuai bahasa aktif
 */
function t(key) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.id;
  return dict[key] || TRANSLATIONS.id[key] || '';
}

/**
 * Decode HTML entities (seperti &amp;, &#39;, &quot;) dengan aman
 */
function decodeHtmlEntities(input) {
  if (typeof input !== 'string') return '';
  const doc = new DOMParser().parseFromString(input, 'text/html');
  return doc.documentElement.textContent || input;
}

/**
 * Menampilkan notifikasi singkat yang aksesibel
 */
function showToast(message) {
  const toastEl = document.getElementById('toastNotification');
  if (!toastEl) return;

  toastEl.textContent = message;
  toastEl.hidden = false;

  if (toastTimer) {
    window.clearTimeout(toastTimer);
  }
  toastTimer = window.setTimeout(() => {
    toastEl.hidden = true;
  }, 3200);
}

/**
 * Format tanggal sesuai bahasa aktif (Indonesia / Inggris)
 */
function formatDate(isoDate) {
  if (!isoDate) return t('youtubeLatestFallbackDate');
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return t('youtubeLatestFallbackDate');

  return new Intl.DateTimeFormat(currentLang === 'en' ? 'en-US' : 'id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(parsed);
}

/**
 * Terapkan Tema (Terang / Gelap) dan perbarui tombol
 */
function applyTheme(theme, persist = false) {
  currentTheme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', currentTheme);

  const metaTheme = document.getElementById('metaThemeColor');
  if (metaTheme) {
    metaTheme.setAttribute('content', currentTheme === 'dark' ? '#0D0E10' : '#F7F7F8');
  }

  const toggleBtn = document.getElementById('themeToggleBtn');
  const iconEl = document.getElementById('themeIcon');
  const labelEl = document.getElementById('themeLabel');

  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', String(currentTheme === 'dark'));
  }
  if (iconEl) {
    iconEl.innerHTML = currentTheme === 'dark' ? THEME_ICONS.sun : THEME_ICONS.moon;
  }
  if (labelEl) {
    labelEl.textContent = currentTheme === 'dark' ? t('themeToLight') : t('themeToDark');
  }

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEYS.theme, currentTheme);
    } catch {
      // Abaikan jika storage dibatasi
    }
  }
}

/**
 * Terapkan Bahasa (ID / EN) untuk teks, alt gambar, dan aria-label
 */
function applyLanguage(lang, persist = false) {
  currentLang = lang === 'en' ? 'en' : 'id';
  document.documentElement.setAttribute('lang', currentLang);
  document.title = t('pageTitle');

  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', t('metaDescription'));
  }

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) {
      el.textContent = t(key);
    }
  });

  document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
    const key = el.getAttribute('data-i18n-alt');
    if (key) {
      el.setAttribute('alt', t(key));
    }
  });

  document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    const key = el.getAttribute('data-i18n-aria');
    if (key) {
      el.setAttribute('aria-label', t(key));
    }
  });

  const waHref = t('whatsappUrl');
  if (waHref) {
    document.querySelectorAll('[data-whatsapp-link]').forEach((el) => {
      el.setAttribute('href', waHref);
    });
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-lang') === currentLang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  const mobileToggle = document.getElementById('mobileMenuToggle');
  if (mobileToggle) {
    const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
    mobileToggle.setAttribute('aria-label', isOpen ? t('menuCloseLabel') : t('menuOpenLabel'));
  }

  applyTheme(currentTheme, false);

  const dateEl = document.getElementById('youtubeDate');
  if (dateEl) {
    dateEl.textContent = formatDate(currentVideoState.publishedAt);
  }

  document.documentElement.classList.remove('i18n-pending');

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, currentLang);
    } catch {
      // Abaikan jika storage dibatasi
    }
  }
}

/**
 * Salin teks ke clipboard dengan fallback aman
 */
async function copyText(text, successMessage) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    showToast(successMessage);
  } catch {
    showToast(t('toastCopyFailed'));
  }
}

/**
 * Bagikan tautan menggunakan Web Share API (native di HP) + fallback clipboard
 */
async function shareLink({ title, text, url, fallbackMessage }) {
  if (navigator.share) {
    try {
      await navigator.share({ title, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  await copyText(url, fallbackMessage);
}

/**
 * Perbarui UI YouTube Lite Facade dan tautan interaksi dari data lokal /data/latest-video.json
 */
function renderYoutubeState({ videoId, title, publishedAt, url }) {
  const cleanId = typeof videoId === 'string' && videoId.trim() ? videoId.trim() : currentVideoState.videoId;
  const cleanTitle = decodeHtmlEntities(title || currentVideoState.title);
  const watchUrl = url || `https://www.youtube.com/watch?v=${encodeURIComponent(cleanId)}`;

  currentVideoState = {
    videoId: cleanId,
    title: cleanTitle,
    publishedAt: publishedAt || currentVideoState.publishedAt,
    url: watchUrl,
  };

  const thumbEl = document.getElementById('youtubeThumb');
  const titleEl = document.getElementById('youtubeTitle');
  const dateEl = document.getElementById('youtubeDate');
  const engageBtn = document.getElementById('youtubeEngageBtn');

  if (thumbEl && !youtubePlayerMounted) {
    thumbEl.setAttribute('src', `https://i.ytimg.com/vi/${encodeURIComponent(cleanId)}/hqdefault.jpg`);
  }
  if (titleEl) {
    titleEl.textContent = cleanTitle;
  }
  if (dateEl) {
    dateEl.textContent = formatDate(currentVideoState.publishedAt);
  }
  if (engageBtn) {
    engageBtn.setAttribute('href', watchUrl);
  }
}

/**
 * Muat iframe YouTube resmi hanya saat pengguna mengklik tombol Play (Lite Facade)
 */
function mountYoutubeIframe() {
  if (youtubePlayerMounted) return;
  const wrap = document.getElementById('youtubePlayerWrap');
  if (!wrap) return;

  youtubePlayerMounted = true;
  const iframe = document.createElement('iframe');
  iframe.className = 'youtube-iframe';
  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(currentVideoState.videoId)}?autoplay=1&rel=0`;
  iframe.title = currentVideoState.title;
  iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  iframe.referrerPolicy = 'strict-origin-when-cross-origin';
  iframe.allowFullscreen = true;

  wrap.innerHTML = '';
  wrap.appendChild(iframe);
}

/**
 * Baca data video YouTube terbaru dari file lokal /data/latest-video.json (diperbarui rutin oleh GitHub Action)
 */
async function syncLatestYoutubeVideo() {
  try {
    const response = await fetch(PROFILE_CONFIG.latestVideoDataUrl, { cache: 'no-cache' });
    if (!response.ok) return;
    const data = await response.json();
    if (data && data.videoId) {
      renderYoutubeState({
        videoId: data.videoId,
        title: data.title,
        publishedAt: data.publishedAt,
        url: data.url,
      });
    }
  } catch {
    // Tetap gunakan konten statis dari HTML agar judul, tanggal, dan video selalu sinkron
  }
}

/**
 * Muat skrip widget Elfsight Instagram hanya saat bagian Instagram mendekati layar
 * agar initial load halaman jauh lebih cepat.
 */
function setupLazyElfsight() {
  const shell = document.getElementById('instagramWidgetShell');
  if (!shell) return;

  const loadScript = () => {
    if (elfsightLoaded) return;
    elfsightLoaded = true;
    const script = document.createElement('script');
    script.src = PROFILE_CONFIG.elfsightScriptUrl;
    script.async = true;
    document.body.appendChild(script);
  };

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          loadScript();
          observer.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );
    observer.observe(shell);
  } else {
    loadScript();
  }
}

/**
 * Tangani menu navigasi mobile yang aksesibel
 */
function setupMobileNav() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const drawer = document.getElementById('mobileNavDrawer');
  if (!toggleBtn || !drawer) return;

  const setOpen = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute('aria-label', isOpen ? t('menuCloseLabel') : t('menuOpenLabel'));
    drawer.hidden = !isOpen;
  };

  toggleBtn.addEventListener('click', () => {
    const isCurrentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setOpen(!isCurrentlyOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggleBtn.focus();
    }
  });
}

/**
 * Tangani fallback foto profil bila gambar gagal dimuat
 */
function setupPortraitFallback() {
  const portrait = document.getElementById('profilePortrait');
  if (!portrait) return;

  portrait.addEventListener('error', () => {
    portrait.style.display = 'none';
  });
}

/**
 * Pasang kontrol bahasa (ID / EN) dan tema (Terang / Gelap)
 */
function setupPreferences() {
  let savedLang = 'id';
  let savedTheme = document.documentElement.getAttribute('data-theme') || 'light';

  try {
    const storedLang = localStorage.getItem(STORAGE_KEYS.lang);
    if (storedLang === 'en' || storedLang === 'id') {
      savedLang = storedLang;
    }
    const storedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (storedTheme === 'dark' || storedTheme === 'light') {
      savedTheme = storedTheme;
    }
  } catch {
    // Abaikan jika localStorage tidak tersedia
  }

  currentTheme = savedTheme;
  applyLanguage(savedLang, false);
  applyTheme(savedTheme, false);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = btn.getAttribute('data-lang');
      if (nextLang && nextLang !== currentLang) {
        applyLanguage(nextLang, true);
      }
    });
  });

  const themeToggleBtn = document.getElementById('themeToggleBtn');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      applyTheme(currentTheme === 'dark' ? 'light' : 'dark', true);
    });
  }
}

/**
 * Pasang semua event handler interaktif
 */
function setupActions() {
  document.querySelectorAll('[data-action="save-contact"]').forEach((link) => {
    link.addEventListener('click', () => {
      showToast(t('toastVcard'));
    });
  });

  document.querySelectorAll('[data-action="copy-email"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      copyText(PROFILE_CONFIG.email, t('toastEmailCopied'));
    });
  });

  document.querySelectorAll('[data-action="share-profile"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      shareLink({
        title: t('shareProfileTitle'),
        text: t('shareProfileText'),
        url: window.location.href,
        fallbackMessage: t('toastProfileCopied'),
      });
    });
  });

  document.querySelectorAll('[data-action="share-video"]').forEach((btn) => {
    btn.addEventListener('click', () => {
      shareLink({
        title: currentVideoState.title,
        text: t('shareVideoText'),
        url: currentVideoState.url,
        fallbackMessage: t('toastVideoCopied'),
      });
    });
  });

  const facadeBtn = document.getElementById('youtubeFacadeBtn');
  if (facadeBtn) {
    facadeBtn.addEventListener('click', mountYoutubeIframe);
  }
}

/**
 * Inisialisasi Aplikasi
 */
function init() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  setupPreferences();
  setupPortraitFallback();
  setupMobileNav();
  setupActions();
  syncLatestYoutubeVideo();
  setupLazyElfsight();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
