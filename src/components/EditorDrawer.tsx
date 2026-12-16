import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ImagePlus,
  Moon,
  Pencil,
  Plus,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import { ACCENT_PALETTES, PRESET_PORTFOLIO_IMAGES } from '../data/defaultPortfolio';
import {
  AccentColorKey,
  CertificationItem,
  EditorTab,
  EducationItem,
  ExperienceItem,
  GalleryPhotoItem,
  PortfolioData,
  ProjectItem,
  SkillGroup,
  StatItem,
} from '../types/portfolio';
import { compressImageFile } from '../utils/storage';
import { PhotoUploadControl } from './PhotoUploadControl';
import { ResilientImage } from './ResilientImage';

interface EditorDrawerProps {
  isOpen: boolean;
  activeTab: EditorTab;
  onChangeTab: (tab: EditorTab) => void;
  editingProjectId: string | null;
  onSelectProject: (id: string | null) => void;
  editingGalleryId: string | null;
  onSelectGallery: (id: string | null) => void;
  editingExperienceId: string | null;
  onSelectExperience: (id: string | null) => void;
  data: PortfolioData;
  onUpdateData: (updater: (prev: PortfolioData) => PortfolioData) => void;
  onClose: () => void;
  onNotify: (message: string) => void;
}

const INPUT_CLASS =
  'w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100';

const LABEL_CLASS = 'block text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1.5';

