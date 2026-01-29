'use client';

import { Bell } from 'lucide-react';
import { useSettings } from '@/context/SettingsContext';
import styles from './Header.module.css';

export default function Header() {
    const { username, avatar, t } = useSettings();

    // Simple avatar mapping
    const getAvatarColor = (name: string) => {
        const colors: Record<string, string> = {
            'default': '#ccc',
            'blue': '#3B82F6',
            'green': '#10B981',
            'purple': '#8B5CF6',
            'pink': '#EC4899',
            'orange': '#F97316',
        };
        return colors[name] || '#ccc';
    };

    return (
        <header className={styles.header}>
            <div className={styles.profile}>
                <div className={styles.avatar}>
                    <div style={{ width: '100%', height: '100%', background: getAvatarColor(avatar), borderRadius: '50%' }} />
                </div>
                <div className={styles.greeting}>
                    <span className={styles.hello}>{t.goodMorning || 'Good Morning'},</span>
                    <span className={styles.name}>{username}</span>
                </div>
            </div>
            <div className={styles.actions}>
                <button className={styles.iconBtn} aria-label="Notifications">
                    <Bell size={20} />
                    <span className={styles.badge} />
                </button>
            </div>
        </header>
    );
}
