import Header from '@/components/layout/Header';
import BottomNav from '@/components/layout/BottomNav';
import { SettingsProvider } from '@/context/SettingsContext';
import styles from './layout.module.css';

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <SettingsProvider>
            <div className={styles.container}>
                <Header />
                <main className={styles.content}>
                    {children}
                </main>
                <BottomNav />
            </div>
        </SettingsProvider>
    );
}
