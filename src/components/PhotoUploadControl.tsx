import React, { useRef, useState } from 'react';
import { ImagePlus, Trash2, UploadCloud } from 'lucide-react';
import { ImageFitMode } from '../types/portfolio';
import { compressImageFile } from '../utils/storage';

interface PhotoUploadControlProps {
  label: string;
  imageUrl: string;
  imageFit?: ImageFitMode;
  onChangeImage: (nextUrl: string) => void;
  onChangeFit?: (nextFit: ImageFitMode) => void;
  onNotify: (msg: string) => void;
  presets?: { label: string; url: string }[];
  aspectClass?: string;
}

export const PhotoUploadControl: React.FC<PhotoUploadControlProps> = ({
  label,
  imageUrl,
  imageFit = 'cover',
  onChangeImage,
  onChangeFit,
  onNotify,
  presets,
  aspectClass = 'aspect-video',
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const processFile = async (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onNotify('Pilih berkas gambar (JPG, PNG, atau WebP).');
      return;
    }
    try {
      const dataUrl = await compressImageFile(file);
      onChangeImage(dataUrl);
      onNotify('Foto berhasil diunggah dan disimpan.');
    } catch {
      onNotify('Gagal memproses foto. Coba gunakan berkas JPG/PNG/WebP lain.');
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <label className="block text-xs font-semibold text-zinc-600 dark:text-zinc-400">
          {label}
        </label>
        {onChangeFit && (
          <div className="inline-flex items-center rounded-md border border-zinc-200 dark:border-zinc-700 p-0.5 text-[11px]">
            <button
              type="button"
              onClick={() => onChangeFit('cover')}
              className={`px-2 py-0.5 rounded cursor-pointer ${
                imageFit === 'cover'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              Penuh
            </button>
            <button
              type="button"
              onClick={() => onChangeFit('contain')}
              className={`px-2 py-0.5 rounded cursor-pointer ${
                imageFit === 'contain'
                  ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900 font-semibold'
                  : 'text-zinc-600 dark:text-zinc-400'
              }`}
            >
              Utuh
            </button>
          </div>
        )}
      </div>

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          const file = e.dataTransfer.files?.[0];
          void processFile(file);
        }}
        className={`relative overflow-hidden rounded-xl border transition-colors ${
          isDragging
            ? 'border-amber-600 bg-amber-50/70 dark:bg-amber-950/20'
            : 'border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900'
        } ${aspectClass}`}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={label}
            className={`w-full h-full ${
              imageFit === 'contain' ? 'object-contain bg-zinc-950' : 'object-cover'
            }`}
          />
        ) : (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="w-full h-full flex flex-col items-center justify-center gap-2 p-4 text-center text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 cursor-pointer"
          >
            <UploadCloud className="w-6 h-6 opacity-75" strokeWidth={1.6} />
            <span className="text-xs font-medium">
              Seret foto ke sini atau klik untuk mengunggah
            </span>
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={(e) => {
            void processFile(e.target.files?.[0]);
            e.target.value = '';
          }}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
        >
          <ImagePlus className="w-3.5 h-3.5" />
          <span>{imageUrl ? 'Ganti Foto' : 'Unggah Foto'}</span>
        </button>

        {imageUrl && (
          <button
            type="button"
            onClick={() => {
              onChangeImage('');
              onNotify('Foto dihapus.');
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Hapus Foto</span>
          </button>
        )}

        {presets && presets.length > 0 && (
          <select
            value=""
            onChange={(e) => {
              if (e.target.value) {
                onChangeImage(e.target.value);
                onNotify('Gambar bawaan dipilih.');
              }
            }}
            className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-2.5 py-1.5 text-xs text-zinc-700 dark:text-zinc-300"
          >
            <option value="">Pilih gambar bawaan...</option>
            {presets.map((preset) => (
              <option key={preset.url} value={preset.url}>
                {preset.label}
              </option>
            ))}
          </select>
        )}
      </div>

      <input
        type="url"
        placeholder="Atau tempel URL gambar..."
        value={imageUrl.startsWith('data:') ? '' : imageUrl}
        onChange={(e) => onChangeImage(e.target.value)}
        className="w-full rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-xs text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100"
      />
    </div>
  );
};
