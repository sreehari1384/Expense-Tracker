'use client';

import { useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import clsx from 'clsx';
import { useTransactions } from '@/context/TransactionContext';
import { useSettings } from '@/context/SettingsContext';
import styles from './page.module.css';

export default function ActivityPage() {
    const { t } = useSettings();
    const TABS = [t.activity.filterAll, t.activity.filterTransactions];
    const [activeTab, setActiveTab] = useState(TABS[0]);
    const { activities } = useTransactions();

    // Group activities by date
    const groupedActivities = activities.reduce((acc, activity) => {
        const date = activity.date;
        if (!acc[date]) {
            acc[date] = [];
        }
        acc[date].push(activity);
        return acc;
    }, {} as Record<string, typeof activities>);

    // Sort groups if needed, key order is respected in JS usually but better to be explicit in real app
    // For this demo, we assume "Today" comes first if we just iterate keys or the provider gives sorted list.
    // The provider unshifts, so "Today" (newest) is first.

    const filteredGroups = Object.entries(groupedActivities).map(([date, items]) => {
        // Map tabs to types. 'All' passes everything.
        let filterType = null;
        if (activeTab === t.activity.filterTransactions) filterType = 'transaction';

        const filteredItems = items.filter(item =>
            activeTab === t.activity.filterAll ? true : item.type === filterType
        );

        return { date, items: filteredItems };
    }).filter(group => group.items.length > 0);

    return (
        <div>
            <div className={styles.header}>
                <h1 className={styles.title}>{t.activity.title}</h1>
                <button className={styles.filterBtn}>
                    <SlidersHorizontal size={20} />
                </button>
            </div>

            <div className={styles.tabs}>
                {TABS.map(tab => (
                    <button
                        key={tab}
                        className={clsx(styles.tab, activeTab === tab && styles.activeTab)}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className={styles.timeline}>
                {filteredGroups.length > 0 ? (
                    filteredGroups.map((group, index) => (
                        <div key={index} className={styles.group}>
                            <div className={styles.dateLabel}>{group.date}</div>
                            <div className={styles.list}>
                                {group.items.map(item => {
                                    const Icon = item.icon;
                                    return (
                                        <div key={item.id} className={styles.item}>
                                            <div className={styles.icon} style={{ backgroundColor: item.color }}>
                                                <Icon size={24} color={item.iconColor} />
                                            </div>
                                            <div className={styles.details}>
                                                <div className={styles.actTitle}>{item.title}</div>
                                                <div className={styles.description}>{item.description}</div>
                                                <div className={styles.time}>{item.time}</div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))
                ) : (
                    <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-secondary)' }}>
                        No activities found for this filter.
                    </div>
                )}
            </div>
        </div>
    );
}
