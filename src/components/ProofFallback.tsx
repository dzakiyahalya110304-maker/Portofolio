import React from 'react';
import { ImageOff } from 'lucide-react';
import { FallbackKind } from '../types/portfolio';

interface ProofFallbackProps {
  kind?: FallbackKind;
  title: string;
  className?: string;
}

export const ProofFallback: React.FC<ProofFallbackProps> = ({
  kind = 'generic',
  title,
  className = '',
}) => {
  if (kind === 'eviews') {
    return (
      <div
        className={`w-full h-full p-4 sm:p-5 flex flex-col justify-between bg-slate-900 text-slate-200 font-mono text-xs ${className}`}
      >
        <div className="flex items-center justify-between border-b border-slate-700 pb-2">
          <span className="font-semibold text-white">
            EViews 13 · Equation &amp; Runtun Waktu
          </span>
          <span className="text-[11px] text-amber-200 font-mono-tabular">Adj. R² = 0.8914</span>
        </div>
        <pre className="text-[11px] leading-relaxed text-amber-200 overflow-x-auto my-auto py-2">
{`Dependent Variable: GRDP_GROWTH
Method: Least Squares | Sample: 2015Q1 2025Q4

Variable      Coefficient   Std. Error   t-Statistic   Prob.
C                1.842105     0.410211      4.490628  0.0001
INVESTMENT       0.314520     0.068410      4.597573  0.0000
INFLATION       -0.219408     0.075120     -2.920767  0.0058`}
        </pre>
        <div className="flex items-center justify-between pt-2 border-t border-slate-700 text-[11px] text-slate-400">
          <span>Durbin-Watson stat: 1.964</span>
          <span className="text-emerald-400">F-statistic: 64.28 (0.0000)</span>
        </div>
      </div>
    );
  }

  if (kind === 'stata') {
    return (
      <div
        className={`w-full h-full p-4 sm:p-5 flex flex-col justify-between bg-slate-950 text-slate-200 font-mono text-xs ${className}`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="font-semibold text-white">Stata 17 · Regresi Data Panel</span>
          <span className="text-[11px] text-amber-200 font-mono-tabular">R² within = 0.7842</span>
        </div>
        <pre className="text-[11px] leading-relaxed text-emerald-300 overflow-x-auto my-auto py-2">
{`. xtreg poverty_rate ln_grdp edu_index infra_spend, fe robust

Variable    |   Coef.    Std. Err.      t    P>|t|
------------+---------------------------------------
ln_grdp     |  -2.4182     0.5120    -4.72   0.000
edu_index   |  -0.3891     0.0945    -4.12   0.000
infra_spend |  -0.1420     0.0481    -2.95   0.004`}
        </pre>
        <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[11px] text-slate-400">
          <span>Model Efek Tetap</span>
          <span className="text-emerald-400">Prob &gt; F = 0.0000</span>
        </div>
      </div>
    );
  }

  if (kind === 'bigquery') {
    return (
      <div
        className={`w-full h-full p-4 sm:p-5 flex flex-col justify-between bg-[#090E1A] text-slate-200 font-mono text-xs ${className}`}
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="font-semibold text-white">Google Cloud BigQuery · SQL</span>
          <span className="text-[11px] text-emerald-400">Kueri selesai</span>
        </div>
        <pre className="text-[11px] leading-relaxed text-sky-300 overflow-x-auto my-auto py-2">
{`SELECT
  A.pizza_name,
  SUM(A.quantity) AS total_quantity
FROM \`pizza_sales.order_details\` AS A
GROUP BY A.pizza_name
ORDER BY total_quantity DESC;`}
        </pre>
        <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-[11px] text-slate-400">
          <span>32 jenis produk teragregasi</span>
          <span className="text-amber-200">Top: 2.453 unit</span>
        </div>
      </div>
    );
  }

  if (kind === 'googlesites') {
    return (
      <div
        className={`w-full h-full p-4 sm:p-5 flex flex-col justify-between bg-slate-50 text-slate-900 ${className}`}
      >
        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
          <span className="text-xs font-bold">Google Sites · Katalog UMKM Dusun Padukan</span>
          <span className="text-[11px] text-amber-700 font-semibold">Publikasi Web</span>
        </div>
        <div className="my-auto space-y-2">
          <p className="text-sm font-bold">Katalog UMKM Dusun Padukan</p>
          <p className="text-xs text-slate-600">
            Halaman beranda, navigasi direktori, dan profil usaha mikro lokal.
          </p>
        </div>
        <div className="text-[11px] text-slate-500 border-t border-slate-200 pt-2 flex justify-between">
          <span>Beranda · Katalog UMKM</span>
          <span>sites.google.com</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 p-6 text-center ${className}`}
    >
      <ImageOff className="w-6 h-6 mb-2 opacity-60" strokeWidth={1.5} />
      <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300 max-w-[28ch] line-clamp-2">
        {title || 'Belum ada foto'}
      </span>
    </div>
  );
};
