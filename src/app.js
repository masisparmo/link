import { PROFILE_CONFIG, TRANSLATIONS } from './config.js';

/**
 * Koleksi ikon SVG resmi yang ringan (tanpa library eksternal)
 */
const BRAND_ICONS = {
  instagram: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>`,
  youtube: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
  facebook: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.675 0h-21.35C.597 0 0 .597 0 1.326v21.348C0 23.403.597 24 1.326 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.597 1.323-1.326V1.326C24 .597 23.403 0 22.675 0z"/></svg>`,
  threads: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z"/></svg>`,
  tiktok: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>`,
  linkedin: `<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
  x: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
  website: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
  apps: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/></svg>`,
  ebook: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/><path d="M8 7h6"/><path d="M8 11h8"/></svg>`,
  buku: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>`,
  toko: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>`,
  moon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  sun: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
};

const STORAGE_KEYS = {
  lang: 'isparmo_lang',
  theme: 'isparmo_theme',
};

let currentLang = 'id';
let currentTheme = 'light';

let currentVideoState = {
  id: PROFILE_CONFIG.youtube.fallbackVideo.id,
  title: PROFILE_CONFIG.youtube.fallbackVideo.title,
  url: `https://www.youtube.com/watch?v=${PROFILE_CONFIG.youtube.fallbackVideo.id}`,
  publishedAt: PROFILE_CONFIG.youtube.fallbackVideo.publishedAt,
  useUploadsPlaylist: false,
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
 * Escape teks HTML untuk mencegah injeksi
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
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
    metaTheme.setAttribute('content', currentTheme === 'dark' ? '#0B1120' : '#F4F6F8');
  }

  const toggleBtn = document.getElementById('themeToggleBtn');
  const iconEl = document.getElementById('themeIcon');
  const labelEl = document.getElementById('themeLabel');

  if (toggleBtn) {
    toggleBtn.setAttribute('aria-pressed', String(currentTheme === 'dark'));
  }
  if (iconEl) {
    iconEl.innerHTML = currentTheme === 'dark' ? BRAND_ICONS.sun : BRAND_ICONS.moon;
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
 * Terapkan Bahasa (Indonesia / Inggris) ke seluruh halaman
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

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.getAttribute('data-lang') === currentLang;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-pressed', String(isActive));
  });

  // Perbarui label tombol tema agar ikut berganti bahasa
  applyTheme(currentTheme, false);

  // Render ulang komponen dinamis dengan bahasa aktif
  renderHeroQuickIcons();
  renderSocialGrid();
  renderResourceGrid();

  const dateEl = document.getElementById('youtubeDate');
  if (dateEl) {
    dateEl.textContent = formatDate(currentVideoState.publishedAt);
  }

  if (persist) {
    try {
      localStorage.setItem(STORAGE_KEYS.lang, currentLang);
    } catch {
      // Abaikan jika storage dibatasi
    }
  }
}

/**
 * Render ikon akses cepat di Hero
 */
function renderHeroQuickIcons() {
  const container = document.getElementById('heroQuickIcons');
  if (!container) return;

  container.innerHTML = PROFILE_CONFIG.socialLinks
    .map(
      (item) => `
      <a
        href="${escapeHtml(item.url)}"
        target="_blank"
        rel="noopener noreferrer"
        class="quick-icon-link"
        aria-label="${escapeHtml(item.name)} — ${escapeHtml(item.handle)}"
        title="${escapeHtml(item.name)} (${escapeHtml(item.handle)})"
      >
        ${BRAND_ICONS[item.id] || ''}
      </a>`
    )
    .join('');
}

/**
 * Render kartu direktori media sosial resmi
 */
