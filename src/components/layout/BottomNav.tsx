'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, List, PieChart, Settings } from 'lucide-react';
import clsx from 'clsx';
import { useSettings } from '@/context/SettingsContext';
import styles from './BottomNav.module.css';

export default function BottomNav() {
    const pathname = usePathname();
    const { t } = useSettings();

    const navItems = [
        { label: t.nav.overview, href: '/dashboard', icon: Home },
        { label: t.nav.transactions, href: '/activity', icon: List },
        { label: t.nav.settings, href: '/settings', icon: Settings },
    ];

    return (
        <nav className={styles.nav}>
            {navItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={clsx(styles.item, isActive && styles.active)}
                    >
                        <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                        <span>{item.label}</span>
                    </Link>
                );
            })}
        </nav>
    );
}