export const EditorDrawer: React.FC<EditorDrawerProps> = ({
  isOpen,
  activeTab,
  onChangeTab,
  editingProjectId,
  onSelectProject,
  editingGalleryId,
  onSelectGallery,
  editingExperienceId,
  onSelectExperience,
  data,
  onUpdateData,
  onClose,
  onNotify,
}) => {
  const multiGalleryRef = useRef<HTMLInputElement>(null);
  const [toolsDraft, setToolsDraft] = useState('');
  const [bulletsDraft, setBulletsDraft] = useState('');

  const activeProject =
    editingProjectId ? data.projects.find((p) => p.id === editingProjectId) || null : null;

  const activeGalleryItem =
    editingGalleryId ? data.gallery.find((g) => g.id === editingGalleryId) || null : null;

  const activeExperience =
    editingExperienceId
      ? data.experiences.find((e) => e.id === editingExperienceId) || null
      : null;

  useEffect(() => {
    if (activeProject) {
      setToolsDraft(activeProject.tools.join(', '));
      setBulletsDraft(activeProject.bullets.join('\n'));
    }
  }, [activeProject?.id]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const palette = ACCENT_PALETTES[data.theme.accent];

  const updateProfileField = <K extends keyof PortfolioData['profile']>(
    field: K,
    value: PortfolioData['profile'][K]
  ) => {
    onUpdateData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        [field]: value,
      },
    }));
  };

  const updateSocialField = (field: keyof PortfolioData['profile']['socials'], value: string) => {
    onUpdateData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        socials: {
          ...prev.profile.socials,
          [field]: value,
        },
      },
    }));
  };

  // Stats handlers
  const handleAddStat = () => {
    const newStat: StatItem = {
      id: `stat-${Date.now()}`,
      value: '10+',
      label: 'Metrik Baru',
      context: 'Keterangan singkat',
    };
    onUpdateData((prev) => ({ ...prev, stats: [...prev.stats, newStat] }));
  };

  const handleUpdateStat = (id: string, patch: Partial<StatItem>) => {
    onUpdateData((prev) => ({
      ...prev,
      stats: prev.stats.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const handleDeleteStat = (id: string) => {
    onUpdateData((prev) => ({
      ...prev,
      stats: prev.stats.filter((s) => s.id !== id),
    }));
  };

  // Education handlers
  const handleAddEducation = () => {
    const newEdu: EducationItem = {
      id: `edu-${Date.now()}`,
      institution: 'Nama Institusi',
      degree: 'Program Studi / Jurusan',
      period: '2022 – 2026',
      scoreLabel: 'IPK / Nilai',
    };
    onUpdateData((prev) => ({ ...prev, education: [...prev.education, newEdu] }));
  };

  const handleUpdateEducation = (id: string, patch: Partial<EducationItem>) => {
    onUpdateData((prev) => ({
      ...prev,
      education: prev.education.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  };

  const handleDeleteEducation = (id: string) => {
    onUpdateData((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }));
  };

  // Projects handlers
  const handleCreateProject = () => {
    const nextNum = String(data.projects.length + 1).padStart(2, '0');
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      badge: `${nextNum} · Proyek`,
      title: 'Proyek Analisis Baru',
      category: 'Analisis Data',
      year: String(new Date().getFullYear()),
      summary: 'Ringkasan singkat tujuan analisis, metode, serta hasil utama proyek.',
      description: 'Penjelasan lengkap mengenai data, alat analisis, dan temuan yang diperoleh.',
      bullets: ['Poin hasil analisis pertama', 'Poin hasil analisis kedua'],
      tools: ['SQL', 'Excel'],
      imageUrl: '',
      imageFit: 'contain',
      fallbackKind: 'generic',
      fileHint: 'Unggah tangkapan layar atau foto dokumentasi proyek.',
      liveUrl: '',
      featured: false,
    };
    onUpdateData((prev) => ({ ...prev, projects: [newProj, ...prev.projects] }));
    onSelectProject(newProj.id);
    setToolsDraft(newProj.tools.join(', '));
    setBulletsDraft(newProj.bullets.join('\n'));
  };

  const handleUpdateProject = (id: string, patch: Partial<ProjectItem>) => {
    onUpdateData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const handleDeleteProject = (id: string) => {
    onUpdateData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
    if (editingProjectId === id) onSelectProject(null);
    onNotify('Proyek dihapus.');
  };

  const handleMoveProject = (index: number, direction: -1 | 1) => {
    onUpdateData((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.projects.length) return prev;
      const copy = [...prev.projects];
      const [moved] = copy.splice(index, 1);
      copy.splice(target, 0, moved);
      return { ...prev, projects: copy };
    });
  };

  // Gallery handlers
  const handleMultiPhotoUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const validFiles = Array.from(files).filter((f) => f.type.startsWith('image/'));
    if (validFiles.length === 0) {
      onNotify('Pilih berkas gambar (JPG, PNG, atau WebP).');
      return;
    }

    try {
      const created: GalleryPhotoItem[] = [];
      for (const file of validFiles) {
        const dataUrl = await compressImageFile(file);
        const baseName = file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ');
        created.push({
          id: `gal-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: baseName || 'Dokumentasi Foto',
          category: 'Dokumentasi',
          date: String(new Date().getFullYear()),
          caption: '',
          imageUrl: dataUrl,
          imageFit: 'cover',
        });
      }
      onUpdateData((prev) => ({ ...prev, gallery: [...created, ...prev.gallery] }));
      if (created.length === 1) {
        onSelectGallery(created[0].id);
      }
      onNotify(`${created.length} foto berhasil ditambahkan ke galeri.`);
    } catch {
      onNotify('Gagal mengunggah beberapa foto.');
    }
  };

  const handleUpdateGallery = (id: string, patch: Partial<GalleryPhotoItem>) => {
    onUpdateData((prev) => ({
      ...prev,
      gallery: prev.gallery.map((g) => (g.id === id ? { ...g, ...patch } : g)),
    }));
  };

  const handleDeleteGallery = (id: string) => {
    onUpdateData((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((g) => g.id !== id),
    }));
    if (editingGalleryId === id) onSelectGallery(null);
    onNotify('Foto dihapus dari galeri.');
  };

  // Experience handlers
  const handleAddExperience = () => {
    const newExp: ExperienceItem = {
      id: `exp-${Date.now()}`,
      kind: 'Magang',
      period: '2025',
      role: 'Peran / Posisi Baru',
      organization: 'Nama Instansi / Organisasi',
      location: 'Yogyakarta',
      bullets: ['Tugas atau pencapaian utama selama kegiatan berlangsung.'],
      tags: ['Analisis Data'],
      photoUrl: '',
      photoCaption: '',
    };
    onUpdateData((prev) => ({ ...prev, experiences: [newExp, ...prev.experiences] }));
    onSelectExperience(newExp.id);
  };

  const handleUpdateExperience = (id: string, patch: Partial<ExperienceItem>) => {
    onUpdateData((prev) => ({
      ...prev,
      experiences: prev.experiences.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  };

  const handleDeleteExperience = (id: string) => {
    onUpdateData((prev) => ({
      ...prev,
      experiences: prev.experiences.filter((e) => e.id !== id),
    }));
    if (editingExperienceId === id) onSelectExperience(null);
    onNotify('Pengalaman dihapus.');
  };

  // Skills & Certifications handlers
  const handleAddSkillGroup = () => {
    const newGroup: SkillGroup = {
      id: `sg-${Date.now()}`,
      title: 'Kategori Keahlian Baru',
      items: ['Perangkat 1', 'Perangkat 2'],
    };
    onUpdateData((prev) => ({ ...prev, skillGroups: [...prev.skillGroups, newGroup] }));
  };

  const handleUpdateSkillGroup = (id: string, patch: Partial<SkillGroup>) => {
    onUpdateData((prev) => ({
      ...prev,
      skillGroups: prev.skillGroups.map((sg) => (sg.id === id ? { ...sg, ...patch } : sg)),
    }));
  };

  const handleDeleteSkillGroup = (id: string) => {
    onUpdateData((prev) => ({
      ...prev,
      skillGroups: prev.skillGroups.filter((sg) => sg.id !== id),
    }));
  };

  const handleAddCert = () => {
    const newCert: CertificationItem = {
      id: `cert-${Date.now()}`,
      title: 'Nama Sertifikasi / Pelatihan',
      year: String(new Date().getFullYear()),
      issuer: 'Lembaga Penerbit',
      description: 'Kompetensi utama yang dipelajari.',
    };
    onUpdateData((prev) => ({ ...prev, certifications: [newCert, ...prev.certifications] }));
  };

  const handleUpdateCert = (id: string, patch: Partial<CertificationItem>) => {
    onUpdateData((prev) => ({
      ...prev,
      certifications: prev.certifications.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  };

  const handleDeleteCert = (id: string) => {
    onUpdateData((prev) => ({
      ...prev,
      certifications: prev.certifications.filter((c) => c.id !== id),
    }));
  };

  const tabs: { key: EditorTab; label: string }[] = [
    { key: 'profile', label: 'Profil & Foto' },
    { key: 'projects', label: 'Proyek' },
    { key: 'gallery', label: 'Galeri Foto' },
    { key: 'about', label: 'Tentang' },
    { key: 'experience', label: 'Pengalaman' },
    { key: 'skills', label: 'Keahlian' },
    { key: 'theme', label: 'Tampilan' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-zinc-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Editor Portofolio"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-xl h-full bg-[#FAF9F7] dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4 bg-white dark:bg-zinc-950">
          <div>
            <h2 className="font-display text-base font-bold text-zinc-900 dark:text-zinc-100">
              Editor Portofolio &amp; Foto
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Perubahan teks dan foto otomatis tersimpan di peramban.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup editor"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex items-center gap-1 overflow-x-auto">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  onChangeTab(tab.key);
                  if (tab.key !== 'projects') onSelectProject(null);
                  if (tab.key !== 'gallery') onSelectGallery(null);
                  if (tab.key !== 'experience') onSelectExperience(null);
                }}
                style={
                  isActive
                    ? { backgroundColor: palette.hex, color: palette.textOnAccent }
                    : undefined
                }
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? ''
                    : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB: PROFILE & HERO */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <PhotoUploadControl
                label="Foto Profil Utama (Hero)"
                imageUrl={data.profile.heroImage}
                imageFit={data.profile.heroImageFit}
                onChangeImage={(url) => updateProfileField('heroImage', url)}
                onChangeFit={(fit) => updateProfileField('heroImageFit', fit)}
                onNotify={onNotify}
                aspectClass="aspect-[4/3]"
              />

              <div>
                <label className={LABEL_CLASS}>Keterangan Foto Profil (Opsional)</label>
                <input
                  type="text"
                  value={data.profile.heroImageCaption}
                  onChange={(e) => updateProfileField('heroImageCaption', e.target.value)}
                  placeholder="Contoh: Dzakiyah Alya Huwaida · Wisuda UGM 2026"
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-4 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Identitas &amp; Tajuk Utama
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={LABEL_CLASS}>Nama Merek (Header)</label>
                    <input
                      type="text"
                      value={data.profile.brandName}
                      onChange={(e) => updateProfileField('brandName', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Nama Lengkap</label>
                    <input
                      type="text"
                      value={data.profile.fullName}
                      onChange={(e) => updateProfileField('fullName', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Bidang / Peran</label>
                    <input
                      type="text"
                      value={data.profile.role}
                      onChange={(e) => updateProfileField('role', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Tagline</label>
                    <input
                      type="text"
                      value={data.profile.tagline}
                      onChange={(e) => updateProfileField('tagline', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Lokasi</label>
                    <input
                      type="text"
                      value={data.profile.location}
                      onChange={(e) => updateProfileField('location', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Label Tombol CTA</label>
                    <input
                      type="text"
                      value={data.profile.ctaLabel}
                      onChange={(e) => updateProfileField('ctaLabel', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div>
                  <label className={LABEL_CLASS}>Keterangan Kesiapan Penempatan</label>
                  <input
                    type="text"
                    value={data.profile.relocationNote}
                    onChange={(e) => updateProfileField('relocationNote', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className={LABEL_CLASS}>Tulisan di Atas Nama (Kicker)</label>
                  <input
                    type="text"
                    value={data.profile.heroKicker}
                    onChange={(e) => updateProfileField('heroKicker', e.target.value)}
                    placeholder="PORTOFOLIO"
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className={LABEL_CLASS}>Nama / Judul Utama Hero</label>
                  <textarea
                    rows={2}
                    value={data.profile.headline}
                    onChange={(e) => updateProfileField('headline', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>

                <div>
                  <label className={LABEL_CLASS}>Ringkasan Singkat Hero</label>
                  <textarea
                    rows={3}
                    value={data.profile.bio}
                    onChange={(e) => updateProfileField('bio', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    Sorotan Angka / Pencapaian
                  </h3>
                  <button
                    type="button"
                    onClick={handleAddStat}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah</span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  {data.stats.map((stat) => (
                    <div
                      key={stat.id}
                      className="p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-2"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={stat.value}
                          onChange={(e) => handleUpdateStat(stat.id, { value: e.target.value })}
                          placeholder="Angka"
                          className={`${INPUT_CLASS} w-32 font-mono-tabular`}
                        />
                        <input
                          type="text"
                          value={stat.label}
                          onChange={(e) => handleUpdateStat(stat.id, { label: e.target.value })}
                          placeholder="Label"
                          className={INPUT_CLASS}
                        />
                        <button
                          type="button"
                          onClick={() => handleDeleteStat(stat.id)}
                          aria-label="Hapus statistik"
                          className="p-2 text-zinc-500 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={stat.context}
                        onChange={(e) => handleUpdateStat(stat.id, { context: e.target.value })}
                        placeholder="Keterangan singkat"
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Contacts */}
              <div className="space-y-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Kontak &amp; Tautan
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={LABEL_CLASS}>Email</label>
                    <input
                      type="email"
                      value={data.profile.socials.email}
                      onChange={(e) => updateSocialField('email', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Telepon / WhatsApp</label>
                    <input
                      type="text"
                      value={data.profile.socials.phone}
                      onChange={(e) => updateSocialField('phone', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>LinkedIn URL</label>
                    <input
                      type="url"
                      value={data.profile.socials.linkedin}
                      onChange={(e) => updateSocialField('linkedin', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Situs Web (Opsional)</label>
                    <input
                      type="url"
                      value={data.profile.socials.website}
                      onChange={(e) => updateSocialField('website', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>GitHub URL (Opsional)</label>
                    <input
                      type="url"
                      value={data.profile.socials.github}
                      onChange={(e) => updateSocialField('github', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Instagram URL (Opsional)</label>
                    <input
                      type="url"
                      value={data.profile.socials.instagram}
                      onChange={(e) => updateSocialField('instagram', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="space-y-5">
              {activeProject ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectProject(null)}
                      className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
                    >
                      &larr; Kembali ke Daftar Proyek
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(activeProject.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus Proyek</span>
                    </button>
                  </div>

                  <PhotoUploadControl
                    label="Foto / Tangkapan Layar Proyek"
                    imageUrl={activeProject.imageUrl}
                    imageFit={activeProject.imageFit}
                    onChangeImage={(url) => handleUpdateProject(activeProject.id, { imageUrl: url })}
                    onChangeFit={(fit) => handleUpdateProject(activeProject.id, { imageFit: fit })}
                    onNotify={onNotify}
                    presets={PRESET_PORTFOLIO_IMAGES}
                    aspectClass="aspect-video"
                  />

                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                    <div>
                      <label className={LABEL_CLASS}>Label Nomor / Alat</label>
                      <input
                        type="text"
                        value={activeProject.badge}
                        onChange={(e) =>
                          handleUpdateProject(activeProject.id, { badge: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Kategori</label>
                      <input
                        type="text"
                        value={activeProject.category}
                        onChange={(e) =>
                          handleUpdateProject(activeProject.id, { category: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2">
                      <label className={LABEL_CLASS}>Judul Proyek</label>
                      <input
                        type="text"
                        value={activeProject.title}
                        onChange={(e) =>
                          handleUpdateProject(activeProject.id, { title: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Tahun</label>
                      <input
                        type="text"
                        value={activeProject.year}
                        onChange={(e) =>
                          handleUpdateProject(activeProject.id, { year: e.target.value })
                        }
                        className={`${INPUT_CLASS} font-mono-tabular`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Ringkasan Kartu</label>
                    <textarea
                      rows={2}
                      value={activeProject.summary}
                      onChange={(e) =>
                        handleUpdateProject(activeProject.id, { summary: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Deskripsi Detail (Modal)</label>
                    <textarea
                      rows={3}
                      value={activeProject.description}
                      onChange={(e) =>
                        handleUpdateProject(activeProject.id, { description: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>
                      Poin Ringkasan Hasil Analisis (1 baris per poin)
                    </label>
                    <textarea
                      rows={3}
                      value={bulletsDraft}
                      onChange={(e) => {
                        setBulletsDraft(e.target.value);
                        const list = e.target.value
                          .split('\n')
                          .map((s) => s.trim())
                          .filter(Boolean);
                        handleUpdateProject(activeProject.id, { bullets: list });
                      }}
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Perangkat / Topik (pisahkan dengan koma)</label>
                    <input
                      type="text"
                      value={toolsDraft}
                      onChange={(e) => {
                        setToolsDraft(e.target.value);
                        const list = e.target.value
                          .split(',')
                          .map((item) => item.trim())
                          .filter(Boolean);
                        handleUpdateProject(activeProject.id, { tools: list });
                      }}
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Tautan Eksternal (Opsional)</label>
                    <input
                      type="url"
                      value={activeProject.liveUrl}
                      onChange={(e) =>
                        handleUpdateProject(activeProject.id, { liveUrl: e.target.value })
                      }
                      placeholder="https://..."
                      className={INPUT_CLASS}
                    />
                  </div>

                  <label className="flex items-center gap-2.5 text-sm text-zinc-800 dark:text-zinc-200 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={activeProject.featured}
                      onChange={(e) =>
                        handleUpdateProject(activeProject.id, { featured: e.target.checked })
                      }
                      className="w-4 h-4 rounded border-zinc-300"
                    />
                    <span>Tampilkan lebar penuh (unggulan)</span>
                  </label>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                      Daftar Proyek Portofolio ({data.projects.length})
                    </h3>
                    <button
                      type="button"
                      onClick={handleCreateProject}
                      style={{ backgroundColor: palette.hex, color: palette.textOnAccent }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg hover:opacity-90 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Proyek</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {data.projects.map((proj, index) => (
                      <div
                        key={proj.id}
                        className="flex items-center gap-3 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60"
                      >
                        <div className="w-16 h-12 rounded-lg overflow-hidden bg-zinc-100 dark:bg-zinc-900 shrink-0">
                          <ResilientImage
                            src={proj.imageUrl}
                            alt={proj.title}
                            fallbackTitle={proj.badge}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                            {proj.title}
                          </p>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                            {proj.badge} · {proj.category}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => handleMoveProject(index, -1)}
                            disabled={index === 0}
                            aria-label="Naikkan urutan"
                            className="p-1.5 rounded text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveProject(index, 1)}
                            disabled={index === data.projects.length - 1}
                            aria-label="Turunkan urutan"
                            className="p-1.5 rounded text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-30 cursor-pointer"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onSelectProject(proj.id)}
                            aria-label="Edit proyek"
                            className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteProject(proj.id)}
                            aria-label="Hapus proyek"
                            className="p-1.5 rounded text-zinc-500 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB: GALLERY PHOTOS */}
          {activeTab === 'gallery' && (
            <div className="space-y-5">
              {activeGalleryItem ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectGallery(null)}
                      className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
                    >
                      &larr; Kembali ke Galeri Foto
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteGallery(activeGalleryItem.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus Foto</span>
                    </button>
                  </div>

                  <PhotoUploadControl
                    label="Foto Dokumentasi / Sertifikat / Kegiatan"
                    imageUrl={activeGalleryItem.imageUrl}
                    imageFit={activeGalleryItem.imageFit}
                    onChangeImage={(url) =>
                      handleUpdateGallery(activeGalleryItem.id, { imageUrl: url })
                    }
                    onChangeFit={(fit) =>
                      handleUpdateGallery(activeGalleryItem.id, { imageFit: fit })
                    }
                    onNotify={onNotify}
                    aspectClass="aspect-[4/3]"
                  />

                  <div>
                    <label className={LABEL_CLASS}>Judul Foto</label>
                    <input
                      type="text"
                      value={activeGalleryItem.title}
                      onChange={(e) =>
                        handleUpdateGallery(activeGalleryItem.id, { title: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLASS}>Kategori</label>
                      <input
                        type="text"
                        value={activeGalleryItem.category}
                        onChange={(e) =>
                          handleUpdateGallery(activeGalleryItem.id, { category: e.target.value })
                        }
                        placeholder="Dokumentasi, Sertifikat, Peta..."
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Tanggal / Tahun</label>
                      <input
                        type="text"
                        value={activeGalleryItem.date}
                        onChange={(e) =>
                          handleUpdateGallery(activeGalleryItem.id, { date: e.target.value })
                        }
                        className={`${INPUT_CLASS} font-mono-tabular`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Keterangan / Catatan</label>
                    <textarea
                      rows={3}
                      value={activeGalleryItem.caption}
                      onChange={(e) =>
                        handleUpdateGallery(activeGalleryItem.id, { caption: e.target.value })
                      }
                      placeholder="Ceritakan konteks foto ini..."
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                        Galeri Foto &amp; Dokumentasi ({data.gallery.length})
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        Tambahkan foto kegiatan magang, survei lapangan, peta, atau sertifikat.
                      </p>
                    </div>
                    <input
                      ref={multiGalleryRef}
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => {
                        void handleMultiPhotoUpload(e.target.files);
                        e.target.value = '';
                      }}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => multiGalleryRef.current?.click()}
                      style={{ backgroundColor: palette.hex, color: palette.textOnAccent }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg hover:opacity-90 shrink-0 cursor-pointer"
                    >
                      <ImagePlus className="w-3.5 h-3.5" />
                      <span>Unggah Foto</span>
                    </button>
                  </div>

                  {data.gallery.length === 0 ? (
                    <button
                      type="button"
                      onClick={() => multiGalleryRef.current?.click()}
                      className="w-full py-10 px-4 rounded-xl border-2 border-dashed border-zinc-300 dark:border-zinc-700 text-center space-y-2 hover:border-zinc-400 dark:hover:border-zinc-600 cursor-pointer"
                    >
                      <ImagePlus className="w-7 h-7 mx-auto text-zinc-400" />
                      <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        Belum ada foto di galeri dokumentasi
                      </p>
                      <p className="text-xs text-zinc-500">
                        Klik untuk memilih satu atau beberapa foto sekaligus
                      </p>
                    </button>
                  ) : (
                    <div className="space-y-2.5">
                      {data.gallery.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-3 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60"
                        >
                          <div className="w-16 h-12 rounded-lg overflow-hidden bg-zinc-100 dark:bg-zinc-900 shrink-0">
                            <ResilientImage
                              src={item.imageUrl}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                              {item.title}
                            </p>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                              {item.category} · {item.date}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => onSelectGallery(item.id)}
                              aria-label="Edit foto"
                              className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                            >
                              <Pencil className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteGallery(item.id)}
                              aria-label="Hapus foto"
                              className="p-1.5 rounded text-zinc-500 hover:text-rose-600 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB: ABOUT & EDUCATION */}
          {activeTab === 'about' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Tentang Saya
                </h3>
                <div>
                  <label className={LABEL_CLASS}>Judul Bagian Tentang</label>
                  <input
                    type="text"
                    value={data.profile.aboutHeading}
                    onChange={(e) => updateProfileField('aboutHeading', e.target.value)}
                    className={INPUT_CLASS}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold text-zinc-600 dark:text-zinc-400">
                      Paragraf Profil
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        updateProfileField('aboutParagraphs', [
                          ...data.profile.aboutParagraphs,
                          'Paragraf baru mengenai latar belakang atau fokus kerja Anda.',
                        ])
                      }
                      className="inline-flex items-center gap-1 px-2 py-1 text-xs font-semibold rounded border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>Paragraf</span>
                    </button>
                  </div>
                  {data.profile.aboutParagraphs.map((para, idx) => (
                    <div key={idx} className="space-y-1">
                      <div className="flex items-center justify-between text-[11px] text-zinc-500">
                        <span>Paragraf {idx + 1}</span>
                        {data.profile.aboutParagraphs.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              updateProfileField(
                                'aboutParagraphs',
                                data.profile.aboutParagraphs.filter((_, i) => i !== idx)
                              )
                            }
                            className="text-rose-600 hover:underline cursor-pointer"
                          >
                            Hapus
                          </button>
                        )}
                      </div>
                      <textarea
                        rows={4}
                        value={para}
                        onChange={(e) => {
                          const next = [...data.profile.aboutParagraphs];
                          next[idx] = e.target.value;
                          updateProfileField('aboutParagraphs', next);
                        }}
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    Riwayat Pendidikan
                  </h3>
                  <button
                    type="button"
                    onClick={handleAddEducation}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambah</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {data.education.map((edu) => (
                    <div
                      key={edu.id}
                      className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={edu.institution}
                          onChange={(e) =>
                            handleUpdateEducation(edu.id, { institution: e.target.value })
                          }
                          placeholder="Nama Institusi"
                          className={`${INPUT_CLASS} font-semibold`}
                        />
                        <button
                          type="button"
                          onClick={() => handleDeleteEducation(edu.id)}
                          aria-label="Hapus pendidikan"
                          className="p-2 text-zinc-500 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => handleUpdateEducation(edu.id, { degree: e.target.value })}
                        placeholder="Jurusan / Program Studi"
                        className={INPUT_CLASS}
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={edu.period}
                          onChange={(e) =>
                            handleUpdateEducation(edu.id, { period: e.target.value })
                          }
                          placeholder="Periode"
                          className={`${INPUT_CLASS} font-mono-tabular`}
                        />
                        <input
                          type="text"
                          value={edu.scoreLabel}
                          onChange={(e) =>
                            handleUpdateEducation(edu.id, { scoreLabel: e.target.value })
                          }
                          placeholder="IPK / Nilai"
                          className={INPUT_CLASS}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: EXPERIENCE */}
          {activeTab === 'experience' && (
            <div className="space-y-5">
              {activeExperience ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectExperience(null)}
                      className="text-xs font-semibold text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 cursor-pointer"
                    >
                      &larr; Kembali ke Daftar Pengalaman
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteExperience(activeExperience.id)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>

                  <PhotoUploadControl
                    label="Foto Dokumentasi Kegiatan (Opsional)"
                    imageUrl={activeExperience.photoUrl}
                    onChangeImage={(url) =>
                      handleUpdateExperience(activeExperience.id, { photoUrl: url })
                    }
                    onNotify={onNotify}
                    aspectClass="aspect-video"
                  />

                  {activeExperience.photoUrl && (
                    <div>
                      <label className={LABEL_CLASS}>Keterangan Foto</label>
                      <input
                        type="text"
                        value={activeExperience.photoCaption}
                        onChange={(e) =>
                          handleUpdateExperience(activeExperience.id, {
                            photoCaption: e.target.value,
                          })
                        }
                        placeholder="Misal: Dokumentasi FGD di BAPPEDA..."
                        className={INPUT_CLASS}
                      />
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3 pt-2 border-t border-zinc-200 dark:border-zinc-800">
                    <div>
                      <label className={LABEL_CLASS}>Jenis Kegiatan</label>
                      <input
                        type="text"
                        value={activeExperience.kind}
                        onChange={(e) =>
                          handleUpdateExperience(activeExperience.id, { kind: e.target.value })
                        }
                        placeholder="Magang / Proyek / Organisasi"
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Periode</label>
                      <input
                        type="text"
                        value={activeExperience.period}
                        onChange={(e) =>
                          handleUpdateExperience(activeExperience.id, { period: e.target.value })
                        }
                        className={`${INPUT_CLASS} font-mono-tabular`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Peran / Judul Proyek</label>
                    <input
                      type="text"
                      value={activeExperience.role}
                      onChange={(e) =>
                        handleUpdateExperience(activeExperience.id, { role: e.target.value })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className={LABEL_CLASS}>Instansi / Organisasi</label>
                      <input
                        type="text"
                        value={activeExperience.organization}
                        onChange={(e) =>
                          handleUpdateExperience(activeExperience.id, {
                            organization: e.target.value,
                          })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                    <div>
                      <label className={LABEL_CLASS}>Lokasi</label>
                      <input
                        type="text"
                        value={activeExperience.location}
                        onChange={(e) =>
                          handleUpdateExperience(activeExperience.id, { location: e.target.value })
                        }
                        className={INPUT_CLASS}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>
                      Uraian Tugas &amp; Pencapaian (1 baris per poin)
                    </label>
                    <textarea
                      rows={5}
                      value={activeExperience.bullets.join('\n')}
                      onChange={(e) =>
                        handleUpdateExperience(activeExperience.id, {
                          bullets: e.target.value
                            .split('\n')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>

                  <div>
                    <label className={LABEL_CLASS}>Topik / Fokus (pisahkan dengan koma)</label>
                    <input
                      type="text"
                      value={activeExperience.tags.join(', ')}
                      onChange={(e) =>
                        handleUpdateExperience(activeExperience.id, {
                          tags: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                      Pengalaman &amp; Proyek ({data.experiences.length})
                    </h3>
                    <button
                      type="button"
                      onClick={handleAddExperience}
                      style={{ backgroundColor: palette.hex, color: palette.textOnAccent }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg hover:opacity-90 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Tambah Pengalaman</span>
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {data.experiences.map((exp) => (
                      <div
                        key={exp.id}
                        className="flex items-center gap-3 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60"
                      >
                        {exp.photoUrl && (
                          <div className="w-14 h-11 rounded-lg overflow-hidden shrink-0 bg-zinc-100">
                            <img
                              src={exp.photoUrl}
                              alt={exp.role}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                            {exp.organization}
                          </p>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                            {exp.kind} · {exp.period}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => onSelectExperience(exp.id)}
                            aria-label="Edit pengalaman"
                            className="p-1.5 rounded text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
                          >
                            <Pencil className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteExperience(exp.id)}
                            aria-label="Hapus pengalaman"
                            className="p-1.5 rounded text-zinc-500 hover:text-rose-600 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB: SKILLS & CERTIFICATIONS */}
          {activeTab === 'skills' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    Kelompok Keahlian &amp; Perangkat
                  </h3>
                  <button
                    type="button"
                    onClick={handleAddSkillGroup}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Kelompok</span>
                  </button>
                </div>

                {data.skillGroups.map((group) => (
                  <div
                    key={group.id}
                    className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-2.5"
                  >
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={group.title}
                        onChange={(e) =>
                          handleUpdateSkillGroup(group.id, { title: e.target.value })
                        }
                        className={`${INPUT_CLASS} font-semibold`}
                      />
                      <button
                        type="button"
                        onClick={() => handleDeleteSkillGroup(group.id)}
                        aria-label="Hapus kelompok keahlian"
                        className="p-2 text-zinc-500 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={group.items.join(', ')}
                      onChange={(e) =>
                        handleUpdateSkillGroup(group.id, {
                          items: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      placeholder="Pisahkan keahlian dengan koma..."
                      className={INPUT_CLASS}
                    />
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Sorotan Kompetensi Teknis
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={data.skillHighlight.badge}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        skillHighlight: { ...prev.skillHighlight, badge: e.target.value },
                      }))
                    }
                    placeholder="Label"
                    className={INPUT_CLASS}
                  />
                  <input
                    type="text"
                    value={data.skillHighlight.title}
                    onChange={(e) =>
                      onUpdateData((prev) => ({
                        ...prev,
                        skillHighlight: { ...prev.skillHighlight, title: e.target.value },
                      }))
                    }
                    placeholder="Judul"
                    className={INPUT_CLASS}
                  />
                </div>
                <textarea
                  rows={3}
                  value={data.skillHighlight.description}
                  onChange={(e) =>
                    onUpdateData((prev) => ({
                      ...prev,
                      skillHighlight: { ...prev.skillHighlight, description: e.target.value },
                    }))
                  }
                  className={INPUT_CLASS}
                />
              </div>

              <div className="space-y-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    Sertifikasi &amp; Pelatihan
                  </h3>
                  <button
                    type="button"
                    onClick={handleAddCert}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-md border border-zinc-300 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Sertifikasi</span>
                  </button>
                </div>

                <div className="space-y-3">
                  {data.certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 space-y-2.5"
                    >
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={cert.title}
                          onChange={(e) => handleUpdateCert(cert.id, { title: e.target.value })}
                          placeholder="Judul Sertifikasi"
                          className={`${INPUT_CLASS} font-semibold`}
                        />
                        <input
                          type="text"
                          value={cert.year}
                          onChange={(e) => handleUpdateCert(cert.id, { year: e.target.value })}
                          placeholder="Tahun"
                          className={`${INPUT_CLASS} w-20 font-mono-tabular`}
                        />
                        <button
                          type="button"
                          onClick={() => handleDeleteCert(cert.id)}
                          aria-label="Hapus sertifikasi"
                          className="p-2 text-zinc-500 hover:text-rose-600 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <input
                        type="text"
                        value={cert.issuer}
                        onChange={(e) => handleUpdateCert(cert.id, { issuer: e.target.value })}
                        placeholder="Instansi Penerbit"
                        className={INPUT_CLASS}
                      />
                      <textarea
                        rows={2}
                        value={cert.description}
                        onChange={(e) =>
                          handleUpdateCert(cert.id, { description: e.target.value })
                        }
                        placeholder="Deskripsi materi"
                        className={INPUT_CLASS}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB: THEME */}
          {activeTab === 'theme' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Mode Latar
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateData((prev) => ({
                        ...prev,
                        theme: { ...prev.theme, mode: 'light' },
                      }))
                    }
                    className={`flex items-center justify-center gap-2 p-3.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                      data.theme.mode === 'light'
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    <Sun className="w-4 h-4" />
                    <span>Terang</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateData((prev) => ({
                        ...prev,
                        theme: { ...prev.theme, mode: 'dark' },
                      }))
                    }
                    className={`flex items-center justify-center gap-2 p-3.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer ${
                      data.theme.mode === 'dark'
                        ? 'border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                        : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300'
                    }`}
                  >
                    <Moon className="w-4 h-4" />
                    <span>Gelap</span>
                  </button>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <h3 className="font-display text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Warna Aksen Utama
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {(Object.keys(ACCENT_PALETTES) as AccentColorKey[]).map((key) => {
                    const item = ACCENT_PALETTES[key];
                    const selected = data.theme.accent === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() =>
                          onUpdateData((prev) => ({
                            ...prev,
                            theme: { ...prev.theme, accent: key },
                          }))
                        }
                        className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                          selected
                            ? 'border-zinc-900 dark:border-zinc-100 bg-white dark:bg-zinc-900 shadow-sm'
                            : 'border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/40 hover:bg-white dark:hover:bg-zinc-900'
                        }`}
                      >
                        <span
                          className="w-5 h-5 rounded-md shrink-0"
                          style={{ backgroundColor: item.hex }}
                        />
                        <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                          {item.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-3.5 border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 flex items-center justify-between">
          <span className="text-xs text-zinc-500 dark:text-zinc-400">
            Tersimpan otomatis secara lokal
          </span>
          <button
            type="button"
            onClick={onClose}
            style={{ backgroundColor: palette.hex, color: palette.textOnAccent }}
            className="px-4 py-2 text-xs font-semibold rounded-lg hover:opacity-90 cursor-pointer"
          >
            Terapkan &amp; Tutup
          </button>
        </div>
      </aside>
    </div>
  );
};
