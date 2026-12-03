import React, { useState, useRef } from 'react';
import { motion as Motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Github, Linkedin, Instagram, ArrowDown, ArrowUpRight, RotateCw } from 'lucide-react';
import ProfileImg from '../assets/img/Profile.png';

const Hero = () => {
    const { t, i18n } = useTranslation();
    const isId = (i18n.language || 'en').startsWith('id');
    const [isFlipped, setIsFlipped] = useState(false);

    const cardRef = useRef(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { stiffness: 180, damping: 20 };
    const tiltX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), springConfig);
    const tiltY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), springConfig);

    const handlePointerMove = (e) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        mouseX.set(x);
        mouseY.set(y);
    };

    const handlePointerLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    const activeRoles = isId
        ? [
              {
                  role: 'Ketua Bidang Riset Pengembangan Keilmuan',
                  org: 'Ikatan Mahasiswa Muhammadiyah Kaizen Universitas Muhammadiyah Surabaya',
              },
              {
                  role: 'Sekretaris Departemen Luar Negeri',
                  org: 'Himpunan Mahasiswa Informatika (HIMATIFA) Universitas Muhammadiyah Surabaya',
              },
              {
                  role: 'Ketua Tim Kompetisi Prodi',
                  org: 'Himpunan Mahasiswa Informatika (HIMATIFA) Universitas Muhammadiyah Surabaya',
              },
          ]
        : [
              {
                  role: 'Head of Research & Scientific Development',
                  org: 'Ikatan Mahasiswa Muhammadiyah Kaizen, Universitas Muhammadiyah Surabaya',
              },
              {
                  role: 'Secretary of External Affairs',
                  org: 'Informatics Student Association (HIMATIFA) Universitas Muhammadiyah Surabaya',
              },
              {
                  role: 'Lead of Department Competition Team',
                  org: 'Informatics Student Association (HIMATIFA) Universitas Muhammadiyah Surabaya',
              },
          ];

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
                            className="flex items-center gap-5 pt-6 border-t w-full max-w-md"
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

                    {/* Interactive 2-Sided ID Card */}
                    <div className="lg:col-span-5 flex flex-col items-center lg:items-end">
                        <div
                            ref={cardRef}
                            onPointerMove={handlePointerMove}
                            onPointerLeave={handlePointerLeave}
                            className="w-full max-w-[330px] pt-4"
                            style={{ perspective: 1100 }}
                        >
                            <Motion.div
                                style={{
                                    rotateX: tiltX,
                                    rotateY: tiltY,
                                    transformStyle: 'preserve-3d',
                                }}
                                className="relative"
                            >
                                {/* Lanyard Clip */}
                                <div
                                    aria-hidden="true"
                                    className="mx-auto w-14 h-5 -mb-2.5 relative z-20 rounded-t-md border flex items-center justify-center"
                                    style={{
                                        borderColor: 'var(--border-subtle)',
                                        backgroundColor: 'var(--bg-surface)',
                                    }}
                                >
                                    <div
                                        className="w-6 h-1.5 rounded-full"
                                        style={{ backgroundColor: 'var(--accent)' }}
                                    />
                                </div>

                                <Motion.button
                                    type="button"
                                    onClick={() => setIsFlipped((prev) => !prev)}
                                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                                    style={{ transformStyle: 'preserve-3d' }}
                                    className="relative w-full aspect-[3/4.35] cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-2xl"
                                    aria-label={
                                        isId
                                            ? 'Balik ID Card untuk melihat jabatan organisasi'
                                            : 'Flip ID Card to view organizational roles'
                                    }
                                >
                                    {/* Front Side */}
                                    <div
                                        className="absolute inset-0 rounded-2xl border p-5 flex flex-col justify-between shadow-lg"
                                        style={{
                                            backfaceVisibility: 'hidden',
                                            borderColor: 'var(--border-subtle)',
                                            backgroundColor: 'var(--bg-surface)',
                                        }}
                                    >
                                        <div className="flex flex-col items-center gap-3">
                                            <div
                                                className="w-12 h-2 rounded-full border"
                                                style={{
                                                    borderColor: 'var(--border-subtle)',
                                                    backgroundColor: 'var(--bg-main)',
                                                }}
                                            />
                                            <div className="w-full flex items-center justify-between text-[11px] font-mono">
                                                <span style={{ color: 'var(--text-muted)' }}>UMSURA · IF</span>
                                                <span
                                                    className="px-2 py-0.5 rounded border font-medium"
                                                    style={{
                                                        borderColor: 'var(--accent)',
                                                        color: 'var(--accent)',
                                                    }}
                                                >
                                                    ID-2025
                                                </span>
                                            </div>
                                        </div>

                                        <div
                                            className="w-full aspect-[4/4.2] rounded-xl overflow-hidden border my-3"
                                            style={{
                                                borderColor: 'var(--border-subtle)',
                                                backgroundColor: 'var(--bg-main)',
                                            }}
                                        >
                                            <img
                                                src={ProfileImg}
                                                alt="Abidzar Dzakwan Sahudi"
                                                fetchPriority="high"
                                                className="w-full h-full object-cover"
                                            />
                                        </div>

                                        <div className="space-y-2.5">
                                            <div>
                                                <p
                                                    className="text-base font-bold tracking-tight leading-tight"
                                                    style={{ color: 'var(--text-main)' }}
                                                >
                                                    Abidzar Dzakwan Sahudi
                                                </p>
                                                <p
                                                    className="text-xs font-mono mt-0.5"
                                                    style={{ color: 'var(--accent)' }}
                                                >
                                                    {t('hero.role')}
                                                </p>
                                            </div>

                                            <div
                                                className="pt-2.5 border-t flex items-center justify-between text-[11px] font-mono"
                                                style={{
                                                    borderColor: 'var(--border-subtle)',
                                                    color: 'var(--text-muted)',
                                                }}
                                            >
                                                <span>Surabaya, ID</span>
                                                <span className="inline-flex items-center gap-1">
                                                    <RotateCw size={11} />
                                                    {isId ? 'Lihat jabatan' : 'View roles'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Back Side */}
                                    <div
                                        className="absolute inset-0 rounded-2xl border p-5 flex flex-col justify-between shadow-lg"
                                        style={{
                                            backfaceVisibility: 'hidden',
                                            transform: 'rotateY(180deg)',
                                            borderColor: 'var(--accent)',
                                            backgroundColor: 'var(--bg-surface)',
                                        }}
                                    >
                                        <div className="flex flex-col items-center gap-3">
                                            <div
                                                className="w-12 h-2 rounded-full border"
                                                style={{
                                                    borderColor: 'var(--border-subtle)',
                                                    backgroundColor: 'var(--bg-main)',
                                                }}
                                            />
                                            <div className="w-full flex items-center justify-between text-[11px] font-mono">
                                                <span style={{ color: 'var(--accent)' }}>KAIZERDEV</span>
                                                <span style={{ color: 'var(--text-muted)' }}>
                                                    {isId ? 'JABATAN AKTIF' : 'ACTIVE ROLES'}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="space-y-4 my-auto py-2">
                                            <div>
                                                <p
                                                    className="text-[10px] font-mono uppercase tracking-wider mb-2"
                                                    style={{ color: 'var(--text-muted)' }}
                                                >
                                                    {isId ? 'Organisasi Saat Ini' : 'Current Organizations'}
                                                </p>
                                                <ul className="space-y-2.5 text-xs">
                                                    {activeRoles.map((r) => (
                                                        <li
                                                            key={r.role}
                                                            className="pb-2.5 border-b last:border-b-0 last:pb-0"
                                                            style={{ borderColor: 'var(--border-subtle)' }}
                                                        >
                                                            <p className="font-semibold leading-snug" style={{ color: 'var(--text-main)' }}>
                                                                {r.role}
                                                            </p>
                                                            <p className="text-[11px] font-mono mt-0.5" style={{ color: 'var(--accent)' }}>
                                                                {r.org}
                                                            </p>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>

                                            <div>
                                                <p
                                                    className="text-[10px] font-mono uppercase tracking-wider mb-1"
                                                    style={{ color: 'var(--text-muted)' }}
                                                >
                                                    {isId ? 'Fokus Stack' : 'Core Stack'}
                                                </p>
                                                <p className="text-xs font-mono" style={{ color: 'var(--text-main)' }}>
                                                    Go · TypeScript · React · PostgreSQL
                                                </p>
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex items-end gap-[3px] h-6 opacity-60" aria-hidden="true">
                                                {[2, 1, 3, 1, 2, 4, 1, 2, 1, 3, 2, 1, 4, 2, 1, 2, 3, 1, 2, 1, 3, 2, 1, 2].map((w, i) => (
                                                    <span
                                                        key={i}
                                                        className="h-full inline-block"
                                                        style={{
                                                            width: `${w}px`,
                                                            backgroundColor: 'var(--text-main)',
                                                        }}
                                                    />
                                                ))}
                                            </div>
                                            <div
                                                className="pt-2 border-t flex items-center justify-between text-[11px] font-mono"
                                                style={{
                                                    borderColor: 'var(--border-subtle)',
                                                    color: 'var(--text-muted)',
                                                }}
                                            >
                                                <span>UMSURA</span>
                                                <span className="inline-flex items-center gap-1">
                                                    <RotateCw size={11} />
                                                    {isId ? 'Kembali' : 'Front'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                </Motion.button>
                            </Motion.div>
                        </div>
                    </div>
                </Motion.div>
            </div>
        </section>
    );
};

export default Hero;
