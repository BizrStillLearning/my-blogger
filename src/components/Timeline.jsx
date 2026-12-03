import React from 'react';
import { useTranslation } from 'react-i18next';
import { MapPin } from 'lucide-react';

const timelineItems = ['item1', 'item2'];

const Timeline = () => {
    const { t } = useTranslation();

    return (
        <section
            id="timeline"
            className="py-24 border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
        >
            <div className="max-w-6xl mx-auto px-6">
                <div className="max-w-2xl mb-14">
                    <h2
                        className="text-3xl sm:text-4xl font-bold tracking-tight mb-3"
                        style={{ color: 'var(--text-main)' }}
                    >
                        {t('timeline.title')} {t('timeline.titleHighlight')}
                    </h2>
                    <p className="text-base" style={{ color: 'var(--text-muted)' }}>
                        Academic milestones and engineering foundations.
                    </p>
                </div>

                <div className="divide-y border-t border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                    {timelineItems.map((itemKey) => {
                        const tags = t(`timeline.items.${itemKey}.tags`, { returnObjects: true });
                        return (
                            <article
                                key={itemKey}
                                className="py-8 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
                                style={{ borderColor: 'var(--border-subtle)' }}
                            >
                                <div className="md:col-span-4 space-y-1.5">
                                    <p
                                        className="text-sm font-mono font-semibold"
                                        style={{ color: 'var(--accent)' }}
                                    >
                                        {t(`timeline.items.${itemKey}.year`)}
                                    </p>
                                    <div
                                        className="flex items-center gap-1.5 text-sm"
                                        style={{ color: 'var(--text-muted)' }}
                                    >
                                        <MapPin size={14} aria-hidden="true" />
                                        <span>{t(`timeline.items.${itemKey}.location`)}</span>
                                    </div>
                                </div>

                                <div className="md:col-span-8 space-y-3">
                                    <div>
                                        <h3
                                            className="text-xl font-semibold tracking-tight"
                                            style={{ color: 'var(--text-main)' }}
                                        >
                                            {t(`timeline.items.${itemKey}.title`)}
                                        </h3>
                                        <p
                                            className="text-sm font-medium mt-0.5"
                                            style={{ color: 'var(--text-muted)' }}
                                        >
                                            {t(`timeline.items.${itemKey}.subtitle`)}
                                        </p>
                                    </div>

                                    <p
                                        className="text-base leading-relaxed"
                                        style={{ color: 'var(--text-muted)' }}
                                    >
                                        {t(`timeline.items.${itemKey}.description`)}
                                    </p>

                                    {Array.isArray(tags) && tags.length > 0 && (
                                        <div className="flex flex-wrap gap-2 pt-1">
                                            {tags.map((tag) => (
                                                <span
                                                    key={tag}
                                                    className="text-xs font-medium px-2.5 py-1 rounded border"
                                                    style={{
                                                        borderColor: 'var(--border-subtle)',
                                                        color: 'var(--text-main)',
                                                        backgroundColor: 'var(--bg-surface)',
                                                    }}
                                                >
                                                    {tag}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
};

export default Timeline;
