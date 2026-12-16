import React, { useEffect } from 'react';
import { ArrowUpRight, Pencil, X } from 'lucide-react';
import { ACCENT_PALETTES } from '../data/defaultPortfolio';
import { AccentColorKey, GalleryPhotoItem, ProjectItem } from '../types/portfolio';
import { ProofFallback } from './ProofFallback';
import { ResilientImage } from './ResilientImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  galleryItem?: GalleryPhotoItem | null;
  onClose: () => void;
  isEditMode: boolean;
  onEditProject: (project: ProjectItem) => void;
  onEditGallery?: (item: GalleryPhotoItem) => void;
  accent: AccentColorKey;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  galleryItem,
  onClose,
  isEditMode,
  onEditProject,
  onEditGallery,
  accent,
}) => {
  const palette = ACCENT_PALETTES[accent];
  const isOpen = Boolean(project || galleryItem);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  if (galleryItem) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/80 backdrop-blur-sm"
        role="dialog"
        aria-modal="true"
        aria-labelledby="gallery-modal-title"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-zinc-950/95 backdrop-blur border-b border-zinc-200 dark:border-zinc-800">
            <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 truncate">
              <span>{galleryItem.category || 'Dokumentasi'}</span>
              {galleryItem.date && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{galleryItem.date}</span>
                </>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {isEditMode && onEditGallery && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onEditGallery(galleryItem);
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit Foto</span>
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup foto"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-5">
            <div className="overflow-hidden rounded-xl border border-zinc-200/80 dark:border-zinc-800 bg-zinc-950 max-h-[62vh] flex items-center justify-center">
              <ResilientImage
                src={galleryItem.imageUrl}
                alt={galleryItem.title}
                fallbackTitle={galleryItem.title}
                className="w-full max-h-[62vh] object-contain"
              />
            </div>
            <div className="space-y-1.5">
              <h2
                id="gallery-modal-title"
                className="font-display text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-100"
              >
                {galleryItem.title}
              </h2>
              {galleryItem.caption && (
                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {galleryItem.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Close Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 dark:bg-zinc-950/95 backdrop-blur border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 truncate">
            <span className="font-semibold" style={{ color: palette.hex }}>
              {project.badge}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular">{project.year}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {isEditMode && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onEditProject(project);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Ganti Foto / Edit</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-7">
          {/* Media Frame */}
          <div className="overflow-hidden rounded-xl border border-zinc-200/80 dark:border-zinc-800 aspect-video bg-zinc-950">
            {project.imageUrl ? (
              <ResilientImage
                src={project.imageUrl}
                alt={project.title}
                fallbackTitle={project.title}
                fallbackElement={
                  <ProofFallback kind={project.fallbackKind} title={project.title} />
                }
                className="w-full h-full object-contain bg-zinc-950"
              />
            ) : (
              <ProofFallback kind={project.fallbackKind} title={project.title} />
            )}
          </div>

          {/* Content Split */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-4">
              <h2
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 [text-wrap:balance]"
              >
                {project.title}
              </h2>
              <p className="text-base leading-relaxed text-zinc-700 dark:text-zinc-300">
                {project.description || project.summary}
              </p>

              {project.bullets.length > 0 && (
                <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                    Ringkasan Hasil Analisis
                  </p>
                  <ul className="space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 list-disc list-inside">
                    {project.bullets.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.fileHint && (
                <p className="text-xs text-zinc-500 dark:text-zinc-400">{project.fileHint}</p>
              )}
            </div>

            <div className="space-y-6 pt-1 md:border-l md:border-zinc-200 md:dark:border-zinc-800 md:pl-8">
              <div>
                <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-1">
                  Kategori &amp; Tahun
                </h3>
                <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                  {project.category} · <span className="font-mono-tabular">{project.year}</span>
                </p>
              </div>

              {project.tools.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mb-2">
                    Perangkat &amp; Metode
                  </h3>
                  <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300">
                    {project.tools.map((tool, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                          —
                        </span>
                        <span>{tool}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.liveUrl && (
                <div className="pt-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ backgroundColor: palette.hex, color: palette.textOnAccent }}
                    className="inline-flex items-center justify-center gap-2 w-full px-4 py-2.5 text-sm font-semibold rounded-lg hover:opacity-90 transition-opacity"
                  >
                    <span>Kunjungi Tautan</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
