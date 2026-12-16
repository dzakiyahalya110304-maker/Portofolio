import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultPortfolio';
import { PortfolioData } from '../types/portfolio';

const STORAGE_KEY = 'dzakiyah_portfolio_v1';
const IDB_NAME = 'dzakiyah_portfolio_db';
const IDB_STORE = 'portfolio_state';
const IDB_KEY = 'current';

const OLD_DEFAULT_HEADLINE =
  'Mengolah Data Wilayah dan Sosial Ekonomi Menjadi Informasi untuk Mendukung Pengambilan Keputusan.';
const OLD_DEFAULT_BIO =
  'Saya Dzakiyah Alya Huwaida, lulusan program Sarjana Terapan Pembangunan Ekonomi Kewilayahan Universitas Gadjah Mada dengan IPK 3,58/4,00. Saya memiliki pengalaman praktik perencanaan di tiga instansi perencanaan pembangunan daerah serta telah mengikuti pelatihan analisis data bersertifikat.';
const OLD_DEFAULT_ABOUT_P0 =
  'Saya merupakan lulusan Sarjana Terapan (D4) bidang Pembangunan Ekonomi Kewilayahan dari Universitas Gadjah Mada dengan IPK 3,58 / 4,00. Latar belakang akademik dan pengalaman lapangan membekali saya dalam mengumpulkan, membersihkan, memetakan, serta menganalisis data ekonomi, kependudukan, dan pembangunan wilayah. Hasil analisis saya sajikan melalui laporan yang terstruktur dan visualisasi yang mudah dipahami.';

