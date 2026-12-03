import React, { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin, GraduationCap, Compass, Coffee } from 'lucide-react';

const About = ({ isStandalone = false }) => {
    const { t, i18n } = useTranslation();
    const currentLang = i18n.language || 'en';
    const isId = currentLang.startsWith('id');

    const keyHighlights = useMemo(() => isId ? [
        { id: 'backend', label: 'Sistem Terdistribusi & Backend', desc: 'Arsitektur efisien dan performa tinggi' },
        { id: 'ai', label: 'Eksplorasi AI Praktis', desc: 'Integrasi LLM dan alur kerja cerdas' },
        { id: 'pragmatic', label: 'Pragmatisme & Clean Code', desc: 'Kode ringkas, teruji, dan mudah dirawat' }
    ] : [
        { id: 'backend', label: 'Distributed Backend Systems', desc: 'High performance and clean architecture' },
        { id: 'ai', label: 'Practical AI Integration', desc: 'LLM workflows and intelligent tooling' },
        { id: 'pragmatic', label: 'Pragmatic Engineering', desc: 'Clean, maintainable, and tested code' }
    ], [isId]);

    const narrativeSections = useMemo(() => [
        {
            id: 'foundations',
            label: isId ? 'Latar Belakang' : 'Foundations',
            title: isId ? 'Dari Pesantren ke Dunia Rekayasa Sistem' : 'From Boarding School to Systems Engineering',
            content: [
                t('about.p2'),
                isId
                    ? 'Pengalaman hidup mandiri di pondok pesantren Annajiyah Bahrul Ulum (Jombang) menanamkan kebiasaan untuk berpikir jernih di bawah tekanan, tekun membaca dokumentasi secara menyeluruh, dan tidak mudah menyerah saat menghadapi masalah teknis yang rumit.'
                    : 'Living independently for three years at an Islamic boarding school in Jombang taught me patience and mental focus. It shaped my habit of reading technical docs deeply, diagnosing tricky edge cases calmly, and respecting the time good engineering takes.'
            ]
        },
        {
            id: 'philosophy',
            label: isId ? 'Filosofi Rekayasa' : 'Engineering Philosophy',
            title: isId ? 'Pragmatisme, Efisiensi, & Kode yang Terbaca' : 'Pragmatism, Efficiency, & Clear Code',
            content: [
                isId
                    ? 'Saya percaya bahwa kode yang baik adalah kode yang mudah dipahami rekan tim, efisien dalam pemanfaatan sumber daya memori, dan memecahkan masalah riil pengguna tanpa kompleksitas yang berlebihan. Saya lebih memilih memahami cara kerja internal sistem dan fondasi protokol daripada sekadar mengikuti tren sesaat.'
                    : 'I value readable code, measurable memory efficiency, and architecture that solves real problems without over-engineering. Understanding protocol fundamentals and system internals always brings more enduring value than chasing fleeting framework hype.'
            ]
        },
        {
            id: 'focus',
            label: isId ? 'Fokus & Visi' : 'Focus & Direction',
            title: isId ? 'Sistem Web, Backend, & Integrasi Kecerdasan Buatan' : 'Web Systems, Backend & AI Tooling',
            content: [
                t('aboutDetail.currentExplorationText'),
                t('aboutDetail.futureGoalsText')
            ]
        }
    ], [isId, t]);

    const educationItems = useMemo(() => [
        {
            id: 'um-surabaya',
            degree: 'S1 Teknik Informatika',
            institution: isId ? 'UM Surabaya (2025 – Sekarang)' : 'UM Surabaya (2025 – Present)',
        },
        {
            id: 'annajiyah',
            degree: 'SMK TI Annajiyah Bahrul Ulum',
            institution: 'Pesantren Tambakberas (2022 – 2025)',
        }
    ], [isId]);

    const focusTags = useMemo(() => ['Full Stack', 'Backend Systems', 'React / Go', 'AI Tools'], []);

    return (
        <section
            id="about"
            aria-labelledby="about-heading"
            className={`${isStandalone ? 'pt-8 pb-24' : 'py-24 border-t'}`}
            style={{ borderColor: 'var(--border-subtle)' }}
        >
            <div className="max-w-6xl mx-auto px-6">
                <div className="max-w-3xl mb-14">
                    <h2
                        id="about-heading"
                        className="text-3xl sm:text-4xl font-bold tracking-tight mb-4"
                        style={{ color: 'var(--text-main)' }}
                    >
                        {t('about.title')} {t('about.highlight', 'Me')}
                    </h2>
                    <p
                        className="text-base sm:text-lg leading-relaxed"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        {t('about.p1')}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    <div className="lg:col-span-8 flex flex-col gap-10">
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {keyHighlights.map((item) => (
                                <div
                                    key={item.id}
                                    className="p-5 rounded-lg border"
                                    style={{
                                        borderColor: 'var(--border-subtle)',
                                        backgroundColor: 'var(--bg-surface)',
                                    }}
                                >
                                    <h3
                                        className="text-sm font-semibold mb-1.5"
                                        style={{ color: 'var(--text-main)' }}
                                    >
                                        {item.label}
                                    </h3>
                                    <p
                                        className="text-sm leading-relaxed"
                                        style={{ color: 'var(--text-muted)' }}
                                    >
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                            {narrativeSections.map((section) => (
                                <article
                                    key={section.id}
                                    className="py-8 first:pt-2 last:pb-0"
                                    style={{ borderColor: 'var(--border-subtle)' }}
                                >
                                    <p
                                        className="text-xs font-mono font-medium uppercase tracking-wider mb-2"
                                        style={{ color: 'var(--accent)' }}
                                    >
                                        {section.label}
                                    </p>
                                    <h3
                                        className="text-xl font-semibold tracking-tight mb-3"
                                        style={{ color: 'var(--text-main)' }}
                                    >
                                        {section.title}
                                    </h3>
                                    <div
                                        className="space-y-3 text-base leading-relaxed"
                                        style={{ color: 'var(--text-muted)' }}
                                    >
                                        {section.content.map((paragraph, pIdx) => (
                                            <p key={`${section.id}-p-${pIdx}`}>{paragraph}</p>
                                        ))}
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>

                    <aside
                        aria-label={isId ? 'Spesifikasi & Detail Utama' : 'Quick Info & Specs'}
                        className="lg:col-span-4 lg:sticky lg:top-24"
                    >
                        <div
                            className="p-6 rounded-lg border space-y-6"
                            style={{
                                borderColor: 'var(--border-subtle)',
                                backgroundColor: 'var(--bg-surface)',
                            }}
                        >
                            <div className="pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                                <span
                                    className="text-xs font-mono font-medium uppercase tracking-wider"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    {isId ? 'Profil Singkat' : 'Profile Summary'}
                                </span>
                            </div>

                            <div className="space-y-1">
                                <div className="flex items-center gap-2 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                                    <MapPin size={13} aria-hidden="true" />
                                    <span>{isId ? 'Lokasi' : 'Location'}</span>
                                </div>
                                <p className="text-sm font-medium" style={{ color: 'var(--text-main)' }}>
                                    Surabaya & Jombang, Indonesia
                                </p>
                            </div>

                            <div className="space-y-2.5">
                                <div className="flex items-center gap-2 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                                    <GraduationCap size={14} aria-hidden="true" />
                                    <span>{isId ? 'Pendidikan' : 'Education'}</span>
                                </div>
                                <div className="space-y-2.5">
                                    {educationItems.map((edu) => (
                                        <div key={edu.id}>
                                            <p className="text-sm font-medium" style={{ color: 'var(--text-main)' }}>
                                                {edu.degree}
                                            </p>
                                            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                                                {edu.institution}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                                    <Compass size={13} aria-hidden="true" />
                                    <span>{isId ? 'Fokus Utama' : 'Primary Focus'}</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {focusTags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="text-xs font-medium px-2.5 py-1 rounded border"
                                            style={{
                                                borderColor: 'var(--border-subtle)',
                                                color: 'var(--text-main)',
                                                backgroundColor: 'var(--bg-main)',
                                            }}
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-1">
                                <div className="flex items-center gap-2 text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                                    <Coffee size={13} aria-hidden="true" />
                                    <span>{isId ? 'Di Luar Koding' : 'Beyond Code'}</span>
                                </div>
                                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                                    {isId
                                        ? 'Kopi seduh manual, sinematografi, game strategi, dan musik.'
                                        : 'Pour-over coffee, cinematography, strategy gaming, and music.'}
                                </p>
                            </div>

                            <div className="pt-4 border-t flex items-center gap-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
                                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" aria-hidden="true" />
                                <span className="text-xs font-medium" style={{ color: 'var(--text-main)' }}>
                                    {isId ? 'Terbuka untuk kolaborasi proyek' : 'Open for project collaboration'}
                                </span>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </section>
    );
};

export default About;
