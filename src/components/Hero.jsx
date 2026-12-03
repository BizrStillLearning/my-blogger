import React, { useState } from 'react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Github, Linkedin, Instagram, ArrowDown, ArrowUpRight, Briefcase } from 'lucide-react';
import ProfileImg from '../assets/img/Profile.png';

const Hero = () => {
    const { t, i18n } = useTranslation();
    const isId = (i18n.language || 'en').startsWith('id');
    const [activeRoleIdx, setActiveRoleIdx] = useState(0);

    const activeRoles = isId
        ? [
              {
                  shortOrg: 'IMM Kaizen',
                  role: 'Ketua Bidang Riset Pengembangan Keilmuan',
                  org: 'IMM Kaizen',
                  scope: 'Menggerakkan riset keilmuan, diskusi literasi teknologi, dan penguatan budaya akademik kader.',
              },
              {
                  shortOrg: 'HIMATIFA · Luar Negeri',
                  role: 'Sekretaris Departemen Luar Negeri',
                  org: 'Himpunan Mahasiswa Informatika UMSURA',
                  scope: 'Mengelola relasi eksternal, komunikasi kemitraan, dan kolaborasi antar-lembaga mahasiswa.',
              },
              {
                  shortOrg: 'HIMATIFA · Kompetisi',
                  role: 'Ketua Tim Kompetisi Prodi',
                  org: 'Himpunan Mahasiswa Informatika UMSURA',
                  scope: 'Mengoordinasikan tim lomba informatika, pembinaan delegasi, serta strategi kompetisi regional dan nasional.',
              },
          ]
        : [
              {
                  shortOrg: 'IMM Kaizen',
                  role: 'Head of Research & Scientific Development',
                  org: 'IMM Kaizen',
                  scope: 'Leading scientific research initiatives, tech literacy discussions, and academic culture among members.',
              },
              {
                  shortOrg: 'HIMATIFA · External',
                  role: 'Secretary of External Affairs',
                  org: 'Informatics Student Association UMSURA',
                  scope: 'Managing external relations, institutional partnerships, and cross-organization collaboration.',
              },
              {
                  shortOrg: 'HIMATIFA · Competition',
                  role: 'Lead of Department Competition Team',
                  org: 'Informatics Student Association UMSURA',
                  scope: 'Coordinating informatics competition teams, delegate mentoring, and regional/national contest strategy.',
              },
          ];

    const currentRole = activeRoles[activeRoleIdx] || activeRoles[0];

    const socialLinks = [
        { icon: Github, link: 'https://github.com/BizrStillLearning', label: 'GitHub' },
        { icon: Linkedin, link: 'https://www.linkedin.com/in/abidzar-dzakwan-sahudi-011593388/', label: 'LinkedIn' },
        { icon: Instagram, link: 'https://www.instagram.com/bizrrr_ae/', label: 'Instagram' },
    ];

    return (
        <section
            id="home"
            className="min-h-screen flex items-center pt-24 pb-16 relative"
        >
            <div className="max-w-6xl mx-auto px-6 w-full">
                <Motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                >
                    <div className="lg:col-span-7 flex flex-col items-start">
                        <p
                            className="text-sm font-mono font-medium mb-3"
                            style={{ color: 'var(--accent)' }}
                        >
                            {t('hero.role')} · Surabaya, Indonesia
                        </p>

                        <h1
                            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] mb-4"
                            style={{ color: 'var(--text-main)' }}
                        >
                            Abidzar Dzakwan Sahudi
                        </h1>

                        <p
                            className="text-base sm:text-lg leading-relaxed max-w-xl mb-6"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            {t('hero.description')}
                        </p>

                        {/* Interactive Organizational Roles Switcher */}
                        <div className="w-full max-w-xl mb-7 space-y-2.5">
                            <div className="flex items-center justify-between">
                                <span
                                    className="text-xs font-mono font-medium uppercase tracking-wider inline-flex items-center gap-1.5"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    <Briefcase size={13} aria-hidden="true" />
                                    {isId ? 'Jabatan Aktif Organisasi' : 'Active Organizational Roles'}
                                </span>
                                <span
                                    className="text-xs font-mono"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    0{activeRoleIdx + 1} / 0{activeRoles.length}
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2" role="tablist" aria-label={isId ? 'Jabatan Organisasi' : 'Organizational Roles'}>
                                {activeRoles.map((item, idx) => {
                                    const selected = activeRoleIdx === idx;
                                    return (
                                        <button
                                            key={item.shortOrg}
                                            type="button"
                                            role="tab"
                                            aria-selected={selected}
                                            onClick={() => setActiveRoleIdx(idx)}
                                            className="relative px-3 py-2.5 rounded-md border text-left transition-colors duration-150 cursor-pointer"
                                            style={{
                                                borderColor: selected ? 'var(--accent)' : 'var(--border-subtle)',
                                                backgroundColor: selected ? 'rgba(var(--accent-rgb), 0.08)' : 'var(--bg-surface)',
                                            }}
                                        >
                                            <span
                                                className="block text-[11px] font-mono mb-0.5"
                                                style={{ color: selected ? 'var(--accent)' : 'var(--text-muted)' }}
                                            >
                                                0{idx + 1}
                                            </span>
                                            <span
                                                className="block text-xs font-semibold truncate"
                                                style={{ color: 'var(--text-main)' }}
                                            >
                                                {item.shortOrg}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            <div
                                className="p-4 rounded-lg border min-h-[92px] flex flex-col justify-center"
                                style={{
                                    borderColor: 'var(--border-subtle)',
                                    backgroundColor: 'var(--bg-surface)',
                                }}
                            >
                                <AnimatePresence mode="wait">
                                    <Motion.div
                                        key={`${activeRoleIdx}-${isId ? 'id' : 'en'}`}
                                        initial={{ opacity: 0, y: 4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -4 }}
                                        transition={{ duration: 0.18 }}
                                    >
                                        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                                            <h2
                                                className="text-sm font-semibold"
                                                style={{ color: 'var(--text-main)' }}
                                            >
                                                {currentRole.role}
                                            </h2>
                                            <span
                                                className="text-xs font-mono"
                                                style={{ color: 'var(--accent)' }}
                                            >
                                                {currentRole.org}
                                            </span>
                                        </div>
                                        <p
                                            className="text-xs sm:text-sm leading-relaxed"
                                            style={{ color: 'var(--text-muted)' }}
                                        >
                                            {currentRole.scope}
                                        </p>
                                    </Motion.div>
                                </AnimatePresence>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 mb-7">
                            <a
                                href="https://myportofolio.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="h-11 px-6 rounded-md text-sm font-semibold inline-flex items-center gap-2 transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0"
                                style={{
                                    backgroundColor: 'var(--accent)',
                                    color: '#ffffff',
                                }}
                            >
                                <span>{t('hero.btnWork', isId ? 'Lihat Karya' : 'See My Work')}</span>
                                <ArrowUpRight size={16} />
                            </a>

                            <a
                                href="#about"
                                className="h-11 px-6 rounded-md border text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-150 hover:border-[var(--accent)]"
                                style={{
                                    borderColor: 'var(--border-subtle)',
                                    color: 'var(--text-main)',
                                    backgroundColor: 'transparent',
                                }}
                            >
                                <span>{t('hero.btnExplore', isId ? 'Jelajahi Profil' : 'Explore Journey')}</span>
                                <ArrowDown size={16} />
                            </a>
                        </div>

                        <div
                            className="flex items-center gap-5 pt-5 border-t w-full max-w-md"
                            style={{ borderColor: 'var(--border-subtle)' }}
                        >
                            {socialLinks.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={item.label}
                                    className="inline-flex items-center gap-2 text-xs font-medium transition-colors duration-150 hover:text-[var(--accent)]"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    <item.icon size={16} />
                                    <span>{item.label}</span>
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-5 flex justify-start lg:justify-end">
                        <div
                            className="w-full max-w-sm rounded-lg overflow-hidden border group"
                            style={{
                                borderColor: 'var(--border-subtle)',
                                backgroundColor: 'var(--bg-surface)',
                            }}
                        >
                            <div className="aspect-[4/5] overflow-hidden">
                                <img
                                    src={ProfileImg}
                                    alt="Abidzar Dzakwan Sahudi"
                                    fetchPriority="high"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                            </div>
                            <div
                                className="px-4 py-3 border-t flex items-center justify-between text-xs"
                                style={{ borderColor: 'var(--border-subtle)' }}
                            >
                                <span className="font-medium" style={{ color: 'var(--text-main)' }}>
                                    {isId ? 'Informatika · UM Surabaya' : 'Informatics · UM Surabaya'}
                                </span>
                                <span className="font-mono" style={{ color: 'var(--accent)' }}>
                                    {isId ? 'Aktif' : 'Active'}
                                </span>
                            </div>
                        </div>
                    </div>
                </Motion.div>
            </div>
        </section>
    );
};

export default Hero;