function renderSocialGrid() {
  const container = document.getElementById('socialLinksGrid');
  if (!container) return;

  container.innerHTML = PROFILE_CONFIG.socialLinks
    .map((item) => {
      const isYoutube = item.id === 'youtube';
      const desc = item.description[currentLang] || item.description.id;
      const cta = item.ctaLabel[currentLang] || item.ctaLabel.id;
      return `
        <a
          href="${escapeHtml(item.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="social-card${isYoutube ? ' is-youtube' : ''}"
          aria-label="${escapeHtml(cta)} ${escapeHtml(item.name)} (${escapeHtml(item.handle)})"
        >
          <div class="social-card-top">
            <span class="social-brand-icon ${escapeHtml(item.accentClass)}">
              ${BRAND_ICONS[item.id] || ''}
            </span>
            <span class="social-follow-btn">${escapeHtml(cta)}</span>
          </div>
          <div class="social-card-body">
            <h3 class="social-name">${escapeHtml(item.name)}</h3>
            <span class="social-handle">${escapeHtml(item.handle)}</span>
            <p class="social-desc">${escapeHtml(desc)}</p>
          </div>
        </a>`;
    })
    .join('');
}

/**
 * Render kartu website, karya aplikasi (page.isparmo.com), e-book, toko buku, dan toko online
 */
function renderResourceGrid() {
  const container = document.getElementById('resourceLinksGrid');
  if (!container) return;

  container.innerHTML = PROFILE_CONFIG.resourceLinks
    .map((item) => {
      const kicker = item.kicker[currentLang] || item.kicker.id;
      const desc = item.description[currentLang] || item.description.id;
      const cta = item.ctaLabel[currentLang] || item.ctaLabel.id;
      const classes = ['resource-card'];
      if (item.featured) {
        classes.push('is-featured');
        classes.push(item.secondaryFeatured ? 'is-secondary-featured' : 'is-primary-featured');
      }

      return `
        <a
          href="${escapeHtml(item.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="${classes.join(' ')}"
        >
          <div>
            <div class="resource-meta">
              <span class="resource-icon">${BRAND_ICONS[item.id] || ''}</span>
              <span class="resource-kicker">${escapeHtml(kicker)}</span>
            </div>
            <h3 class="resource-title">${escapeHtml(item.title)}</h3>
            <p class="resource-desc">${escapeHtml(desc)}</p>
          </div>
          <span class="resource-action">
            <span>${escapeHtml(cta)}</span>
            <span class="resource-arrow" aria-hidden="true">&rarr;</span>
          </span>
        </a>`;
    })
    .join('');
}

/**
 * Bangun dan unduh file vCard (.vcf) untuk menyimpan kontak langsung ke HP Android & iPhone
 */
function downloadVCard() {
  const p = PROFILE_CONFIG;
  const roleText = p.role[currentLang] || p.role.id;
  const noteText = p.note[currentLang] || p.note.id;

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${p.lastName};${p.firstName};;${p.namePrefix};${p.nameSuffix}`,
    `FN:${p.fullName}`,
    `ORG:${p.organization}`,
    `TITLE:${roleText}`,
    `EMAIL;TYPE=INTERNET,PREF:${p.email}`,
    `URL;TYPE=Website:${p.website}`,
  ];

  if (p.phone && p.phone.trim() !== '') {
    lines.push(`TEL;TYPE=CELL,VOICE:${p.phone.trim()}`);
  }

  if (p.whatsappUrl && p.whatsappUrl.trim() !== '') {
    lines.push(`URL;TYPE=WhatsApp:${p.whatsappUrl.trim()}`);
  }

  p.socialLinks.forEach((social) => {
    lines.push(`URL;TYPE=${social.name}:${social.url}`);
  });

  p.resourceLinks.forEach((res) => {
    if (res.url !== p.website) {
      const label = res.kicker[currentLang] || res.kicker.id;
      lines.push(`URL;TYPE=${label}:${res.url}`);
    }
  });

  lines.push(`NOTE:${noteText}`);
  lines.push('END:VCARD');

  const vcardContent = lines.join('\r\n');
  const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8' });
  const blobUrl = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = 'Isparmo.vcf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1500);
  showToast(t('toastVcard'));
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
 * Bagikan halaman atau video menggunakan Web Share API (native di HP) + fallback clipboard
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
 * Perbarui UI pemutar video YouTube terbaru
 */
function renderYoutubeState({ id, title, publishedAt, useUploadsPlaylist = false }) {
  const iframe = document.getElementById('youtubeIframe');
  const titleEl = document.getElementById('youtubeTitle');
  const dateEl = document.getElementById('youtubeDate');
  const engageBtn = document.getElementById('youtubeEngageBtn');

  const embedUrl = useUploadsPlaylist
    ? `https://www.youtube.com/embed/videoseries?list=${encodeURIComponent(PROFILE_CONFIG.youtube.uploadsPlaylistId)}&rel=0`
    : `https://www.youtube.com/embed/${encodeURIComponent(id)}?rel=0`;

  const watchUrl = id
    ? `https://www.youtube.com/watch?v=${encodeURIComponent(id)}`
    : PROFILE_CONFIG.youtube.channelUrl;

  currentVideoState = {
    id: id || PROFILE_CONFIG.youtube.fallbackVideo.id,
    title: title || PROFILE_CONFIG.youtube.fallbackVideo.title,
    url: watchUrl,
    publishedAt: publishedAt || '',
    useUploadsPlaylist,
  };

  if (iframe && iframe.getAttribute('src') !== embedUrl) {
    iframe.setAttribute('src', embedUrl);
  }
  if (iframe) {
    iframe.setAttribute('title', currentVideoState.title);
  }
  if (titleEl) {
    titleEl.textContent = currentVideoState.title;
  }
  if (dateEl) {
    dateEl.textContent = formatDate(publishedAt);
  }
  if (engageBtn) {
    engageBtn.setAttribute('href', watchUrl);
  }
}

