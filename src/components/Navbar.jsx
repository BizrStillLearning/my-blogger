import React, { useState, useEffect, useRef } from 'react';
import { Palette, Menu, X, Globe, ChevronDown } from 'lucide-react';
import { useConfigStore } from '../store/useConfigStore';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import ReactCountryFlag from 'react-country-flag';

const Navbar = () => {
    const { t, i18n } = useTranslation();
    const { theme, setTheme } = useConfigStore();

    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showThemeMenu, setShowThemeMenu] = useState(false);
    const [showLangMenu, setShowLangMenu] = useState(false);
    const [activeSection, setActiveSection] = useState('#');

    const navRef = useRef(null);
    const location = useLocation();
    const isHome = location.pathname === '/';
    const getHref = (href) => (isHome ? href : (href === '#' ? '/' : `/${href}`));
    const currentLang = i18n.language || 'en';
    const activeTheme = theme === 'cyber' ? 'warm' : theme;

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', activeTheme);
        document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

        const sectionIds = ['about', 'tech-stack', 'timeline', 'hobby', 'gallery'];
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(`#${entry.target.id}`);
                    }
                });
            },
            { root: null, rootMargin: '-40% 0px -50% 0px', threshold: 0 }
        );

        sectionIds.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });

        const handleHomeActive = () => {
            if (window.scrollY < 100) setActiveSection('#');
        };
        window.addEventListener('scroll', handleHomeActive, { passive: true });

        const handleClickOutside = (e) => {
            if (navRef.current && !navRef.current.contains(e.target)) {
                setShowLangMenu(false);
                setShowThemeMenu(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);

        return () => {
            window.removeEventListener('scroll', handleHomeActive);
            document.removeEventListener('mousedown', handleClickOutside);
            observer.disconnect();
        };
    }, [activeTheme, currentLang]);

    const navLinks = [
        { name: t('navHome'), href: '#' },
        { name: t('navAbout'), href: '#about' },
        { name: t('navTech'), href: '#tech-stack' },
        { name: t('navTimeline'), href: '#timeline' },
        { name: t('navHobby'), href: '#hobby' },
        { name: t('navGallery'), href: '#gallery' },
    ];

    const themes = [
        { id: 'light', label: 'Light', swatch: '#fafafa', ring: '#1d4ed8' },
        { id: 'dark', label: 'Dark', swatch: '#09090b', ring: '#3b82f6' },
        { id: 'nature', label: 'Forest', swatch: '#071713', ring: '#10b981' },
        { id: 'warm', label: 'Amber', swatch: '#14110f', ring: '#d97706' },
    ];

    const languages = [
        { name: 'English', code: 'en', flagCode: 'US' },
        { name: 'Indonesia', code: 'id', flagCode: 'ID' },
        { name: 'Japan', code: 'jp', flagCode: 'JP' },
        { name: 'Korea', code: 'ko', flagCode: 'KR' },
        { name: 'China', code: 'zh', flagCode: 'CN' },
        { name: 'Arabic', code: 'ar', flagCode: 'SA' },
        { name: 'Spanish', code: 'es', flagCode: 'ES' },
    ];

    const handleLangChange = (code) => {
        i18n.changeLanguage(code);
        setShowLangMenu(false);
        setIsMobileMenuOpen(false);
    };

    return (
        <header
            ref={navRef}
            className="fixed top-0 left-0 right-0 z-40 h-16 border-b"
            style={{
                backgroundColor: 'var(--nav-bg)',
                borderColor: 'var(--border-subtle)',
            }}
        >
            <div className="max-w-6xl mx-auto px-6 h-full flex items-center justify-between gap-4">
                <a
                    href={getHref('#')}
                    className="font-semibold text-base tracking-tight shrink-0 flex items-center gap-2"
                    style={{ color: 'var(--text-main)' }}
                >
                    <span>Kaizerdev</span>
                    <span
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: 'var(--accent)' }}
                        aria-hidden="true"
                    />
                </a>

                <nav aria-label="Primary" className="hidden md:flex items-center gap-6">
                    {navLinks.map((link) => {
                        const isActive = activeSection === link.href;
                        return (
                            <a
                                key={link.name}
                                href={getHref(link.href)}
                                className="relative py-1 text-sm font-medium transition-colors duration-150 hover:opacity-100"
                                style={{
                                    color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
                                }}
                            >
                                {link.name}
                                {isActive && (
                                    <span
                                        className="absolute left-0 right-0 -bottom-[21px] h-[2px]"
                                        style={{ backgroundColor: 'var(--accent)' }}
                                        aria-hidden="true"
                                    />
                                )}
                            </a>
                        );
                    })}
                </nav>

                <div className="flex items-center gap-2 shrink-0">
                    <div className="hidden md:block relative">
                        <button
                            type="button"
                            onClick={() => {
                                setShowLangMenu(!showLangMenu);
                                setShowThemeMenu(false);
                            }}
                            aria-expanded={showLangMenu}
                            aria-label={t('language')}
                            className="h-9 px-3 rounded-md border flex items-center gap-2 text-xs font-medium cursor-pointer transition-colors hover:opacity-80"
                            style={{
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-main)',
                                backgroundColor: 'transparent',
                            }}
                        >
                            <Globe className="w-3.5 h-3.5" style={{ color: 'var(--text-muted)' }} />
                            <div className="w-4 h-3 flex items-center justify-center overflow-hidden rounded-[2px]">
                                <ReactCountryFlag
                                    countryCode={languages.find((l) => l.code === currentLang)?.flagCode || 'US'}
                                    svg
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                            <ChevronDown className={`w-3 h-3 transition-transform duration-150 ${showLangMenu ? 'rotate-180' : ''}`} />
                        </button>

                        {showLangMenu && (
                            <div
                                className="absolute top-full right-0 mt-2 p-1.5 rounded-lg border shadow-lg min-w-[156px]"
                                style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-subtle)',
                                }}
                            >
                                {languages.map((l) => {
                                    const selected = currentLang === l.code;
                                    return (
                                        <button
                                            key={l.code}
                                            type="button"
                                            onClick={() => handleLangChange(l.code)}
                                            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-md cursor-pointer transition-colors text-left"
                                            style={{
                                                backgroundColor: selected ? 'var(--accent)' : 'transparent',
                                                color: selected ? '#ffffff' : 'var(--text-main)',
                                            }}
                                        >
                                            <div className="w-4 h-3 flex items-center justify-center overflow-hidden rounded-[2px] shrink-0">
                                                <ReactCountryFlag
                                                    countryCode={l.flagCode}
                                                    svg
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                />
                                            </div>
                                            <span>{l.name}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <div className="hidden md:block relative">
                        <button
                            type="button"
                            onClick={() => {
                                setShowThemeMenu(!showThemeMenu);
                                setShowLangMenu(false);
                            }}
                            aria-expanded={showThemeMenu}
                            aria-label={t('selectTheme')}
                            className="h-9 w-9 rounded-md border flex items-center justify-center cursor-pointer transition-colors hover:opacity-80"
                            style={{
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-main)',
                                backgroundColor: 'transparent',
                            }}
                        >
                            <Palette className="w-4 h-4" />
                        </button>

                        {showThemeMenu && (
                            <div
                                className="absolute top-full right-0 mt-2 p-1.5 rounded-lg border shadow-lg min-w-[132px]"
                                style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-subtle)',
                                }}
                            >
                                {themes.map((item) => {
                                    const selected = activeTheme === item.id;
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={() => {
                                                setTheme(item.id);
                                                setShowThemeMenu(false);
                                            }}
                                            className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-md cursor-pointer text-left"
                                            style={{
                                                backgroundColor: selected ? 'rgba(var(--text-main-rgb), 0.08)' : 'transparent',
                                                color: 'var(--text-main)',
                                            }}
                                        >
                                            <span
                                                className="w-3.5 h-3.5 rounded-full border shrink-0"
                                                style={{
                                                    backgroundColor: item.swatch,
                                                    borderColor: item.ring,
                                                }}
                                            />
                                            <span>{item.label}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-expanded={isMobileMenuOpen}
                        aria-label="Toggle navigation menu"
                        className="md:hidden h-11 w-11 rounded-md border flex items-center justify-center cursor-pointer"
                        style={{
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-main)',
                        }}
                    >
                        {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                    </button>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div
                    className="md:hidden fixed inset-x-0 top-16 bottom-0 z-50 overflow-y-auto px-6 py-6 flex flex-col justify-between border-t"
                    style={{
                        backgroundColor: 'var(--bg-main)',
                        borderColor: 'var(--border-subtle)',
                    }}
                >
                    <nav aria-label="Mobile" className="flex flex-col divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.href;
                            return (
                                <a
                                    key={link.name}
                                    href={getHref(link.href)}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="py-4 text-base font-medium flex items-center justify-between"
                                    style={{
                                        color: isActive ? 'var(--accent)' : 'var(--text-main)',
                                        borderColor: 'var(--border-subtle)',
                                    }}
                                >
                                    <span>{link.name}</span>
                                    {isActive && (
                                        <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent)' }} />
                                    )}
                                </a>
                            );
                        })}
                    </nav>

                    <div className="pt-6 border-t space-y-6" style={{ borderColor: 'var(--border-subtle)' }}>
                        <div>
                            <p className="text-xs font-mono uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                                {t('selectTheme')}
                            </p>
                            <div className="grid grid-cols-4 gap-2">
                                {themes.map((item) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => {
                                            setTheme(item.id);
                                            setIsMobileMenuOpen(false);
                                        }}
                                        className="h-11 rounded-md border flex items-center justify-center gap-2 text-xs font-medium cursor-pointer"
                                        style={{
                                            borderColor: activeTheme === item.id ? 'var(--accent)' : 'var(--border-subtle)',
                                            color: 'var(--text-main)',
                                        }}
                                    >
                                        <span
                                            className="w-3 h-3 rounded-full border"
                                            style={{ backgroundColor: item.swatch, borderColor: item.ring }}
                                        />
                                        <span>{item.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <p className="text-xs font-mono uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                                {t('language')}
                            </p>
                            <div className="grid grid-cols-4 gap-2">
                                {languages.map((l) => (
                                    <button
                                        key={l.code}
                                        type="button"
                                        onClick={() => handleLangChange(l.code)}
                                        className="h-11 rounded-md border flex items-center justify-center cursor-pointer"
                                        style={{
                                            borderColor: currentLang === l.code ? 'var(--accent)' : 'var(--border-subtle)',
                                            backgroundColor: currentLang === l.code ? 'rgba(var(--accent-rgb), 0.1)' : 'transparent',
                                        }}
                                        aria-label={l.name}
                                    >
                                        <div className="w-5 h-3.5 overflow-hidden rounded-[2px]">
                                            <ReactCountryFlag
                                                countryCode={l.flagCode}
                                                svg
                                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                            />
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
