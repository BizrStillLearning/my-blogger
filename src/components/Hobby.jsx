import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import HobbyDetail from './HobbyDetail.jsx';
import { useTranslation } from 'react-i18next';
import { Code2, Gamepad2, Music, Film, ArrowUpRight } from 'lucide-react';

const hobbyConfig = [
    { id: 'coding', index: '01', icon: Code2 },
    { id: 'gaming', index: '02', icon: Gamepad2 },
    { id: 'music', index: '03', icon: Music },
    { id: 'film', index: '04', icon: Film },
];

const HobbyCard = ({ data, onClick, isId }) => {
    const { t } = useTranslation();
    const itemKey = data.id;
    const Icon = data.icon;

    return (
        <button
            type="button"
            onClick={() => onClick(data.id)}
            className="group text-left p-6 rounded-lg border flex flex-col justify-between gap-8 transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)] cursor-pointer h-full"
            style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-surface)',
            }}
            aria-label={t(`hobbySection.items.${itemKey}.title`)}
        >
            <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-3">
                    <span
                        className="text-xs font-mono font-medium"
                        style={{ color: 'var(--text-muted)' }}
                    >
                        {data.index}
                    </span>
                    <Icon size={18} style={{ color: 'var(--accent)' }} aria-hidden="true" />
                </div>
                <ArrowUpRight
                    size={16}
                    className="opacity-40 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150"
                    style={{ color: 'var(--text-main)' }}
                    aria-hidden="true"
                />
            </div>

            <div>
                <p
                    className="text-xs font-mono font-medium mb-1.5"
                    style={{ color: 'var(--accent)' }}
                >
                    {t(`hobbySection.items.${itemKey}.subtitle`)}
                </p>
                <h3
                    className="text-xl font-semibold tracking-tight mb-2"
                    style={{ color: 'var(--text-main)' }}
                >
                    {t(`hobbySection.items.${itemKey}.title`)}
                </h3>
                <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: 'var(--text-muted)' }}
                >
                    {t(`hobbySection.items.${itemKey}.description`)}
                </p>
                <span
                    className="text-xs font-mono inline-flex items-center gap-1 opacity-70 group-hover:opacity-100 transition-opacity"
                    style={{ color: 'var(--accent)' }}
                >
                    {isId ? 'Buka detail' : 'Open detail'} →
                </span>
            </div>
        </button>
    );
};

const Hobby = () => {
    const { t, i18n } = useTranslation();
    const isId = (i18n.language || 'en').startsWith('id');
    const [activeHobby, setActiveHobby] = useState(null);

    return (
        <section
            id="hobby"
            className="py-24 border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
        >
            <div className="max-w-6xl mx-auto px-6">
                <div className="max-w-2xl mb-14">
                    <h2
                        className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"
                        style={{ color: 'var(--text-main)' }}
                    >
                        {t('hobbySection.title')} {t('hobbySection.titleHighlight')}
                    </h2>
                    <p className="text-base" style={{ color: 'var(--text-muted)' }}>
                        {isId
                            ? 'Pilih salah satu bidang untuk melihat statistik, koleksi, dan daftar favorit.'
                            : 'Select any area to inspect stats, collections, and curated favorites.'}
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {hobbyConfig.map((hobby) => (
                        <HobbyCard
                            key={hobby.id}
                            data={hobby}
                            isId={isId}
                            onClick={setActiveHobby}
                        />
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {activeHobby && (
                    <HobbyDetail
                        isOpen={!!activeHobby}
                        hobbyId={activeHobby}
                        onClose={() => setActiveHobby(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
};

export default Hobby;
