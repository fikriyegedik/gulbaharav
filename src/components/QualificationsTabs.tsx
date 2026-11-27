'use client';

import { useState } from 'react';
import { Award, Scale, Handshake, ShieldCheck, BookOpen } from 'lucide-react';

interface TabItem {
  id: string;
  label: string;
  icon: typeof Award;
  subtitle: string;
  groups: Array<{
    title: string;
    institution?: string;
    items: string[];
  }>;
}

const tabs: TabItem[] = [
  {
    id: 'bilirkisilik',
    label: 'Bilirkişilik Uzmanlıkları',
    icon: Award,
    subtitle: 'Maltepe Üniversitesi bünyesinde tamamlanan bilirkişilik uzmanlık eğitimleri',
    groups: [
      {
        title: 'Bilirkişilik Uzmanlık Eğitimleri',
        institution: 'Maltepe Üniversitesi',
        items: [
          'İş Hukuku',
          'Aile Hukuku',
          'Miras Hukuku',
          'Borçlar Hukuku',
        ],
      },
    ],
  },
  {
    id: 'arabuluculuk',
    label: 'Arabuluculuk Uzmanlıkları',
    icon: Handshake,
    subtitle: 'Genel ve uzmanlık alanlarına yönelik arabuluculuk eğitimleri',
    groups: [
      {
        title: 'Arabuluculuk Eğitimleri ve Uzmanlıkları',
        items: [
          'Sigorta Hukuku Arabuluculuk Uzmanlık Eğitimi – Maltepe Üniversitesi',
          'Banka ve Finans Hukuku Arabuluculuk Uzmanlık Eğitimi – Maltepe Üniversitesi',
          'İş Hukukunda Uzman Arabuluculuk Eğitimi – İstanbul Kültür Üniversitesi (2023)',
          'Tüketici Hukuku Arabuluculuk Eğitimi',
        ],
      },
    ],
  },
  {
    id: 'uzlastirmacilik',
    label: 'Uzlaştırmacılık',
    icon: ShieldCheck,
    subtitle: 'Ceza muhakemesi kapsamında uzlaştırmacılık eğitimi',
    groups: [
      {
        title: 'Uzlaştırmacılık Eğitimi',
        items: ['Uzlaştırma Temel Eğitimi'],
      },
    ],
  },
  {
    id: 'diger',
    label: 'Diğer Mesleki Eğitimler',
    icon: BookOpen,
    subtitle: 'Barolar, uluslararası kuruluşlar ve akademiler nezdinde alınan mesleki eğitimler',
    groups: [
      {
        title: 'Sertifika, Akademi ve Seminerler',
        items: [
          'Aile Hukukunda Mal Rejimleri Eğitimi – Ankara Barosu Avukatlık ve Staj Akademisi',
          'Vesayet Hukuku Eğitimi',
          'Tereke Temsilciliği Eğitimi',
          'Rekabet Hukuku Eğitimi',
          'Uluslararası Koruma ve Mülteci Hukuku Eğitimi – UNHCR',
          'İstanbul Barosu Çocuk Hakları eğitim ve seminerleri',
          'İstanbul Barosu mesleki eğitim ve seminerleri',
        ],
      },
    ],
  },
];

export default function QualificationsTabs() {
  const [activeTabId, setActiveTabId] = useState<string>('bilirkisilik');
  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];

  return (
    <div id="egitimler-ve-uzmanliklar" className="scroll-mt-28">
      <div className="flex items-center gap-3 mb-4">
        <Scale className="w-5 h-5 text-gold-dark" />
        <h2 className="font-serif text-h3 text-forest-dark">
          Eğitimler ve Mesleki Uzmanlıklar
        </h2>
      </div>
      <div className="gold-separator-left mb-6" />

      {/* Tab Buttons */}
      <div
        role="tablist"
        aria-label="Eğitimler ve Mesleki Uzmanlıklar"
        className="flex flex-wrap gap-2 border-b border-charcoal/10 pb-4 mb-6"
      >
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = tab.id === activeTabId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTabId(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs md:text-sm font-medium border transition-all duration-200 ${
                isActive
                  ? 'bg-forest-dark text-ivory border-forest-dark shadow-sm'
                  : 'bg-ivory/50 text-charcoal/75 border-charcoal/10 hover:border-gold hover:text-forest-dark'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-gold' : 'text-gold-dark'}`} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Panel */}
      <div
        role="tabpanel"
        className="bg-ivory/60 border border-charcoal/10 p-6 md:p-8"
      >
        <p className="text-xs uppercase tracking-[0.15em] text-gold-dark font-semibold mb-5">
          {activeTab.subtitle}
        </p>

        {activeTab.groups.map((group) => (
          <div key={group.title}>
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
              <h3 className="font-serif text-xl text-forest-dark">{group.title}</h3>
              {group.institution && (
                <span className="text-xs px-3 py-1 bg-white border border-gold/30 text-forest-dark font-medium">
                  {group.institution}
                </span>
              )}
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 bg-white p-4 border-l-2 border-gold text-sm text-charcoal/80 leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
