import { useState } from 'react';
import type { ProductCategory } from '../data/products';

interface SizeGuideModalProps {
  open: boolean;
  initialCategory?: ProductCategory;
  onClose: () => void;
}

type GuideTab = 'Outerwear' | 'Fleece' | 'Shorts' | 'Headwear & Accessories';

const GUIDE_TABS: GuideTab[] = ['Outerwear', 'Fleece', 'Shorts', 'Headwear & Accessories'];

const TABLES: Record<
  GuideTab,
  {
    headers: string[];
    rows: { size: string; valuesIn: string[]; valuesCm: string[] }[];
    note: string;
  }
> = {
  Outerwear: {
    headers: ['Size', 'Chest', 'Body Length', 'Sleeve', 'Shoulder'],
    rows: [
      { size: 'XS', valuesIn: ['44.0"', '25.5"', '24.5"', '19.5"'], valuesCm: ['111.8', '64.8', '62.2', '49.5'] },
      { size: 'S', valuesIn: ['46.0"', '26.25"', '25.0"', '20.25"'], valuesCm: ['116.8', '66.7', '63.5', '51.4'] },
      { size: 'M', valuesIn: ['48.0"', '27.0"', '25.5"', '21.0"'], valuesCm: ['121.9', '68.6', '64.8', '53.3'] },
      { size: 'L', valuesIn: ['50.0"', '27.75"', '26.0"', '21.75"'], valuesCm: ['127.0', '70.5', '66.0', '55.2'] },
      { size: 'XL', valuesIn: ['53.0"', '28.5"', '26.5"', '22.5"'], valuesCm: ['134.6', '72.4', '67.3', '57.2'] },
      { size: 'XXL', valuesIn: ['56.0"', '29.25"', '27.0"', '23.25"'], valuesCm: ['142.2', '74.3', '68.6', '59.1'] },
    ],
    note: 'Relaxed boxy varsity fit. Take your normal size for intended drape.',
  },
  Fleece: {
    headers: ['Size', 'Chest', 'Body Length', 'Sleeve'],
    rows: [
      { size: 'XS', valuesIn: ['44.5"', '26.0"', '24.0"'], valuesCm: ['113.0', '66.0', '61.0'] },
      { size: 'S', valuesIn: ['46.5"', '26.75"', '24.5"'], valuesCm: ['118.1', '67.9', '62.2'] },
      { size: 'M', valuesIn: ['48.5"', '27.5"', '25.0"'], valuesCm: ['123.2', '69.9', '63.5'] },
      { size: 'L', valuesIn: ['50.5"', '28.25"', '25.5"'], valuesCm: ['128.3', '71.8', '64.8'] },
      { size: 'XL', valuesIn: ['53.5"', '29.0"', '26.0"'], valuesCm: ['135.9', '73.7', '66.0'] },
      { size: 'XXL', valuesIn: ['56.5"', '29.75"', '26.5"'], valuesCm: ['143.5', '75.6', '67.3'] },
    ],
    note: 'Heavyweight 450GSM cotton fleece. Pre-shrunk.',
  },
  Shorts: {
    headers: ['Size', 'Waist (Relaxed)', 'Inseam', 'Outseam', 'Leg Opening'],
    rows: [
      { size: 'XS', valuesIn: ['27.0"', '5.5"', '16.5"', '11.5"'], valuesCm: ['68.6', '14.0', '41.9', '29.2'] },
      { size: 'S', valuesIn: ['29.0"', '5.75"', '17.0"', '12.0"'], valuesCm: ['73.7', '14.6', '43.2', '30.5'] },
      { size: 'M', valuesIn: ['31.0"', '6.0"', '17.5"', '12.5"'], valuesCm: ['78.7', '15.2', '44.5', '31.8'] },
      { size: 'L', valuesIn: ['33.0"', '6.25"', '18.0"', '13.0"'], valuesCm: ['83.8', '15.9', '45.7', '33.0'] },
      { size: 'XL', valuesIn: ['35.0"', '6.5"', '18.5"', '13.5"'], valuesCm: ['88.9', '16.5', '47.0', '34.3'] },
      { size: 'XXL', valuesIn: ['37.0"', '6.75"', '19.0"', '14.0"'], valuesCm: ['94.0', '17.1', '48.3', '35.6'] },
    ],
    note: 'Elasticated waistband with internal drawcord.',
  },
  'Headwear & Accessories': {
    headers: ['Item', 'Size', 'Fit Specification'],
    rows: [
      { size: 'Trucker Hats', valuesIn: ['OS', 'Adjustable snapback (55–61 cm)'], valuesCm: ['OS', 'Adjustable snapback (55–61 cm)'] },
      { size: 'Archival Socks', valuesIn: ['OS', 'Fits US Men 8–12 / EU 41–46'], valuesCm: ['OS', 'Fits US Men 8–12 / EU 41–46'] },
    ],
    note: 'All headwear and archival socks are produced in One Size (OS).',
  },
};

function mapCategoryToTab(cat?: ProductCategory): GuideTab {
  if (cat === 'Outerwear') return 'Outerwear';
  if (cat === 'Fleece') return 'Fleece';
  if (cat === 'Shorts') return 'Shorts';
  return 'Headwear & Accessories';
}

export default function SizeGuideModal({
  open,
  initialCategory,
  onClose,
}: SizeGuideModalProps) {
  const [unit, setUnit] = useState<'IN' | 'CM'>('IN');
  const [activeTab, setActiveTab] = useState<GuideTab>(() => mapCategoryToTab(initialCategory));

  if (!open) return null;

  const current = TABLES[activeTab];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onClick={onClose} />

      <div className="relative bg-white text-[#333333] border border-[#e5e5e5] w-full max-w-2xl p-6 md:p-8 z-10 max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Size Guide"
          className="absolute top-5 right-5 text-[#666666] hover:text-[#111111] transition-colors"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 mb-6 border-b border-[#e5e5e5]">
          <div>
            <span className="kith-micro text-[#666666] block mb-1.5">Sizing</span>
            <h2 className="kith-heading text-[28px] md:text-[34px] text-[#111111]">
              Size Guide
            </h2>
          </div>

          <div className="flex items-center border border-[#cccccc] w-fit">
            {(['IN', 'CM'] as const).map((u) => (
              <button
                key={u}
                type="button"
                onClick={() => setUnit(u)}
                className={`px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                  unit === u
                    ? 'bg-[#111111] text-white'
                    : 'bg-white text-[#666666] hover:text-[#111111]'
                }`}
              >
                {u}
              </button>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-5 mb-6 border-b border-[#e5e5e5] pb-3">
          {GUIDE_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`text-[10px] uppercase tracking-[0.16em] pb-1 border-b transition-colors ${
                activeTab === tab
                  ? 'text-[#111111] border-[#111111] font-semibold'
                  : 'text-[#666666] border-transparent hover:text-[#111111]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Measurement Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-[12px]">
            <thead>
              <tr className="bg-[#f2f2f2] border-y border-[#e5e5e5]">
                {current.headers.map((h) => (
                  <th
                    key={h}
                    className="py-3 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#111111]"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e5e5]">
              {current.rows.map((row) => {
                const vals = unit === 'IN' ? row.valuesIn : row.valuesCm;
                return (
                  <tr key={row.size} className="hover:bg-[#fafafa]">
                    <td className="py-3 px-3 font-medium text-[#111111]">{row.size}</td>
                    {vals.map((v, i) => (
                      <td key={i} className="py-3 px-3 text-[#555555]">
                        {v}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-5 text-[11px] text-[#666666] leading-relaxed">{current.note}</p>
      </div>
    </div>
  );
}
