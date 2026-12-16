import { ACCENT_PALETTES } from '../data/defaultPortfolio';
import { PortfolioData } from '../types/portfolio';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

async function resolveImageAsDataUri(src: string): Promise<string> {
  if (!src) return '';
  if (src.startsWith('data:')) return src;
  try {
    const response = await fetch(src);
    if (!response.ok) return src;
    const blob = await response.blob();
    return await new Promise<string>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : src);
      reader.onerror = () => resolve(src);
      reader.readAsDataURL(blob);
    });
  } catch {
    return src;
  }
}

export async function exportPortfolioHtml(data: PortfolioData): Promise<void> {
  const palette = ACCENT_PALETTES[data.theme.accent];

  const [heroImg, resolvedExperiences, resolvedProjects, resolvedGallery] = await Promise.all([
    resolveImageAsDataUri(data.profile.heroImage),
    Promise.all(
      data.experiences.map(async (exp) => ({
        ...exp,
        photoUrl: await resolveImageAsDataUri(exp.photoUrl),
      }))
    ),
    Promise.all(
      data.projects.map(async (proj) => ({
        ...proj,
        imageUrl: await resolveImageAsDataUri(proj.imageUrl),
      }))
    ),
    Promise.all(
      data.gallery.map(async (item) => ({
        ...item,
        imageUrl: await resolveImageAsDataUri(item.imageUrl),
      }))
    ),
  ]);

  const html = `<!doctype html>
<html lang="id" class="scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(data.profile.fullName)} — ${escapeHtml(data.profile.role)}</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
    body { font-family: "Plus Jakarta Sans", system-ui, sans-serif; }
    h1, h2, h3, h4 { font-family: "Bricolage Grotesque", system-ui, sans-serif; }
    code, pre, .font-mono { font-family: "JetBrains Mono", ui-monospace, monospace; }
  </style>
</head>
<body class="bg-[#FAF9F7] text-slate-900 antialiased">
  <header class="sticky top-0 z-30 bg-[#FAF9F7]/90 backdrop-blur border-b border-slate-200">
    <div class="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
      <a href="#top" class="text-lg font-bold tracking-tight whitespace-nowrap">${escapeHtml(data.profile.brandName)}</a>
      <nav class="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600">
        <a href="#tentang" class="hover:text-slate-900">Tentang</a>
        <a href="#pengalaman" class="hover:text-slate-900">Pengalaman</a>
        <a href="#portofolio" class="hover:text-slate-900">Portofolio</a>
        <a href="#keahlian" class="hover:text-slate-900">Keahlian</a>
        <a href="#kontak" class="hover:text-slate-900">Kontak</a>
      </nav>
      <a href="#kontak" style="background-color:${palette.hex};color:${palette.textOnAccent}" class="px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap">Hubungi Saya</a>
    </div>
  </header>

  <main id="top" class="max-w-6xl mx-auto px-6">
    <section class="py-14">
      <div class="max-w-4xl space-y-5">
        <p class="text-xs sm:text-sm font-medium text-slate-600">${escapeHtml(data.profile.location)} · ${escapeHtml(data.profile.role)}</p>
        <div class="flex items-center gap-4">
          ${
            heroImg
              ? `<div class="rounded-2xl overflow-hidden border border-slate-200 bg-white shrink-0"><img src="${heroImg}" alt="${escapeHtml(data.profile.fullName)}" class="block w-auto h-auto max-h-28 sm:max-h-32 max-w-[128px] sm:max-w-[144px] object-contain" /></div>`
              : ''
          }
          <div class="space-y-1.5">
            <p class="text-xs sm:text-sm font-bold uppercase tracking-[0.22em]" style="color:${palette.hex}">${escapeHtml(data.profile.heroKicker)}</p>
            <h1 class="text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-slate-900">${escapeHtml(data.profile.headline)}</h1>
          </div>
        </div>
        <p class="text-base text-slate-600 leading-relaxed max-w-2xl">${escapeHtml(data.profile.bio)}</p>
        <div class="flex flex-wrap gap-3 pt-2">
          <a href="#portofolio" style="background-color:${palette.hex};color:${palette.textOnAccent}" class="px-5 py-3 text-sm font-semibold rounded-lg">${escapeHtml(data.profile.ctaLabel)}</a>
          ${
            data.profile.socials.linkedin
              ? `<a href="${escapeHtml(data.profile.socials.linkedin)}" target="_blank" rel="noopener noreferrer" class="px-5 py-3 text-sm font-semibold rounded-lg border border-slate-300 bg-white">LinkedIn &#8599;</a>`
              : ''
          }
        </div>
      </div>
    </section>

    <section class="py-8 border-y border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
      ${data.stats
        .map(
          (s) =>
            `<div><p class="text-2xl font-bold font-mono">${escapeHtml(s.value)}</p><p class="text-sm font-semibold mt-1">${escapeHtml(s.label)}</p><p class="text-xs text-slate-500">${escapeHtml(s.context)}</p></div>`
        )
        .join('')}
    </section>

    <section id="tentang" class="py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 border-b border-slate-200">
      <div class="lg:col-span-4 space-y-2">
        <p class="text-xs font-bold uppercase tracking-widest" style="color:${palette.hex}">Tentang Saya</p>
        <h2 class="text-2xl sm:text-3xl font-bold">${escapeHtml(data.profile.aboutHeading)}</h2>
      </div>
      <div class="lg:col-span-8 space-y-5 text-slate-600 leading-relaxed">
        ${data.profile.aboutParagraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        <div class="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          ${data.education
            .map(
              (edu) =>
                `<div class="p-4 rounded-xl border border-slate-200 bg-white"><p class="font-bold text-slate-900">${escapeHtml(edu.institution)}</p><p class="text-sm mt-0.5">${escapeHtml(edu.degree)}</p><p class="text-xs text-slate-500 mt-1">${escapeHtml(edu.period)} · ${escapeHtml(edu.scoreLabel)}</p></div>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section id="pengalaman" class="py-16 border-b border-slate-200">
      <div class="mb-10">
        <p class="text-xs font-bold uppercase tracking-widest" style="color:${palette.hex}">Pengalaman &amp; Proyek</p>
        <h2 class="text-2xl sm:text-3xl font-bold mt-1">Pengalaman Magang, Proyek Lapangan &amp; Organisasi</h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        ${resolvedExperiences
          .map(
            (exp) => `
          <article class="rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4">
            <div class="space-y-3">
              ${
                exp.photoUrl
                  ? `<img src="${exp.photoUrl}" alt="${escapeHtml(exp.photoCaption || exp.role)}" class="w-full aspect-video object-cover rounded-lg border border-slate-200" />`
                  : ''
              }
              <p class="text-xs font-medium text-slate-500">${escapeHtml(exp.kind)} · ${escapeHtml(exp.period)}</p>
              <h3 class="text-lg font-bold text-slate-900">${escapeHtml(exp.role)}</h3>
              <p class="text-sm font-semibold" style="color:${palette.hex}">${escapeHtml(exp.organization)}</p>
              <ul class="space-y-1.5 text-sm text-slate-600 list-disc ml-4">
                ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
              </ul>
            </div>
            <p class="text-xs text-slate-500 pt-3 border-t border-slate-100">${escapeHtml(exp.tags.join(' · '))}</p>
          </article>`
          )
          .join('')}
      </div>
    </section>

    <section id="portofolio" class="py-16 border-b border-slate-200">
      <div class="mb-10">
        <p class="text-xs font-bold uppercase tracking-widest" style="color:${palette.hex}">Portofolio Proyek</p>
        <h2 class="text-2xl sm:text-3xl font-bold mt-1">Analisis Data &amp; Ekonometrika</h2>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        ${resolvedProjects
          .map(
            (proj) => `
          <article class="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between">
            <div>
              ${
                proj.imageUrl
                  ? `<div class="aspect-video bg-slate-950 border-b border-slate-200"><img src="${proj.imageUrl}" alt="${escapeHtml(proj.title)}" class="w-full h-full object-${proj.imageFit === 'contain' ? 'contain' : 'cover'}" /></div>`
                  : ''
              }
              <div class="p-6 space-y-2">
                <p class="text-xs font-medium text-slate-500">${escapeHtml(proj.badge)} · ${escapeHtml(proj.category)} · ${escapeHtml(proj.year)}</p>
                <h3 class="text-lg font-bold">${escapeHtml(proj.title)}</h3>
                <p class="text-sm text-slate-600">${escapeHtml(proj.summary)}</p>
              </div>
            </div>
            <div class="px-6 pb-5 pt-3 border-t border-slate-100 text-xs text-slate-500">${escapeHtml(proj.tools.join(' · '))}</div>
          </article>`
          )
          .join('')}
      </div>
    </section>

    ${
      resolvedGallery.length > 0
        ? `<section id="galeri" class="py-16 border-b border-slate-200">
      <div class="mb-8">
        <p class="text-xs font-bold uppercase tracking-widest" style="color:${palette.hex}">Dokumentasi</p>
        <h2 class="text-2xl sm:text-3xl font-bold mt-1">Galeri Foto &amp; Sertifikat</h2>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        ${resolvedGallery
          .map(
            (g) => `<figure class="rounded-xl border border-slate-200 bg-white overflow-hidden">
          <img src="${g.imageUrl}" alt="${escapeHtml(g.title)}" class="w-full aspect-[4/3] object-${g.imageFit === 'contain' ? 'contain bg-slate-950' : 'cover'}" />
          <figcaption class="p-4 space-y-1">
            <p class="text-xs text-slate-500">${escapeHtml(g.category)} · ${escapeHtml(g.date)}</p>
            <p class="font-bold text-sm">${escapeHtml(g.title)}</p>
            ${g.caption ? `<p class="text-xs text-slate-600">${escapeHtml(g.caption)}</p>` : ''}
          </figcaption>
        </figure>`
          )
          .join('')}
      </div>
    </section>`
        : ''
    }

    <section id="keahlian" class="py-16 border-b border-slate-200 grid grid-cols-1 lg:grid-cols-12 gap-8">
      <div class="lg:col-span-7 space-y-6">
        <h2 class="text-2xl font-bold">Perangkat, Kompetensi &amp; Sertifikasi</h2>
        ${data.skillGroups
          .map(
            (sg) =>
              `<div class="space-y-2"><h3 class="text-xs font-bold uppercase tracking-wider text-slate-500">${escapeHtml(sg.title)}</h3><p class="text-sm text-slate-800">${escapeHtml(sg.items.join(' · '))}</p></div>`
          )
          .join('')}
      </div>
      <div class="lg:col-span-5 space-y-3">
        ${data.certifications
          .map(
            (c) =>
              `<div class="p-4 rounded-xl border border-slate-200 bg-white"><div class="flex justify-between text-sm font-bold"><span>${escapeHtml(c.title)}</span><span>${escapeHtml(c.year)}</span></div><p class="text-xs font-medium text-slate-500 mt-0.5">${escapeHtml(c.issuer)}</p><p class="text-xs text-slate-600 mt-1">${escapeHtml(c.description)}</p></div>`
          )
          .join('')}
      </div>
    </section>

    <section id="kontak" class="py-16">
      <h2 class="text-2xl sm:text-3xl font-bold">Mari Terhubung</h2>
      <p class="text-sm text-slate-600 mt-2">${escapeHtml(data.profile.location)} · ${escapeHtml(data.profile.relocationNote)}</p>
      <div class="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
        <div class="p-4 rounded-xl border border-slate-200 bg-white"><p class="text-xs text-slate-500">Email</p><p class="font-semibold mt-1">${escapeHtml(data.profile.socials.email)}</p></div>
        <div class="p-4 rounded-xl border border-slate-200 bg-white"><p class="text-xs text-slate-500">Telepon / WhatsApp</p><p class="font-semibold mt-1">${escapeHtml(data.profile.socials.phone)}</p></div>
        <div class="p-4 rounded-xl border border-slate-200 bg-white"><p class="text-xs text-slate-500">LinkedIn</p><p class="font-semibold mt-1 break-all">${escapeHtml(data.profile.socials.linkedin)}</p></div>
      </div>
    </section>
  </main>
</body>
</html>`;

  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const slug = (data.profile.fullName || 'portofolio')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  anchor.href = url;
  anchor.download = `portofolio-${slug || 'dzakiyah'}.html`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
