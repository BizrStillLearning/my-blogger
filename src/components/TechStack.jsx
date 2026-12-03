import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight } from 'lucide-react';
import { useConfigStore } from '../store/useConfigStore';

const TechStack = () => {
    const { t } = useTranslation();
    const { theme } = useConfigStore();
    const isLight = theme === 'light';

    const techCategories = [
        {
            title: 'Frontend Development',
            items: [
                { name: 'JavaScript', role: 'Language', icon: 'javascript', color: '#F7DF1E', url: 'https://developer.mozilla.org/' },
                { name: 'TypeScript', role: 'Language', icon: 'typescript', color: '#3178C6', url: 'https://www.typescriptlang.org/' },
                { name: 'React.js', role: 'UI Library', icon: 'react', color: '#61DAFB', url: 'https://react.dev/' },
                { name: 'Next.js', role: 'React Framework', icon: 'nextdotjs', mono: true, url: 'https://nextjs.org/' },
                { name: 'Vue.js', role: 'UI Framework', icon: 'vuedotjs', color: '#42B883', url: 'https://vuejs.org/' },
                { name: 'Nuxt.js', role: 'Vue Framework', icon: 'nuxt', color: '#00DC82', url: 'https://nuxt.com/' },
                { name: 'Tailwind CSS', role: 'Styling', icon: 'tailwindcss', color: '#06B6D4', url: 'https://tailwindcss.com/' },
                { name: 'Pinia', role: 'State', icon: 'pinia', color: '#FFE66D', url: 'https://pinia.vuejs.org/' },
                { name: 'Redux', role: 'State', icon: 'redux', color: '#764ABC', url: 'https://redux.js.org/' },
            ],
        },
        {
            title: 'Backend Development',
            items: [
                { name: 'Go (Golang)', role: 'Language', icon: 'go', color: '#00ADD8', url: 'https://go.dev/' },
                { name: 'Gin Gonic', role: 'Go Framework', customImage: 'https://raw.githubusercontent.com/gin-gonic/logo/master/color.png', url: 'https://gin-gonic.com/' },
                { name: 'Node.js', role: 'Runtime', icon: 'nodedotjs', color: '#339933', url: 'https://nodejs.org/' },
                { name: 'Express.js', role: 'Framework', icon: 'express', mono: true, url: 'https://expressjs.com/' },
                { name: 'PHP', role: 'Language', icon: 'php', color: '#777BB4', url: 'https://www.php.net/' },
                { name: 'Laravel', role: 'PHP Framework', icon: 'laravel', color: '#FF2D20', url: 'https://laravel.com/' },
                { name: 'Python', role: 'Language', icon: 'python', color: '#3776AB', url: 'https://www.python.org/' },
            ],
        },
        {
            title: 'Database & ORM',
            items: [
                { name: 'PostgreSQL', role: 'Relational DB', icon: 'postgresql', color: '#4169E1', url: 'https://www.postgresql.org/' },
                { name: 'MySQL', role: 'Relational DB', icon: 'mysql', color: '#4479A1', url: 'https://www.mysql.com/' },
                { name: 'MongoDB', role: 'NoSQL DB', icon: 'mongodb', color: '#47A248', url: 'https://www.mongodb.com/' },
                { name: 'GORM', role: 'Go ORM', customImage: 'https://avatars.githubusercontent.com/u/10832266?s=200&v=4', url: 'https://gorm.io/' },
            ],
        },
        {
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
        { name: 'Rust', role: 'Systems Programming', icon: 'rust', mono: true, url: 'https://www.rust-lang.org/' },
        { name: 'Kotlin', role: 'Mobile Development', icon: 'kotlin', color: '#7F52FF', url: 'https://kotlinlang.org/' },
        { name: 'Flutter', role: 'Cross-Platform', icon: 'flutter', color: '#02569B', url: 'https://flutter.dev/' },
        { name: 'PyTorch', role: 'Deep Learning', icon: 'pytorch', color: '#EE4C2C', url: 'https://pytorch.org/' },
        { name: 'TensorFlow', role: 'Machine Learning', icon: 'tensorflow', color: '#FF6F00', url: 'https://www.tensorflow.org/' },
    ];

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
                <div className="max-w-2xl mb-14">
                    <h2
                        className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"
                        style={{ color: 'var(--text-main)' }}
                    >
                        {t('techStack.title', 'Core')} {t('techStack.titleHighlight', 'Technologies')}
                    </h2>
                    <p className="text-base" style={{ color: 'var(--text-muted)' }}>
                        Languages, frameworks, databases, and infrastructure tools I work with regularly.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {techCategories.map((category) => (
                        <div
                            key={category.title}
                            className="p-6 rounded-lg border"
                            style={{
                                borderColor: 'var(--border-subtle)',
                                backgroundColor: 'var(--bg-surface)',
                            }}
                        >
                            <h3
                                className="text-xs font-mono font-semibold uppercase tracking-wider mb-5 pb-3 border-b"
                                style={{
                                    color: 'var(--text-muted)',
                                    borderColor: 'var(--border-subtle)',
                                }}
                            >
                                {category.title}
                            </h3>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {category.items.map((tech) => (
                                    <a
                                        key={tech.name}
                                        href={tech.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group flex items-center justify-between gap-3 p-3 rounded-md border transition-colors duration-150 hover:border-[var(--accent)]"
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

                <div
                    className="mt-10 p-6 rounded-lg border"
                    style={{
                        borderColor: 'var(--border-subtle)',
                        backgroundColor: 'var(--bg-surface)',
                    }}
                >
                    <h3
                        className="text-xs font-mono font-semibold uppercase tracking-wider mb-5"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        Currently Exploring
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
                        {learningItems.map((tech) => (
                            <a
                                key={tech.name}
                                href={tech.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center gap-3 p-3 rounded-md border transition-colors duration-150 hover:border-[var(--accent)]"
                                style={{
                                    borderColor: 'var(--border-subtle)',
                                    backgroundColor: 'var(--bg-main)',
                                }}
                            >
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
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TechStack;