function mergeWithDefaults(candidate: Partial<PortfolioData>): PortfolioData {
  const mergedProfile = {
    ...DEFAULT_PORTFOLIO_DATA.profile,
    ...(candidate.profile || {}),
    aboutParagraphs: Array.isArray(candidate.profile?.aboutParagraphs)
      ? candidate.profile.aboutParagraphs
      : DEFAULT_PORTFOLIO_DATA.profile.aboutParagraphs,
    socials: {
      ...DEFAULT_PORTFOLIO_DATA.profile.socials,
      ...(candidate.profile?.socials || {}),
    },
  };

  if (mergedProfile.headline === OLD_DEFAULT_HEADLINE) {
    mergedProfile.headline = DEFAULT_PORTFOLIO_DATA.profile.headline;
  }
  if (mergedProfile.bio === OLD_DEFAULT_BIO) {
    mergedProfile.bio = DEFAULT_PORTFOLIO_DATA.profile.bio;
  }
  if (mergedProfile.aboutParagraphs[0] === OLD_DEFAULT_ABOUT_P0) {
    const nextParagraphs = [...mergedProfile.aboutParagraphs];
    nextParagraphs[0] = DEFAULT_PORTFOLIO_DATA.profile.aboutParagraphs[0];
    mergedProfile.aboutParagraphs = nextParagraphs;
  }
  if (!mergedProfile.heroKicker) {
    mergedProfile.heroKicker = DEFAULT_PORTFOLIO_DATA.profile.heroKicker;
  }

  let mergedProjects = Array.isArray(candidate.projects)
    ? candidate.projects
    : DEFAULT_PORTFOLIO_DATA.projects;

  const arcgisDefault = DEFAULT_PORTFOLIO_DATA.projects.find((p) => p.id === 'proof-arcgis');
  if (arcgisDefault && !mergedProjects.some((p) => p.id === 'proof-arcgis')) {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem('dzakiyah_dismissed_arcgis_v1') === '1';
    } catch {
      dismissed = false;
    }
    if (!dismissed) {
      mergedProjects = [...mergedProjects, arcgisDefault];
    }
  }

  const spssDefault = DEFAULT_PORTFOLIO_DATA.projects.find((p) => p.id === 'proof-spss');
  if (spssDefault && !mergedProjects.some((p) => p.id === 'proof-spss')) {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem('dzakiyah_dismissed_spss_v1') === '1';
    } catch {
      dismissed = false;
    }
    if (!dismissed) {
      const arcgisIdx = mergedProjects.findIndex((p) => p.id === 'proof-arcgis');
      if (arcgisIdx >= 0) {
        mergedProjects = [
          ...mergedProjects.slice(0, arcgisIdx + 1),
          spssDefault,
          ...mergedProjects.slice(arcgisIdx + 1),
        ];
      } else {
        mergedProjects = [...mergedProjects, spssDefault];
      }
    }
  }

  let mergedSkillGroups = Array.isArray(candidate.skillGroups)
    ? candidate.skillGroups
    : DEFAULT_PORTFOLIO_DATA.skillGroups;

  const sg1 = mergedSkillGroups.find((g) => g.id === 'sg-1');
  if (sg1 && !sg1.items.includes('Analisis Data')) {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem('dzakiyah_dismissed_analisis_data_v1') === '1';
    } catch {
      dismissed = false;
    }
    if (!dismissed) {
      mergedSkillGroups = mergedSkillGroups.map((g) => {
        if (g.id !== 'sg-1') return g;
        const cleanIdx = g.items.indexOf('Pembersihan Data');
        if (cleanIdx >= 0) {
          return {
            ...g,
            items: [
              ...g.items.slice(0, cleanIdx + 1),
              'Analisis Data',
              ...g.items.slice(cleanIdx + 1),
            ],
          };
        }
        return { ...g, items: [...g.items, 'Analisis Data'] };
      });
    }
  }

  const FDA_SKILLS = [
    'Pengantar Fundamental Analisis Data',
    'Persiapan Data',
    'Penerapan Analisis Data',
    'Komunikasi Data & Pengantar Analisis Lanjutan',
  ];
  const sg1After = mergedSkillGroups.find((g) => g.id === 'sg-1');
  if (sg1After && FDA_SKILLS.some((skill) => !sg1After.items.includes(skill))) {
    let dismissed = false;
    try {
      dismissed = localStorage.getItem('dzakiyah_dismissed_sg1_fda_v1') === '1';
    } catch {
      dismissed = false;
    }
    if (!dismissed) {
      mergedSkillGroups = mergedSkillGroups.map((g) => {
        if (g.id !== 'sg-1') return g;
        const missing = FDA_SKILLS.filter((skill) => !g.items.includes(skill));
        return missing.length > 0 ? { ...g, items: [...g.items, ...missing] } : g;
      });
    }
  }

  const sg2 = mergedSkillGroups.find((g) => g.id === 'sg-2');
  if (sg2 && sg2.items.includes('CorelDRAW')) {
    let readded = false;
    try {
      readded = localStorage.getItem('dzakiyah_readded_coreldraw_v1') === '1';
    } catch {
      readded = false;
    }
    if (!readded) {
      mergedSkillGroups = mergedSkillGroups.map((g) =>
        g.id === 'sg-2' ? { ...g, items: g.items.filter((item) => item !== 'CorelDRAW') } : g
      );
    }
  }

  let mergedSkillHighlight = candidate.skillHighlight
    ? { ...DEFAULT_PORTFOLIO_DATA.skillHighlight, ...candidate.skillHighlight }
    : DEFAULT_PORTFOLIO_DATA.skillHighlight;

  if (
    mergedSkillHighlight.badge === 'Stata 17 · Sorotan Teknis' &&
    mergedSkillHighlight.title === 'Analisis Regresi Data Panel'
  ) {
    mergedSkillHighlight = { badge: '', title: '', description: '' };
  }

  let mergedCertifications = Array.isArray(candidate.certifications)
    ? candidate.certifications
    : DEFAULT_PORTFOLIO_DATA.certifications;

  if (mergedCertifications.some((c) => c.id === 'cert-4')) {
    let readded = false;
    try {
      readded = localStorage.getItem('dzakiyah_readded_cert4_v1') === '1';
    } catch {
      readded = false;
    }
    if (!readded) {
      mergedCertifications = mergedCertifications.filter((c) => c.id !== 'cert-4');
    }
  }

  return {
    profile: mergedProfile,
    stats: Array.isArray(candidate.stats) ? candidate.stats : DEFAULT_PORTFOLIO_DATA.stats,
    education: Array.isArray(candidate.education)
      ? candidate.education
      : DEFAULT_PORTFOLIO_DATA.education,
    experiences: Array.isArray(candidate.experiences)
      ? candidate.experiences
      : DEFAULT_PORTFOLIO_DATA.experiences,
    projects: mergedProjects,
    gallery: Array.isArray(candidate.gallery) ? candidate.gallery : DEFAULT_PORTFOLIO_DATA.gallery,
    skillGroups: mergedSkillGroups,
    skillHighlight: mergedSkillHighlight,
    certifications: mergedCertifications,
    theme: {
      ...DEFAULT_PORTFOLIO_DATA.theme,
      ...(candidate.theme || {}),
    },
  };
}

