import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Github, Linkedin, Instagram, Mail, ArrowUp } from 'lucide-react';

const Footer = () => {
    const { t } = useTranslation();
    const [time, setTime] = useState('');
    const currentYear = new Date().getFullYear();

    useEffect(() => {
        const updateTime = () => {
            const options = {
                timeZone: 'Asia/Jakarta',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false,
            };
            setTime(new Date().toLocaleTimeString('id-ID', options) + ' WIB');
        };

        updateTime();
        const timer = setInterval(updateTime, 1000);
        return () => clearInterval(timer);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const socialLinks = [
        { icon: Github, link: 'https://github.com/BizrStillLearning', name: 'GitHub' },
        { icon: Linkedin, link: 'https://www.linkedin.com/in/abidzar-dzakwan-sahudi-011593388/', name: 'LinkedIn' },
        { icon: Instagram, link: 'https://www.instagram.com/bizrrr_ae/', name: 'Instagram' },
        { icon: Mail, link: 'mailto:abidzardzakwan36@gmail.com', name: 'Email' },
    ];

    const navItems = [
        { key: 'navAbout', href: '#about' },
        { key: 'navTech', href: '#tech-stack' },
        { key: 'navTimeline', href: '#timeline' },
        { key: 'navHobby', href: '#hobby' },
        { key: 'navGallery', href: '#gallery' },
    ];

    return (
        <footer
            className="border-t pt-16 pb-10"
            style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-main)',
            }}
        >
            <div className="max-w-6xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                    <div className="md:col-span-5 space-y-4">
                        <h2
                            className="text-xl font-bold tracking-tight"
                            style={{ color: 'var(--text-main)' }}
                        >
                            {t('footer.brand', 'Kaizerdev')}
                        </h2>
                        <p
                            className="text-sm leading-relaxed max-w-sm"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            {t('footer.desc')}
                        </p>
                        <div className="flex items-center gap-3 pt-2">
                            {socialLinks.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    className="h-9 w-9 rounded-md border flex items-center justify-center transition-colors duration-150 hover:border-[var(--accent)]"
                                    style={{
                                        borderColor: 'var(--border-subtle)',
                                        color: 'var(--text-main)',
                                    }}
                                >
                                    <social.icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="md:col-span-3">
                        <h3
                            className="text-xs font-mono font-semibold uppercase tracking-wider mb-4"
                            style={{ color: 'var(--text-muted)' }}
                        >
                            {t('footer.directories', 'Sections')}
                        </h3>
                        <ul className="space-y-2.5">
                            {navItems.map((item) => (
                                <li key={item.key}>
                                    <a
                                        href={item.href}
                                        className="text-sm font-medium transition-colors duration-150 hover:opacity-100"
                                        style={{ color: 'var(--text-muted)' }}
                                    >
                                        {t(item.key)}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="md:col-span-4">
                        <div
                            className="p-5 rounded-lg border space-y-3"
                            style={{
                                borderColor: 'var(--border-subtle)',
                                backgroundColor: 'var(--bg-surface)',
                            }}
                        >
                            <div className="flex justify-between items-center text-sm">
                                <span style={{ color: 'var(--text-muted)' }}>{t('footer.status.title', 'Status')}</span>
                                <span className="inline-flex items-center gap-2 font-medium" style={{ color: 'var(--text-main)' }}>
                                    <span className="w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
                                    {t('footer.status.running', 'Available')}
                                </span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span style={{ color: 'var(--text-muted)' }}>{t('footer.status.region', 'Location')}</span>
                                <span className="font-medium" style={{ color: 'var(--text-main)' }}>Surabaya, ID</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span style={{ color: 'var(--text-muted)' }}>{t('footer.status.uptime', 'Local Time')}</span>
                                <span className="font-mono text-xs font-medium" style={{ color: 'var(--accent)' }}>
                                    {time || '00:00:00 WIB'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                        © {currentYear} Abidzar Dzakwan Sahudi.
                    </p>

                    <button
                        type="button"
                        onClick={scrollToTop}
                        className="h-9 px-4 rounded-md border inline-flex items-center gap-2 text-xs font-medium cursor-pointer transition-colors duration-150 hover:border-[var(--accent)]"
                        style={{
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-main)',
                            backgroundColor: 'transparent',
                        }}
                    >
                        <span>{t('footer.jumpTop', 'Back to top')}</span>
                        <ArrowUp size={14} />
                    </button>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
