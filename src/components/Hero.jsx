import React from 'react';
import { motion as Motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Github, Linkedin, Instagram, ArrowDown, ArrowUpRight } from 'lucide-react';
import ProfileImg from '../assets/img/Profile.png';

const Hero = () => {
    const { t } = useTranslation();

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
                    className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
                >
                    <div className="lg:col-span-7 flex flex-col items-start">
                        <p
                            className="text-sm font-mono font-medium mb-4"
                            style={{ color: 'var(--accent)' }}
                        >
                            {t('hero.role')} · Surabaya, Indonesia
                        </p>

                        <h1
                            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.06] mb-6"
                            style={{ color: 'var(--text-main)' }}
                        >
                            Abidzar Dzakwan Sahudi
                        </h1>

                        <p
                            className="text-base sm:text-lg leading-relaxed max-w-xl mb-8"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            {t('hero.description')}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 mb-10">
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
                                <span>{t('hero.btnWork', 'See My Work')}</span>
                                <ArrowUpRight size={16} />
                            </a>

                            <a
                                href="#about"
                                className="h-11 px-6 rounded-md border text-sm font-semibold inline-flex items-center gap-2 transition-colors duration-150 hover:opacity-80"
                                style={{
                                    borderColor: 'var(--border-subtle)',
                                    color: 'var(--text-main)',
                                    backgroundColor: 'transparent',
                                }}
                            >
                                <span>{t('hero.btnExplore', 'Explore Journey')}</span>
                                <ArrowDown size={16} />
                            </a>
                        </div>

                        <div className="flex items-center gap-5 pt-6 border-t w-full max-w-md" style={{ borderColor: 'var(--border-subtle)' }}>
                            {socialLinks.map((item) => (
                                <a
                                    key={item.label}
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={item.label}
                                    className="inline-flex items-center gap-2 text-xs font-medium transition-colors duration-150 hover:opacity-100"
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
                            className="w-full max-w-sm aspect-[4/5] rounded-lg overflow-hidden border"
                            style={{
                                borderColor: 'var(--border-subtle)',
                                backgroundColor: 'var(--bg-surface)',
                            }}
                        >
                            <img
                                src={ProfileImg}
                                alt="Abidzar Dzakwan Sahudi"
                                fetchPriority="high"
                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                            />
                        </div>
                    </div>
                </Motion.div>
            </div>
        </section>
    );
};

export default Hero;