export function loadPortfolioData(): PortfolioData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_DATA;
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    if (!parsed || !parsed.profile || !Array.isArray(parsed.projects)) {
      return DEFAULT_PORTFOLIO_DATA;
    }
    return mergeWithDefaults(parsed);
  } catch {
    return DEFAULT_PORTFOLIO_DATA;
  }
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === 'undefined') {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const req = indexedDB.open(IDB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(IDB_STORE)) {
        db.createObjectStore(IDB_STORE);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadPortfolioFromIndexedDb(): Promise<PortfolioData | null> {
  try {
    const db = await openDb();
    return await new Promise((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readonly');
      const store = tx.objectStore(IDB_STORE);
      const req = store.get(IDB_KEY);
      req.onsuccess = () => {
        if (req.result && typeof req.result === 'object') {
          resolve(mergeWithDefaults(req.result as Partial<PortfolioData>));
        } else {
          resolve(null);
        }
      };
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function savePortfolioData(data: PortfolioData): Promise<boolean> {
  let savedLocal = false;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    if (data.projects.some((p) => p.id === 'proof-arcgis')) {
      localStorage.removeItem('dzakiyah_dismissed_arcgis_v1');
    } else {
      localStorage.setItem('dzakiyah_dismissed_arcgis_v1', '1');
    }
    if (data.projects.some((p) => p.id === 'proof-spss')) {
      localStorage.removeItem('dzakiyah_dismissed_spss_v1');
    } else {
      localStorage.setItem('dzakiyah_dismissed_spss_v1', '1');
    }
    const savedSg1 = data.skillGroups.find((g) => g.id === 'sg-1');
    if (!savedSg1 || savedSg1.items.includes('Analisis Data')) {
      localStorage.removeItem('dzakiyah_dismissed_analisis_data_v1');
    } else {
      localStorage.setItem('dzakiyah_dismissed_analisis_data_v1', '1');
    }
    const fdaSkills = [
      'Pengantar Fundamental Analisis Data',
      'Persiapan Data',
      'Penerapan Analisis Data',
      'Komunikasi Data & Pengantar Analisis Lanjutan',
    ];
    if (!savedSg1 || fdaSkills.every((skill) => savedSg1.items.includes(skill))) {
      localStorage.removeItem('dzakiyah_dismissed_sg1_fda_v1');
    } else {
      localStorage.setItem('dzakiyah_dismissed_sg1_fda_v1', '1');
    }
    const savedSg2 = data.skillGroups.find((g) => g.id === 'sg-2');
    if (savedSg2 && savedSg2.items.includes('CorelDRAW')) {
      localStorage.setItem('dzakiyah_readded_coreldraw_v1', '1');
    } else {
      localStorage.removeItem('dzakiyah_readded_coreldraw_v1');
    }
    if (data.certifications.some((c) => c.id === 'cert-4')) {
      localStorage.setItem('dzakiyah_readded_cert4_v1', '1');
    } else {
      localStorage.removeItem('dzakiyah_readded_cert4_v1');
    }
    savedLocal = true;
  } catch {
    savedLocal = false;
  }

  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      const store = tx.objectStore(IDB_STORE);
      const req = store.put(data, IDB_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
    return true;
  } catch {
    return savedLocal;
  }
}

export async function resetPortfolioStorage(): Promise<PortfolioData> {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem('dzakiyah_dismissed_arcgis_v1');
    localStorage.removeItem('dzakiyah_dismissed_spss_v1');
    localStorage.removeItem('dzakiyah_dismissed_analisis_data_v1');
    localStorage.removeItem('dzakiyah_dismissed_sg1_fda_v1');
    localStorage.removeItem('dzakiyah_readded_coreldraw_v1');
    localStorage.removeItem('dzakiyah_readded_cert4_v1');
  } catch {
    // ignore storage errors
  }
  try {
    const db = await openDb();
    await new Promise<void>((resolve) => {
      const tx = db.transaction(IDB_STORE, 'readwrite');
      tx.objectStore(IDB_STORE).delete(IDB_KEY);
      tx.oncomplete = () => resolve();
      tx.onerror = () => resolve();
    });
  } catch {
    // ignore
  }
  return DEFAULT_PORTFOLIO_DATA;
}

export function exportPortfolioJson(data: PortfolioData): void {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const slug = (data.profile.fullName || data.profile.brandName || 'portofolio')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  anchor.href = url;
  anchor.download = `${slug || 'portofolio'}-data.json`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function validateImportedPortfolio(raw: unknown): PortfolioData | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Partial<PortfolioData>;
  if (!candidate.profile || typeof candidate.profile.fullName !== 'string') return null;
  if (!Array.isArray(candidate.projects)) return null;
  return mergeWithDefaults(candidate);
}

/**
 * Mengompres dan menyesuaikan resolusi gambar unggahan menjadi Data URL WebP/JPEG
 * agar tajam untuk tangkapan layar data maupun foto potret.
 */
export function compressImageFile(file: File, maxDimension = 1600): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca berkas gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak valid.'));
      img.onload = () => {
        const scale = Math.min(1, maxDimension / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        const webpUrl = canvas.toDataURL('image/webp', 0.86);
        if (webpUrl.startsWith('data:image/webp')) {
          resolve(webpUrl);
        } else {
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