/**
 * Sinkronkan 1 video terbaru otomatis dari RSS YouTube Channel @IsparmoSEO
 */
async function syncLatestYoutubeVideo() {
  renderYoutubeState({
    id: PROFILE_CONFIG.youtube.fallbackVideo.id,
    title: PROFILE_CONFIG.youtube.fallbackVideo.title,
    publishedAt: PROFILE_CONFIG.youtube.fallbackVideo.publishedAt,
  });

  const rssFeedUrl = `https://www.youtube.com/feeds/videos.xml?channel_id=${PROFILE_CONFIG.youtube.channelId}`;
  const proxyUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssFeedUrl)}`;

  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 5000);
    const response = await fetch(proxyUrl, { signal: controller.signal });
    window.clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const latestItem = Array.isArray(data.items) && data.items.length > 0 ? data.items[0] : null;
    if (!latestItem) {
      throw new Error('No RSS items');
    }

    let videoId = '';
    if (typeof latestItem.guid === 'string' && latestItem.guid.includes('yt:video:')) {
      videoId = latestItem.guid.split('yt:video:')[1];
    } else if (typeof latestItem.link === 'string') {
      const parsedUrl = new URL(latestItem.link);
      videoId = parsedUrl.searchParams.get('v') || '';
    }

    if (videoId) {
      renderYoutubeState({
        id: videoId,
        title: latestItem.title,
        publishedAt: latestItem.pubDate,
      });
    }
  } catch {
    renderYoutubeState({
      id: PROFILE_CONFIG.youtube.fallbackVideo.id,
      title: PROFILE_CONFIG.youtube.fallbackVideo.title,
      publishedAt: PROFILE_CONFIG.youtube.fallbackVideo.publishedAt,
      useUploadsPlaylist: true,
    });
  }
}

/**
 * Sinkronkan canonical URL & og:url sesuai domain aktif saat dideploy
 */
function syncCanonicalMetadata() {
  const currentUrl = window.location.origin + window.location.pathname;
  const canonical = document.querySelector('link[rel="canonical"]');
  const ogUrl = document.querySelector('meta[property="og:url"]');

  if (canonical && window.location.hostname !== 'localhost') {
    canonical.setAttribute('href', currentUrl);
  }
  if (ogUrl && window.location.hostname !== 'localhost') {
    ogUrl.setAttribute('content', currentUrl);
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
  document.querySelectorAll('[data-action="save-contact"]').forEach((btn) => {
    btn.addEventListener('click', downloadVCard);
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
}

/**
 * Inisialisasi Aplikasi
 */
function init() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  syncCanonicalMetadata();
  setupPreferences();
  setupPortraitFallback();
  setupMobileNav();
  setupActions();
  syncLatestYoutubeVideo();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
