'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { t, type Lang } from '@/lib/i18n';

export default function Home() {
  const [lang, setLang] = useState<Lang>('zh-CN');

  return (
    <>
      {/* Butterflies Background */}
      <div className="butterflies-container">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className={`butterfly butterfly-${i}`} />
        ))}
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-[var(--bg-secondary)] border-b border-[var(--border-color)]">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-8">
            <div className="flex items-center gap-6 flex-1">
              <Link href="/" className="flex items-center gap-3">
                <Image
                  src="/assets/logo.png"
                  alt="DouGain Logo"
                  width={40}
                  height={40}
                  className="rounded-full logo-glow"
                />
                <span className="text-2xl font-bold bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] bg-clip-text text-transparent">
                  {t('brandName', lang)}
                </span>
              </Link>
              <input
                type="text"
                placeholder={t('searchClaims', lang)}
                className="flex-1 max-w-md px-4 py-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg text-white focus:outline-none focus:border-[var(--primary-color)]"
              />
            </div>
            
            <nav className="flex gap-4">
              <Link
                href="/"
                className="px-4 py-2 text-white bg-[var(--bg-card)] rounded-lg hover:bg-[var(--primary-color)] transition-all"
              >
                {t('home', lang)}
              </Link>
              <Link
                href="/how-it-works"
                className="px-4 py-2 text-gray-400 hover:text-white transition-all"
              >
                {t('howItWorks', lang)}
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <button className="px-5 py-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg text-white hover:border-[var(--primary-color)] transition-all">
                {t('activateClaim', lang)}
              </button>
              <button className="px-5 py-2 bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] rounded-lg text-white font-semibold hover:shadow-lg hover:shadow-purple-500/50 transition-all">
                {t('connectWallet', lang)}
              </button>
              <div className="flex gap-2 border-l border-[var(--border-color)] pl-3 ml-3">
                <button
                  onClick={() => setLang('zh-CN')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                    lang === 'zh-CN'
                      ? 'bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] text-white shadow-lg'
                      : 'bg-transparent border border-[var(--border-color)] text-gray-400 hover:text-white'
                  }`}
                >
                  中文
                </button>
                <button
                  onClick={() => setLang('en')}
                  className={`px-3 py-1.5 rounded-lg font-semibold transition-all ${
                    lang === 'en'
                      ? 'bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] text-white shadow-lg'
                      : 'bg-transparent border border-[var(--border-color)] text-gray-400 hover:text-white'
                  }`}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10">
        {/* Hero Section */}
        <section className="py-16 text-center">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] bg-clip-text text-transparent">
              {t('heroTitle', lang)}
            </h1>
            <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
              {t('heroSubtitle', lang)}
            </p>
            <div className="flex gap-4 justify-center">
              <button className="px-8 py-4 bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] rounded-xl text-white font-bold text-lg hover:shadow-xl hover:shadow-purple-500/50 transition-all">
                {t('imCreator', lang)}
              </button>
              <button className="px-8 py-4 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl text-white font-bold text-lg hover:border-[var(--primary-color)] hover:shadow-xl transition-all">
                {t('imEarner', lang)}
              </button>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { label: t('totalFeesRouted', lang), value: '$0.00' },
                { label: t('activeClaims', lang), value: '0' },
                { label: t('creatorFees', lang), value: '$0.00' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl p-6 text-center hover:border-[var(--primary-color)] hover:shadow-xl hover:shadow-purple-500/20 transition-all hover:-translate-y-1"
                >
                  <div className="text-3xl font-bold mb-2 bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] bg-clip-text text-transparent">
                    {stat.value}
                  </div>
                  <div className="text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Token Info Section */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] bg-clip-text text-transparent">
              {t('tokenInfo', lang)}
            </h2>
            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-8 hover:border-[var(--primary-color)] hover:shadow-2xl transition-all">
              <div className="flex items-center gap-6 pb-6 border-b border-[var(--border-color)]">
                <Image
                  src="/assets/logo.png"
                  alt="Token"
                  width={80}
                  height={80}
                  className="rounded-full border-4 border-[var(--primary-color)]"
                />
                <div className="flex-1">
                  <h3 className="text-2xl font-bold">DGAIN</h3>
                  <p className="text-gray-400 font-mono">{t('pendingDeployment', lang)}</p>
                </div>
                <div className="px-4 py-2 bg-yellow-500/10 border border-yellow-500 rounded-full text-yellow-500 font-semibold">
                  {t('statusPending', lang)}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
                <div>
                  <div className="text-gray-400 text-sm mb-1">{lang === 'zh-CN' ? '代币名称:' : 'Token Name:'}</div>
                  <div className="font-semibold">{lang === 'zh-CN' ? '抖创利' : 'DouGain'}</div>
                </div>
                <div>
                  <div className="text-gray-400 text-sm mb-1">{lang === 'zh-CN' ? '网络:' : 'Network:'}</div>
                  <div className="font-semibold">BNB Chain</div>
                </div>
                <div>
                  <div className="text-gray-400 text-sm mb-1">{lang === 'zh-CN' ? '平台:' : 'Platform:'}</div>
                  <div className="font-semibold">Flap</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Claims Section */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-[var(--primary-color)] to-[var(--secondary-color)] bg-clip-text text-transparent">
                {t('recentClaims', lang)}
              </h2>
              <button className="px-6 py-2 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-lg hover:border-[var(--primary-color)] transition-all">
                {t('viewAll', lang)}
              </button>
            </div>
            <div className="bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl overflow-hidden">
              <div className="p-16 text-center text-gray-400">
                {t('noClaims', lang)}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border-color)] py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <p>&copy; 2026 <span className="text-white">{t('brandName', lang)}</span>. {t('allRightsReserved', lang)}.</p>
        </div>
      </footer>
    </>
  );
}
