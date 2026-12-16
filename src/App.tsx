import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Camera,
  Check,
  Copy,
  ImagePlus,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  Trash2,
} from 'lucide-react';
import { EditorDrawer } from './components/EditorDrawer';
import { EditorToolbar } from './components/EditorToolbar';
import { Header } from './components/Header';
import { ProjectModal } from './components/ProjectModal';
import { ProofFallback } from './components/ProofFallback';
import { ResilientImage } from './components/ResilientImage';
import { ACCENT_PALETTES } from './data/defaultPortfolio';
import {
  EditorTab,
  GalleryPhotoItem,
  PortfolioData,
  ProjectItem,
} from './types/portfolio';
import { exportPortfolioHtml } from './utils/exportHtml';
import {
  compressImageFile,
  exportPortfolioJson,
  loadPortfolioData,
  loadPortfolioFromIndexedDb,
  resetPortfolioStorage,
  savePortfolioData,
  validateImportedPortfolio,
} from './utils/storage';

function toWhatsappHref(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) return `https://wa.me/62${digits.slice(1)}`;
  return `https://wa.me/${digits}`;
}

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => loadPortfolioData());
  const [hydratedIdb, setHydratedIdb] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editorTab, setEditorTab] = useState<EditorTab>('profile');
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null);
  const [editingGalleryId, setEditingGalleryId] = useState<string | null>(null);
  const [editingExperienceId, setEditingExperienceId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const [activeModalGallery, setActiveModalGallery] = useState<GalleryPhotoItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const heroQuickUploadRef = useRef<HTMLInputElement>(null);
  const galleryQuickUploadRef = useRef<HTMLInputElement>(null);
  const projectQuickUploadRef = useRef<HTMLInputElement>(null);
  const [quickTargetProjectId, setQuickTargetProjectId] = useState<string | null>(null);

  const palette = ACCENT_PALETTES[data.theme.accent] || ACCENT_PALETTES.ochre;

  // Hydrate larger image-rich state from IndexedDB on mount
  useEffect(() => {
    let mounted = true;
    void loadPortfolioFromIndexedDb().then((stored) => {
      if (mounted && stored) {
        setData(stored);
      }
      if (mounted) setHydratedIdb(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', data.theme.mode === 'dark');
  }, [data.theme.mode]);

  // Sync document title
  useEffect(() => {
    const titleName = data.profile.fullName || data.profile.brandName || 'Portofolio';
    document.title = `${titleName} — Portofolio Data Analyst & Ekonomi Kewilayahan`;
  }, [data.profile.fullName, data.profile.brandName]);

  // Persist changes to IndexedDB + localStorage
  useEffect(() => {
    if (!hydratedIdb) return;
    void savePortfolioData(data);
  }, [data, hydratedIdb]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(data.projects.map((p) => p.category.trim()).filter(Boolean))
    );
    return ['Semua', ...unique];
  }, [data.projects]);

  useEffect(() => {
    if (selectedCategory !== 'Semua' && !categories.includes(selectedCategory)) {
      setSelectedCategory('Semua');
    }
  }, [categories, selectedCategory]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'Semua') return data.projects;
    return data.projects.filter((p) => p.category.trim() === selectedCategory);
  }, [data.projects, selectedCategory]);

  const openEditorTab = (
    tab: EditorTab,
    ids?: { projectId?: string | null; galleryId?: string | null; experienceId?: string | null }
  ) => {
    setEditorTab(tab);
    setEditingProjectId(ids?.projectId ?? null);
    setEditingGalleryId(ids?.galleryId ?? null);
    setEditingExperienceId(ids?.experienceId ?? null);
    setDrawerOpen(true);
  };

  const handleQuickHeroPhoto = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Pilih berkas gambar (JPG, PNG, atau WebP).');
      return;
    }
    try {
      const compressed = await compressImageFile(file);
      setData((prev) => ({
        ...prev,
        profile: { ...prev.profile, heroImage: compressed },
      }));
      showToast('Foto profil berhasil ditambahkan.');
    } catch {
      showToast('Gagal memproses foto profil.');
    }
  };

  const handleQuickProjectPhoto = async (file: File | undefined) => {
    if (!file || !quickTargetProjectId) return;
    if (!file.type.startsWith('image/')) {
      showToast('Pilih berkas gambar (JPG, PNG, atau WebP).');
      return;
    }
    try {
      const compressed = await compressImageFile(file);
      setData((prev) => ({
        ...prev,
        projects: prev.projects.map((p) =>
          p.id === quickTargetProjectId ? { ...p, imageUrl: compressed } : p
        ),
      }));
      showToast('Foto proyek berhasil diperbarui.');
    } catch {
      showToast('Gagal mengunggah foto proyek.');
    } finally {
      setQuickTargetProjectId(null);
    }
  };

  const handleQuickGalleryUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const valid = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (valid.length === 0) {
      showToast('Pilih berkas gambar (JPG, PNG, atau WebP).');
      return;
    }
    try {
      const items: GalleryPhotoItem[] = [];
      for (const file of valid) {
        const compressed = await compressImageFile(file);
        const title = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
        items.push({
          id: `gal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: title || 'Dokumentasi Foto',
          category: 'Dokumentasi',
          date: String(new Date().getFullYear()),
          caption: '',
          imageUrl: compressed,
          imageFit: 'cover',
        });
      }
      setData((prev) => ({ ...prev, gallery: [...items, ...prev.gallery] }));
      showToast(`${items.length} foto ditambahkan ke galeri.`);
      if (items.length === 1) {
        setIsEditMode(true);
        openEditorTab('gallery', { galleryId: items[0].id });
      }
    } catch {
      showToast('Gagal memproses foto galeri.');
    }
  };

  const handleAddNewProject = () => {
    const nextNum = String(data.projects.length + 1).padStart(2, '0');
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      badge: `${nextNum} · Proyek`,
      title: 'Proyek Analisis Baru',
      category: 'Analisis Data',
      year: String(new Date().getFullYear()),
      summary: 'Ringkasan singkat mengenai tujuan proyek, perangkat yang digunakan, dan hasilnya.',
      description: 'Penjelasan lengkap mengenai data, metode, serta temuan utama proyek.',
      bullets: ['Poin hasil analisis pertama', 'Poin hasil analisis kedua'],
      tools: ['SQL', 'Excel'],
      imageUrl: '',
      imageFit: 'contain',
      fallbackKind: 'generic',
      fileHint: 'Unggah foto atau tangkapan layar proyek pada panel editor.',
      liveUrl: '',
      featured: false,
    };
    setData((prev) => ({ ...prev, projects: [newProj, ...prev.projects] }));
    openEditorTab('projects', { projectId: newProj.id });
    showToast('Proyek baru ditambahkan. Silakan unggah foto dan lengkapi detailnya.');
  };

  const handleDeleteProjectCard = (id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
    showToast('Proyek dihapus.');
  };

  const handleDeleteGalleryCard = (id: string) => {
    setData((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((g) => g.id !== id),
    }));
    showToast('Foto dihapus dari galeri.');
  };

  const handleExportHtml = async () => {
    try {
      await exportPortfolioHtml(data);
      showToast('Berkas HTML portofolio berhasil diunduh.');
    } catch {
      showToast('Gagal mengekspor berkas HTML.');
    }
  };

  const handleExportJson = () => {
    exportPortfolioJson(data);
    showToast('Data portofolio berhasil diekspor ke JSON.');
  };

  const handleImportJson = async (file: File) => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const validated = validateImportedPortfolio(parsed);
      if (!validated) {
        showToast('Berkas JSON tidak sesuai format portofolio.');
        return;
      }
      setData(validated);
      showToast('Portofolio berhasil diimpor.');
    } catch {
      showToast('Gagal membaca berkas JSON.');
    }
  };

  const handleResetDefault = async () => {
    const reset = await resetPortfolioStorage();
    setData(reset);
    setDrawerOpen(false);
    showToast('Portofolio dikembalikan ke data awal Dzakiyah.');
  };

  const handleCopyText = async (value: string, key: 'email' | 'phone') => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      showToast(key === 'email' ? 'Email disalin ke papan klip.' : 'Nomor disalin ke papan klip.');
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      showToast(value);
    }
  };

  const waHref = toWhatsappHref(data.profile.socials.phone);
  const extraSocials = [
    { label: 'Situs Web', url: data.profile.socials.website },
    { label: 'GitHub', url: data.profile.socials.github },
    { label: 'Instagram', url: data.profile.socials.instagram },
  ].filter((item) => item.url && item.url.trim().length > 0);

  return (
    <div
      id="top"
      className="min-h-screen bg-[#FAF9F7] text-zinc-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors duration-200"
    >
      {/* Hidden global quick-upload inputs */}
      <input
        ref={heroQuickUploadRef}
        type="file"
        accept="image/*"
        onChange={(e) => {
          void handleQuickHeroPhoto(e.target.files?.[0]);
          e.target.value = '';
        }}
        className="hidden"
      />
      <input
        ref={projectQuickUploadRef}
        type="file"
        accept="image/*"
        onChange={(e) => {
          void handleQuickProjectPhoto(e.target.files?.[0]);
          e.target.value = '';
        }}
        className="hidden"
      />
      <input
        ref={galleryQuickUploadRef}
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => {
          void handleQuickGalleryUpload(e.target.files);
          e.target.value = '';
        }}
        className="hidden"
      />

      <Header brandName={data.profile.brandName} />

      {isEditMode && (
        <EditorToolbar
          onOpenEditor={(tab) => openEditorTab(tab)}
          onAddProject={handleAddNewProject}
          onAddGalleryPhoto={() => galleryQuickUploadRef.current?.click()}
          onExportHtml={() => {
            void handleExportHtml();
          }}
          onExportJson={handleExportJson}
          onImportJson={(f) => {
            void handleImportJson(f);
          }}
          onResetDefault={() => {
            void handleResetDefault();
          }}
          onCloseEditMode={() => {
            setIsEditMode(false);
            setDrawerOpen(false);
          }}
        />
      )}

      <main>
        {/* HERO SPLIT SECTION */}
        <section className="max-w-[1200px] mx-auto px-6 sm:px-8 pt-12 sm:pt-16 pb-12">
          <div className="max-w-4xl flex flex-col justify-between space-y-8 py-2">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400">
                  <span>{data.profile.location}</span>
                  {data.profile.role && (
                    <>
                      <span className="mx-2 text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                        ·
                      </span>
                      <span>{data.profile.role}</span>
                    </>
                  )}
                </p>

                {isEditMode && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => heroQuickUploadRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                    >
                      <ImagePlus className="w-3 h-3" />
                      <span>{data.profile.heroImage ? 'Ganti Foto' : 'Tambah Foto'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openEditorTab('profile')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                    >
                      <Pencil className="w-3 h-3" />
                      <span>Edit Hero</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-4 sm:gap-5">
                {data.profile.heroImage && (
                  <div className="relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shrink-0 group">
                    <ResilientImage
                      src={data.profile.heroImage}
                      alt={data.profile.fullName}
                      fallbackTitle={data.profile.fullName}
                      className="block w-auto h-auto max-h-28 sm:max-h-32 max-w-[128px] sm:max-w-[144px] object-contain"
                    />
                    {isEditMode && (
                      <button
                        type="button"
                        onClick={() => heroQuickUploadRef.current?.click()}
                        aria-label="Ganti foto profil"
                        className="absolute inset-0 bg-zinc-950/55 text-white opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer"
                      >
                        <Camera className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}

                <div className="space-y-1.5 min-w-0">
                  {data.profile.heroKicker && (
                    <p
                      className="text-xs sm:text-sm font-bold uppercase tracking-[0.22em]"
                      style={{ color: palette.hex }}
                    >
                      {data.profile.heroKicker}
                    </p>
                  )}

                  <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-zinc-900 dark:text-zinc-50 [text-wrap:balance]">
                    {data.profile.headline}
                  </h1>
                </div>
              </div>

              <p className="font-normal text-base sm:text-lg leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-[68ch]">
                {data.profile.bio}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#portofolio"
                style={{ backgroundColor: palette.hex, color: palette.textOnAccent }}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
              >
                {data.profile.ctaLabel || 'Jelajahi Portofolio Proyek'}
              </a>
              <a
                href="#pengalaman"
                className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold rounded-lg border border-zinc-300 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap shrink-0"
              >
                Lihat Pengalaman
              </a>
              {data.profile.socials.linkedin && (
                <a
                  href={data.profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>

          {/* Full-width 4-Column KPI Strip below hero split */}
          {data.stats.length > 0 && (
            <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 grid grid-cols-2 lg:grid-cols-4 gap-8">
              {data.stats.map((stat) => (
                <div key={stat.id} className="space-y-1">
                  <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-mono-tabular">
                    {stat.value}
                  </p>
                  <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    {stat.label}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{stat.context}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* SUBTLE EDITORIAL MARQUEE DIVIDER */}
        <div
          className="border-y border-zinc-200 dark:border-zinc-800 bg-white/70 dark:bg-zinc-950/60 overflow-hidden py-3.5 select-none"
          aria-hidden="true"
        >
          <div className="animate-marquee text-xs sm:text-sm font-medium tracking-wide text-zinc-500 dark:text-zinc-400">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 pr-8 whitespace-nowrap">
                <span>data analyst</span>
                <span>·</span>
                <span>ekonomi kewilayahan</span>
                <span>·</span>
                <span>google bigquery</span>
                <span>·</span>
                <span>stata 17 &amp; eviews 13</span>
                <span>·</span>
                <span>pemetaan arcgis</span>
                <span>·</span>
                <span>perencanaan daerah</span>
                <span>·</span>
              </div>
            ))}
          </div>
        </div>

        {/* ABOUT & EDUCATION SECTION */}
        <section
          id="tentang"
          className="border-b border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-950/50"
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-16 sm:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-3">
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: palette.hex }}
                >
                  Tentang Saya
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 [text-wrap:balance]">
                  {data.profile.aboutHeading}
                </h2>
                {isEditMode && (
                  <button
                    type="button"
                    onClick={() => openEditorTab('about')}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                  >
                    <Pencil className="w-3 h-3" />
                    <span>Edit Tentang &amp; Pendidikan</span>
                  </button>
                )}
              </div>

              <div className="lg:col-span-8 space-y-5 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300">
                {data.profile.aboutParagraphs.map((paragraph, index) => (
                  <p key={index} className="max-w-[68ch]">
                    {paragraph}
                  </p>
                ))}

                {/* Education Block */}
                {data.education.length > 0 && (
                  <div className="pt-4">
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-zinc-200 dark:border-zinc-800">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                        Pendidikan
                      </h3>
                      <span className="text-xs text-zinc-500 dark:text-zinc-400">
                        Latar Belakang Akademik
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {data.education.map((edu) => (
                        <div
                          key={edu.id}
                          className="p-4 rounded-xl bg-white dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800 space-y-1"
                        >
                          <p className="font-display font-bold text-zinc-900 dark:text-zinc-100">
                            {edu.institution}
                          </p>
                          <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                            {edu.degree}
                          </p>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono-tabular pt-1">
                            {edu.period}
                            {edu.scoreLabel ? ` · ${edu.scoreLabel}` : ''}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE & FIELD PROJECTS SECTION */}
        <section id="pengalaman" className="border-b border-zinc-200 dark:border-zinc-800">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-16 sm:py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="space-y-2">
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: palette.hex }}
                >
                  Pengalaman &amp; Proyek
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                  Pengalaman Magang, Proyek Lapangan &amp; Organisasi
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-[60ch]">
                  Pengalaman dalam perencanaan ekonomi daerah, pemetaan wilayah, penelitian
                  masyarakat, dan koordinasi lintas bidang.
                </p>
              </div>
              {isEditMode && (
                <button
                  type="button"
                  onClick={() => openEditorTab('experience')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 self-start md:self-auto cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Kelola Pengalaman</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.experiences.map((exp) => (
                <article
                  key={exp.id}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-3">
                    {exp.photoUrl && (
                      <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-800 aspect-video bg-zinc-100 dark:bg-zinc-900">
                        <ResilientImage
                          src={exp.photoUrl}
                          alt={exp.photoCaption || exp.role}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}

                    {/* Unboxed Metadata Line */}
                    <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                      <span className="font-semibold text-zinc-800 dark:text-zinc-200">
                        {exp.kind}
                        <span className="mx-1.5 text-zinc-400" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-normal font-mono-tabular">{exp.period}</span>
                      </span>

                      {isEditMode && (
                        <button
                          type="button"
                          onClick={() => openEditorTab('experience', { experienceId: exp.id })}
                          className="inline-flex items-center gap-1 text-xs font-semibold hover:underline cursor-pointer"
                          style={{ color: palette.hex }}
                        >
                          <Camera className="w-3 h-3" />
                          <span>{exp.photoUrl ? 'Edit' : 'Foto / Edit'}</span>
                        </button>
                      )}
                    </div>

                    <div>
                      <h3 className="font-display text-lg font-bold text-zinc-900 dark:text-zinc-100 leading-snug">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-semibold mt-1" style={{ color: palette.hex }}>
                        {exp.organization}
                        {exp.location ? ` · ${exp.location}` : ''}
                      </p>
                    </div>

                    <ul className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400 list-disc list-outside ml-4 leading-relaxed">
                      {exp.bullets.map((bullet, idx) => (
                        <li key={idx}>{bullet}</li>
                      ))}
                    </ul>
                  </div>

                  {exp.tags.length > 0 && (
                    <p className="pt-4 border-t border-zinc-100 dark:border-zinc-800 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                      {exp.tags.join(' · ')}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PORTFOLIO PROOFS / PROJECTS GRID */}
        <section
          id="portofolio"
          className="border-b border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-950/50"
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-16 sm:py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-2">
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: palette.hex }}
                >
                  Portofolio Proyek
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 [text-wrap:balance]">
                  Portofolio Analisis Data &amp; Ekonometrika
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-[60ch]">
                  Dokumentasi visual pekerjaan dan hasil analisis menggunakan BigQuery, Stata,
                  Google Sites, EViews, ArcGIS, dan SPSS. Pilih kartu untuk melihat detail hasil
                  analisis.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div
                  role="tablist"
                  aria-label="Filter kategori proyek"
                  className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-zinc-200/60 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800"
                >
                  {categories.map((cat) => {
                    const active = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-xs'
                            : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>

                {isEditMode && (
                  <button
                    type="button"
                    onClick={handleAddNewProject}
                    style={{ backgroundColor: palette.hex, color: palette.textOnAccent }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg hover:opacity-90 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Proyek</span>
                  </button>
                )}
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 p-12 text-center space-y-3">
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                  Belum ada proyek pada kategori ini.
                </p>
                {isEditMode && (
                  <button
                    type="button"
                    onClick={handleAddNewProject}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah Proyek Baru</span>
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredProjects.map((project) => (
                  <article
                    key={project.id}
                    className={`group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 overflow-hidden flex flex-col justify-between ${
                      project.featured ? 'md:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div
                        onClick={() => setActiveModalProject(project)}
                        className={`relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800 bg-zinc-950 cursor-pointer ${
                          project.featured ? 'aspect-[21/9]' : 'aspect-video'
                        }`}
                      >
                        {project.imageUrl ? (
                          <ResilientImage
                            src={project.imageUrl}
                            alt={project.title}
                            fallbackTitle={project.title}
                            fallbackElement={
                              <ProofFallback kind={project.fallbackKind} title={project.title} />
                            }
                            className={`w-full h-full transition-transform duration-300 ease-out group-hover:scale-[1.015] ${
                              project.imageFit === 'contain'
                                ? 'object-contain bg-zinc-950'
                                : 'object-cover'
                            }`}
                          />
                        ) : (
                          <ProofFallback kind={project.fallbackKind} title={project.title} />
                        )}

                        {isEditMode && (
                          <div
                            className="absolute top-3 right-3 flex items-center gap-1.5 z-10"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setQuickTargetProjectId(project.id);
                                projectQuickUploadRef.current?.click();
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-white/95 dark:bg-zinc-900/95 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 shadow-sm hover:bg-zinc-100 cursor-pointer"
                            >
                              <Camera className="w-3 h-3" />
                              <span>{project.imageUrl ? 'Ganti Foto' : 'Unggah Foto'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => openEditorTab('projects', { projectId: project.id })}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-white/95 dark:bg-zinc-900/95 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 shadow-sm hover:bg-zinc-100 cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteProjectCard(project.id)}
                              aria-label={`Hapus ${project.title}`}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/95 dark:bg-zinc-900/95 text-rose-600 border border-zinc-200 dark:border-zinc-700 shadow-sm hover:bg-rose-50 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="p-6 space-y-2.5">
                        {/* Unboxed Metadata Line */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="font-semibold" style={{ color: palette.hex }}>
                            {project.badge}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tabular">{project.year}</span>
                        </div>

                        <h3 className="font-display text-lg sm:text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                          <button
                            type="button"
                            onClick={() => setActiveModalProject(project)}
                            className="text-left hover:underline underline-offset-4 cursor-pointer"
                          >
                            {project.title}
                          </button>
                        </h3>

                        <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                          {project.summary}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 py-4 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-4">
                      <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 truncate">
                        {project.tools.join(' · ')}
                      </p>
                      <button
                        type="button"
                        onClick={() => setActiveModalProject(project)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 hover:opacity-90 transition-opacity shrink-0 cursor-pointer"
                      >
                        <span>Lihat Bukti</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* GALLERY PHOTO & DOCUMENTATION SECTION */}
        {(data.gallery.length > 0 || isEditMode) && (
          <section id="galeri" className="border-b border-zinc-200 dark:border-zinc-800">
            <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-16 sm:py-20">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div className="space-y-2">
                  <p
                    className="text-xs font-bold uppercase tracking-widest"
                    style={{ color: palette.hex }}
                  >
                    Galeri Dokumentasi
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                    Foto Kegiatan, Peta &amp; Sertifikat
                  </h2>
                  <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-[58ch]">
                    Koleksi foto tambahan seperti dokumentasi survei lapangan, kegiatan magang,
                    peta tematik, atau salinan sertifikat pelatihan.
                  </p>
                </div>

                {isEditMode && (
                  <button
                    type="button"
                    onClick={() => galleryQuickUploadRef.current?.click()}
                    style={{ backgroundColor: palette.hex, color: palette.textOnAccent }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg hover:opacity-90 self-start sm:self-auto shrink-0 cursor-pointer"
                  >
                    <ImagePlus className="w-3.5 h-3.5" />
                    <span>Tambah Foto</span>
                  </button>
                )}
              </div>

              {data.gallery.length === 0 ? (
                <button
                  type="button"
                  onClick={() => galleryQuickUploadRef.current?.click()}
                  className="w-full py-12 px-6 rounded-2xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 bg-white/70 dark:bg-zinc-900/40 text-center space-y-2 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors cursor-pointer"
                >
                  <ImagePlus className="w-7 h-7 mx-auto text-zinc-400" />
                  <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                    Tambahkan Foto ke Galeri Dokumentasi
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    Klik di sini untuk memilih foto kegiatan magang, survei lapangan, peta ArcGIS,
                    atau sertifikat Anda.
                  </p>
                </button>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data.gallery.map((item) => (
                    <figure
                      key={item.id}
                      className="group relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 overflow-hidden flex flex-col"
                    >
                      <div
                        onClick={() => setActiveModalGallery(item)}
                        className="relative aspect-[4/3] bg-zinc-100 dark:bg-zinc-900 overflow-hidden cursor-pointer border-b border-zinc-200 dark:border-zinc-800"
                      >
                        <ResilientImage
                          src={item.imageUrl}
                          alt={item.title}
                          fallbackTitle={item.title}
                          className={`w-full h-full transition-transform duration-300 group-hover:scale-[1.02] ${
                            item.imageFit === 'contain'
                              ? 'object-contain bg-zinc-950'
                              : 'object-cover'
                          }`}
                        />

                        {isEditMode && (
                          <div
                            className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-10"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              type="button"
                              onClick={() => openEditorTab('gallery', { galleryId: item.id })}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-lg bg-white/95 dark:bg-zinc-900/95 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 shadow-sm cursor-pointer"
                            >
                              <Pencil className="w-3 h-3" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteGalleryCard(item.id)}
                              aria-label={`Hapus ${item.title}`}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/95 dark:bg-zinc-900/95 text-rose-600 border border-zinc-200 dark:border-zinc-700 shadow-sm cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>

                      <figcaption className="p-4 space-y-1">
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                          {item.category}
                          {item.date ? ` · ${item.date}` : ''}
                        </p>
                        <button
                          type="button"
                          onClick={() => setActiveModalGallery(item)}
                          className="font-display text-base font-bold text-left text-zinc-900 dark:text-zinc-100 hover:underline cursor-pointer"
                        >
                          {item.title}
                        </button>
                        {item.caption && (
                          <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-2">
                            {item.caption}
                          </p>
                        )}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* SKILLS & CERTIFICATIONS SECTION */}
        <section id="keahlian" className="border-b border-zinc-200 dark:border-zinc-800">
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-16 sm:py-20">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="space-y-2">
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: palette.hex }}
                >
                  Keahlian &amp; Sertifikasi
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
                  Perangkat Analisis, Kompetensi &amp; Pelatihan
                </h2>
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-[58ch]">
                  Penguasaan perangkat lunak statistik, kecerdasan bisnis, pemetaan spasial, serta
                  pelatihan kompetensi bersertifikat.
                </p>
              </div>
              {isEditMode && (
                <button
                  type="button"
                  onClick={() => openEditorTab('skills')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 self-start md:self-auto cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit Keahlian &amp; Sertifikasi</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Skill Groups & Stata Highlight */}
              <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 sm:p-8 space-y-6">
                {data.skillGroups.map((group) => (
                  <div
                    key={group.id}
                    className="space-y-2.5 pb-5 border-b border-zinc-100 dark:border-zinc-800 last:border-b-0 last:pb-0"
                  >
                    <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                      {group.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg bg-zinc-50 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                {data.skillHighlight.title && (
                  <div className="p-4 sm:p-5 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 space-y-1.5">
                    <p
                      className="text-xs font-bold uppercase tracking-wider"
                      style={{ color: palette.hex }}
                    >
                      {data.skillHighlight.badge}
                    </p>
                    <h4 className="font-display text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100">
                      {data.skillHighlight.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {data.skillHighlight.description}
                    </p>
                  </div>
                )}
              </div>

              {/* Right: Certifications */}
              <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6 sm:p-8 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                  Sertifikasi &amp; Pelatihan
                </h3>
                <ul className="space-y-3.5">
                  {data.certifications.map((cert) => (
                    <li
                      key={cert.id}
                      className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-950/60 border border-zinc-200/80 dark:border-zinc-800 space-y-1"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                          {cert.title}
                        </p>
                        <span
                          className="text-xs font-bold font-mono-tabular shrink-0"
                          style={{ color: palette.hex }}
                        >
                          {cert.year}
                        </span>
                      </div>
                      <p className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                        {cert.issuer}
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed pt-0.5">
                        {cert.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section
          id="kontak"
          className="bg-white/60 dark:bg-zinc-950/50"
        >
          <div className="max-w-[1200px] mx-auto px-6 sm:px-8 py-16 sm:py-20">
            <div className="max-w-2xl space-y-3 mb-10">
              <p
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: palette.hex }}
              >
                Kontak
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 [text-wrap:balance]">
                Mari Terhubung
              </h2>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                Berdomisili di {data.profile.location} — {data.profile.relocationNote} Terbuka untuk
                peluang kerja sebagai Data Analyst, pengolahan data wilayah, riset ekonomi, dan
                pemberdayaan masyarakat.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Email Card */}
              <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email</span>
                  </p>
                  <a
                    href={`mailto:${data.profile.socials.email}`}
                    className="text-sm font-bold text-zinc-900 dark:text-zinc-100 hover:underline break-all mt-1.5 inline-block"
                  >
                    {data.profile.socials.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyText(data.profile.socials.email, 'email')}
                  className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone / WhatsApp Card */}
              <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5" />
                    <span>Telepon / WhatsApp</span>
                  </p>
                  <a
                    href={waHref || '#kontak'}
                    target={waHref ? '_blank' : undefined}
                    rel={waHref ? 'noopener noreferrer' : undefined}
                    className="text-sm font-bold text-zinc-900 dark:text-zinc-100 hover:underline mt-1.5 inline-block font-mono-tabular"
                  >
                    {data.profile.socials.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => void handleCopyText(data.profile.socials.phone, 'phone')}
                  className="self-start inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Nomor</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Card */}
              <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    LinkedIn
                  </p>
                  <a
                    href={data.profile.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-zinc-900 dark:text-zinc-100 hover:underline break-all mt-1.5 inline-block"
                  >
                    {data.profile.socials.linkedin.replace(/^https?:\/\/(www\.)?/, '')}
                  </a>
                </div>
                <a
                  href={data.profile.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: palette.hex, color: palette.textOnAccent }}
                  className="self-start inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg hover:opacity-90 transition-opacity"
                >
                  <span>Lihat LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Location & Relocation Card */}
              <div className="p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 flex flex-col justify-between gap-4">
                <div>
                  <p
                    className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5"
                    style={{ color: palette.hex }}
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Lokasi &amp; Mobilitas</span>
                  </p>
                  <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100 mt-1.5">
                    {data.profile.location}
                  </p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">
                    {data.profile.relocationNote}
                  </p>
                </div>
                {extraSocials.length > 0 && (
                  <div className="flex flex-wrap gap-3 text-xs font-semibold">
                    {extraSocials.map((s) => (
                      <a
                        key={s.label}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-0.5 hover:underline"
                      >
                        <span>{s.label}</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET FOOTER */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500 dark:text-zinc-400">
          <p>
            &copy; {new Date().getFullYear()} {data.profile.fullName} · {data.profile.tagline}
          </p>
          <div className="flex items-center gap-5">
            <a href="#top" className="hover:text-zinc-900 dark:hover:text-zinc-100">
              Kembali ke atas
            </a>
            <button
              type="button"
              onClick={() => {
                setIsEditMode(true);
                openEditorTab('profile');
              }}
              className="hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
            >
              Edit Portofolio &amp; Foto
            </button>
          </div>
        </div>
      </footer>

      {/* LIGHTBOX MODAL (Project Proof or Gallery Photo) */}
      <ProjectModal
        project={activeModalProject}
        galleryItem={activeModalGallery}
        onClose={() => {
          setActiveModalProject(null);
          setActiveModalGallery(null);
        }}
        isEditMode={isEditMode}
        onEditProject={(proj) => openEditorTab('projects', { projectId: proj.id })}
        onEditGallery={(item) => openEditorTab('gallery', { galleryId: item.id })}
        accent={data.theme.accent}
      />

      {/* LIVE EDITOR DRAWER */}
      <EditorDrawer
        isOpen={drawerOpen}
        activeTab={editorTab}
        onChangeTab={setEditorTab}
        editingProjectId={editingProjectId}
        onSelectProject={setEditingProjectId}
        editingGalleryId={editingGalleryId}
        onSelectGallery={setEditingGalleryId}
        editingExperienceId={editingExperienceId}
        onSelectExperience={setEditingExperienceId}
        data={data}
        onUpdateData={(updater) => setData(updater)}
        onClose={() => setDrawerOpen(false)}
        onNotify={showToast}
      />

      {/* ACTION TOAST */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-lg bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 text-xs font-medium shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
