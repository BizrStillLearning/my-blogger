import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { X } from 'lucide-react';

const galleryConfig = [
    {
        id: 'pondokPesantren',
        categoryKey: 'life',
        image: 'https://images.unsplash.com/photo-1590076214667-c0f33b98c422?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: 'robotics',
        categoryKey: 'tech',
        image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: 'setup',
        categoryKey: 'setup',
        image: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: 'uiDesign',
        categoryKey: 'design',
        image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?q=80&w=2070&auto=format&fit=crop',
    },
];

const Gallery = () => {
    const { t } = useTranslation();
    const [filter, setFilter] = useState('all');
    const [selectedItem, setSelectedItem] = useState(null);

    const categoryKeys = ['all', 'tech', 'life', 'setup', 'design'];

    const filteredData = filter === 'all'
        ? galleryConfig
        : galleryConfig.filter((item) => item.categoryKey === filter);

    useEffect(() => {
        document.body.style.overflow = selectedItem ? 'hidden' : 'unset';
        const handleEsc = (e) => {
            if (e.key === 'Escape') setSelectedItem(null);
        };
        window.addEventListener('keydown', handleEsc);
        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleEsc);
        };
    }, [selectedItem]);

    return (
        <section
            id="gallery"
            className="py-24 border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
        >
            <div className="max-w-6xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                    <div>
                        <h2
                            className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"
                            style={{ color: 'var(--text-main)' }}
                        >
                            {t('gallerySection.title')} {t('gallerySection.titleHighlight')}
                        </h2>
                        <p className="text-base" style={{ color: 'var(--text-muted)' }}>
                            {t('gallerySection.subtitle')}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
                        {categoryKeys.map((catKey) => {
                            const active = filter === catKey;
                            return (
                                <button
                                    key={catKey}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => setFilter(catKey)}
                                    className="h-9 px-4 rounded-md text-xs font-medium border transition-colors duration-150 cursor-pointer"
                                    style={{
                                        borderColor: active ? 'var(--accent)' : 'var(--border-subtle)',
                                        backgroundColor: active ? 'var(--accent)' : 'transparent',
                                        color: active ? '#ffffff' : 'var(--text-main)',
                                    }}
                                >
                                    {t(`gallerySection.categories.${catKey}`)}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredData.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => setSelectedItem(item)}
                            className="group text-left rounded-lg border overflow-hidden flex flex-col transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent)] cursor-pointer"
                            style={{
                                borderColor: 'var(--border-subtle)',
                                backgroundColor: 'var(--bg-surface)',
                            }}
                        >
                            <div className="w-full aspect-[4/3] overflow-hidden border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                                <img
                                    src={item.image}
                                    alt={t(`gallerySection.items.${item.id}.title`)}
                                    loading="lazy"
                                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                />
                            </div>

                            <div className="p-5 flex-1 flex flex-col">
                                <span
                                    className="text-xs font-mono font-medium mb-1.5"
                                    style={{ color: 'var(--accent)' }}
                                >
                                    {t(`gallerySection.categories.${item.categoryKey}`)}
                                </span>
                                <h3
                                    className="text-base font-semibold tracking-tight mb-1.5"
                                    style={{ color: 'var(--text-main)' }}
                                >
                                    {t(`gallerySection.items.${item.id}.title`)}
                                </h3>
                                <p
                                    className="text-sm leading-relaxed line-clamp-2"
                                    style={{ color: 'var(--text-muted)' }}
                                >
                                    {t(`gallerySection.items.${item.id}.description`)}
                                </p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {createPortal(
                <AnimatePresence>
                    {selectedItem && (
                        <div
                            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 md:p-10"
                            role="dialog"
                            aria-modal="true"
                            aria-label={t(`gallerySection.items.${selectedItem.id}.title`)}
                        >
                            <div
                                onClick={() => setSelectedItem(null)}
                                className="absolute inset-0 bg-black/75 cursor-pointer"
                            />

                            <div
                                className="relative w-full max-w-4xl rounded-lg overflow-hidden border shadow-2xl flex flex-col md:flex-row z-10 max-h-[90vh]"
                                style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-subtle)',
                                }}
                            >
                                <button
                                    type="button"
                                    onClick={() => setSelectedItem(null)}
                                    aria-label="Close modal"
                                    className="absolute top-3 right-3 z-20 h-9 w-9 rounded-md border flex items-center justify-center cursor-pointer transition-opacity hover:opacity-80"
                                    style={{
                                        backgroundColor: 'var(--bg-main)',
                                        borderColor: 'var(--border-subtle)',
                                        color: 'var(--text-main)',
                                    }}
                                >
                                    <X size={16} />
                                </button>

                                <div className="w-full md:w-3/5 aspect-[4/3] md:aspect-auto bg-black">
                                    <img
                                        src={selectedItem.image}
                                        alt={t(`gallerySection.items.${selectedItem.id}.title`)}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                <div
                                    className="w-full md:w-2/5 p-6 md:p-8 flex flex-col justify-center overflow-y-auto border-t md:border-t-0 md:border-l"
                                    style={{ borderColor: 'var(--border-subtle)' }}
                                >
                                    <p
                                        className="text-xs font-mono font-medium mb-2"
                                        style={{ color: 'var(--accent)' }}
                                    >
                                        {t(`gallerySection.categories.${selectedItem.categoryKey}`)}
                                    </p>
                                    <h3
                                        className="text-2xl font-bold tracking-tight mb-3"
                                        style={{ color: 'var(--text-main)' }}
                                    >
                                        {t(`gallerySection.items.${selectedItem.id}.title`)}
                                    </h3>
                                    <p
                                        className="text-sm sm:text-base leading-relaxed"
                                        style={{ color: 'var(--text-muted)' }}
                                    >
                                        {t(`gallerySection.items.${selectedItem.id}.description`)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </section>
    );
};

export default Gallery;
