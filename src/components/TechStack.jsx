import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import { motion as Motion, AnimatePresence } from 'framer-motion';
import { useConfigStore } from '../store/useConfigStore';

const TechStack = () => {
    const { t, i18n } = useTranslation();
    const { theme } = useConfigStore();
    const isLight = theme === 'light';
    const isId = (i18n.language || 'en').startsWith('id');
    const [activeFilter, setActiveFilter] = useState('all');

    const techCategories = [
        {
            id: 'frontend',
            title: isId ? 'Pengembangan Frontend' : 'Frontend Development',
            items: [
                { name: 'JavaScript', role: isId ? 'Bahasa Pemrograman' : 'Language', icon: 'javascript', color: '#F7DF1E', url: 'https://developer.mozilla.org/' },
                { name: 'TypeScript', role: isId ? 'Bahasa Pemrograman' : 'Language', icon: 'typescript', color: '#3178C6', url: 'https://www.typescriptlang.org/' },
                { name: 'React.js', role: isId ? 'Library UI' : 'UI Library', icon: 'react', color: '#61DAFB', url: 'https://react.dev/' },
                { name: 'Next.js', role: 'React Framework', icon: 'nextdotjs', mono: true, url: 'https://nextjs.org/' },
                { name: 'Vue.js', role: isId ? 'Framework UI' : 'UI Framework', icon: 'vuedotjs', color: '#42B883', url: 'https://vuejs.org/' },
                { name: 'Nuxt.js', role: 'Vue Framework', icon: 'nuxt', color: '#00DC82', url: 'https://nuxt.com/' },
                { name: 'Tailwind CSS', role: 'Styling', icon: 'tailwindcss', color: '#06B6D4', url: 'https://tailwindcss.com/' },
                { name: 'Pinia', role: 'State Management', icon: 'pinia', color: '#FFE66D', url: 'https://pinia.vuejs.org/' },
                { name: 'Redux', role: 'State Management', icon: 'redux', color: '#764ABC', url: 'https://redux.js.org/' },
            ],
        },
        {
            id: 'backend',
            title: isId ? 'Pengembangan Backend' : 'Backend Development',
            items: [
                { name: 'Go (Golang)', role: isId ? 'Bahasa Backend' : 'Language', icon: 'go', color: '#00ADD8', url: 'https://go.dev/' },
                { name: 'Gin Gonic', role: 'Go Framework', customImage: 'https://raw.githubusercontent.com/gin-gonic/logo/master/color.png', url: 'https://gin-gonic.com/' },
                { name: 'Node.js', role: 'Runtime', icon: 'nodedotjs', color: '#339933', url: 'https://nodejs.org/' },
                { name: 'Express.js', role: 'Framework', icon: 'express', mono: true, url: 'https://expressjs.com/' },
                { name: 'PHP', role: isId ? 'Bahasa Backend' : 'Language', icon: 'php', color: '#777BB4', url: 'https://www.php.net/' },
                { name: 'Laravel', role: 'PHP Framework', icon: 'laravel', color: '#FF2D20', url: 'https://laravel.com/' },
                { name: 'Python', role: isId ? 'Bahasa Pemrograman' : 'Language', icon: 'python', color: '#3776AB', url: 'https://www.python.org/' },
            ],
        },
        {
            id: 'database',
            title: 'Database & ORM',
            items: [
                { name: 'PostgreSQL', role: 'Relational DB', icon: 'postgresql', color: '#4169E1', url: 'https://www.postgresql.org/' },
                { name: 'MySQL', role: 'Relational DB', icon: 'mysql', color: '#4479A1', url: 'https://www.mysql.com/' },
                { name: 'MongoDB', role: 'NoSQL DB', icon: 'mongodb', color: '#47A248', url: 'https://www.mongodb.com/' },
                { name: 'GORM', role: 'Go ORM', customImage: 'https://avatars.githubusercontent.com/u/10832266?s=200&v=4', url: 'https://gorm.io/' },
            ],
        },
        {
            id: 'devops',
            title: 'DevOps & Tools',
            items: [
                { name: 'Git', role: 'Version Control', icon: 'git', color: '#F05032', url: 'https://git-scm.com/' },
                { name: 'GitHub', role: 'Code Hosting', icon: 'github', mono: true, url: 'https://github.com/' },
                { name: 'Docker', role: 'Containers', icon: 'docker', color: '#2496ED', url: 'https://www.docker.com/' },
                { name: 'Vercel', role: 'Deployment', icon: 'vercel', mono: true, url: 'https://vercel.com/' },
                { name: 'JetBrains', role: 'IDE', icon: 'jetbrains', mono: true, url: 'https://www.jetbrains.com/' },
                { name: 'Android Studio', role: 'Mobile IDE', icon: 'androidstudio', color: '#3DDC84', url: 'https://developer.android.com/studio' },
            ],
        },
    ];

    const learningItems = [
        { name: 'Rust', role: isId ? 'Pemrograman Sistem' : 'Systems Programming', icon: 'rust', mono: true, url: 'https://www.rust-lang.org/' },
        { name: 'Kotlin', role: isId ? 'Aplikasi Mobile' : 'Mobile Development', icon: 'kotlin', color: '#7F52FF', url: 'https://kotlinlang.org/' },
        { name: 'Flutter', role: 'Cross-Platform', icon: 'flutter', color: '#02569B', url: 'https://flutter.dev/' },
        { name: 'PyTorch', role: 'Deep Learning', icon: 'pytorch', color: '#EE4C2C', url: 'https://pytorch.org/' },
        { name: 'TensorFlow', role: 'Machine Learning', icon: 'tensorflow', color: '#FF6F00', url: 'https://www.tensorflow.org/' },
    ];

    const tabs = [
        { id: 'all', label: isId ? 'Semua' : 'All' },
        { id: 'frontend', label: 'Frontend' },
        { id: 'backend', label: 'Backend' },
        { id: 'database', label: 'Database' },
        { id: 'devops', label: 'DevOps' },
        { id: 'exploring', label: isId ? 'Eksplorasi' : 'Exploring' },
    ];

    const visibleCategories =
        activeFilter === 'all'
            ? techCategories
            : techCategories.filter((cat) => cat.id === activeFilter);

    const getIconSrc = (tech) => {
        if (tech.customImage) return tech.customImage;
        if (tech.mono) {
            const hex = isLight ? '18181b' : 'f4f4f5';
            return `https://cdn.simpleicons.org/${tech.icon}/${hex}`;
        }
        return `https://cdn.simpleicons.org/${tech.icon}/${tech.color.replace('#', '')}`;
    };

    return (
        <section
            id="tech-stack"
            className="py-24 border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
        >
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div className="max-w-xl">
                        <h2
                            className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"
                            style={{ color: 'var(--text-main)' }}
                        >
                            {t('techStack.title', 'Core')} {t('techStack.titleHighlight', 'Technologies')}
                        </h2>
                        <p className="text-base" style={{ color: 'var(--text-muted)' }}>
                            {isId
                                ? 'Bahasa, framework, database, dan perkakas infrastruktur yang rutin saya gunakan.'
                                : 'Languages, frameworks, databases, and infrastructure tools I work with regularly.'}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5" role="tablist" aria-label={isId ? 'Filter teknologi' : 'Technology filter'}>
                        {tabs.map((tab) => {
                            const active = activeFilter === tab.id;
                            return (
                                <button
                                    key={tab.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setActiveFilter(tab.id)}
                                    className="h-9 px-3.5 rounded-md border text-xs font-medium transition-colors duration-150 cursor-pointer"
                                    style={{
                                        borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                                        backgroundColor: active ? 'var(--accent)' : 'transparent',
                                        color: active ? '#ffffff' : 'var(--text-main)',
                                    }}
                                >
                                    {tab.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <AnimatePresence mode="wait">
                    <Motion.div
                        key={activeFilter}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.2 }}
                    >
                        {activeFilter !== 'exploring' && (
                            <div className={`grid grid-cols-1 ${activeFilter === 'all' ? 'lg:grid-cols-2' : ''} gap-8`}>
                                {visibleCategories.map((category) => (
                                    <div
                                        key={category.id}
                                        className="p-6 rounded-lg border"
                                        style={{
                                            borderColor: 'var(--border-subtle)',
                                            backgroundColor: 'var(--bg-surface)',
                                        }}
                                    >
                                        <div className="flex items-center justify-between mb-5 pb-3 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                                            <h3
                                                className="text-xs font-mono font-semibold uppercase tracking-wider"
                                                style={{ color: 'var(--text-muted)' }}
                                            >
                                                {category.title}
                                            </h3>
                                            <span className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>
                                                {category.items.length}
                                            </span>
                                        </div>

                                        <div className={`grid grid-cols-1 sm:grid-cols-2 ${activeFilter !== 'all' ? 'lg:grid-cols-3' : ''} gap-2.5`}>
                                            {category.items.map((tech) => (
                                                <a
                                                    key={tech.name}
                                                    href={tech.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="group flex items-center justify-between gap-3 p-3 rounded-md border transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)]"
                                                    style={{
                                                        borderColor: 'var(--border-subtle)',
                                                        backgroundColor: 'var(--bg-main)',
                                                    }}
                                                >
                                                    <div className="flex items-center gap-3 min-w-0">
                                                        <div className="w-7 h-7 shrink-0 flex items-center justify-center">
                                                            <img
                                                                src={getIconSrc(tech)}
                                                                alt={tech.name}
                                                                loading="lazy"
                                                                className={`w-5 h-5 object-contain ${tech.customImage ? 'rounded-sm' : ''}`}
                                                            />
                                                        </div>
                                                        <div className="min-w-0">
                                                            <p
                                                                className="text-sm font-medium truncate"
                                                                style={{ color: 'var(--text-main)' }}
                                                            >
                                                                {tech.name}
                                                            </p>
                                                            <p
                                                                className="text-xs truncate"
                                                                style={{ color: 'var(--text-muted)' }}
                                                            >
                                                                {tech.role}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <ArrowUpRight
                                                        size={14}
                                                        className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                                                        style={{ color: 'var(--accent)' }}
                                                        aria-hidden="true"
                                                    />
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {(activeFilter === 'all' || activeFilter === 'exploring') && (
                            <div
                                className={`${activeFilter === 'all' ? 'mt-8' : ''} p-6 rounded-lg border`}
                                style={{
                                    borderColor: 'var(--border-subtle)',
                                    backgroundColor: 'var(--bg-surface)',
                                }}
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <h3
                                        className="text-xs font-mono font-semibold uppercase tracking-wider"
                                        style={{ color: 'var(--text-muted)' }}
                                    >
                                        {isId ? 'Sedang Dieksplorasi' : 'Currently Exploring'}
                                    </h3>
                                    <span className="text-xs font-mono" style={{ color: 'var(--accent)' }}>
                                        R&amp;D
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                                    {learningItems.map((tech) => (
                                        <a
                                            key={tech.name}
                                            href={tech.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="group flex items-center justify-between gap-2 p-3 rounded-md border transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)]"
                                            style={{
                                                borderColor: 'var(--border-subtle)',
                                                backgroundColor: 'var(--bg-main)',
                                            }}
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className="w-6 h-6 shrink-0 flex items-center justify-center">
                                                    <img
                                                        src={getIconSrc(tech)}
                                                        alt={tech.name}
                                                        loading="lazy"
                                                        className="w-5 h-5 object-contain"
                                                    />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-sm font-medium truncate" style={{ color: 'var(--text-main)' }}>
                                                        {tech.name}
                                                    </p>
                                                    <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                                                        {tech.role}
                                                    </p>
                                                </div>
                                            </div>
                                            <ArrowUpRight
                                                size={14}
                                                className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                                                style={{ color: 'var(--accent)' }}
                                                aria-hidden="true"
                                            />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        )}
                    </Motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
};

export default TechStack;
