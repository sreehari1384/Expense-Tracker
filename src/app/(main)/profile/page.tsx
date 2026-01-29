'use client';

import { Camera, Mail, Phone, Shield, Bell, LogOut, ChevronRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import styles from './page.module.css';
import clsx from 'clsx';

export default function ProfilePage() {
    return (
        <div>
            <div className={styles.header}>
                <div className={styles.avatarWrapper}>
                    <div className={styles.avatar}>
                        {/* Img placeholder */}
                    </div>
                    <div className={styles.editIcon}>
                        <Camera size={16} />
                    </div>
                </div>
                <h1 className={styles.name}>Alex Johnson</h1>
                <span className={styles.plan}>Pro Member</span>
            </div>

            <div className={styles.section}>
                <div className={styles.infoItem}>
                    <Mail className={styles.infoIcon} size={20} />
                    <div className={styles.infoContent}>
                        <span className={styles.infoLabel}>Email</span>
                        <span className={styles.infoValue}>alex.johnson@example.com</span>
                    </div>
                </div>
                <div className={styles.infoItem}>
                    <Phone className={styles.infoIcon} size={20} />
                    <div className={styles.infoContent}>
                        <span className={styles.infoLabel}>Phone</span>
                        <span className={styles.infoValue}>+1 (555) 123-4567</span>
                    </div>
                </div>
                <div style={{ marginTop: '1rem' }}>
                    <Button fullWidth>Edit Profile</Button>
                </div>
            </div>

            <div className={styles.section}>
                <div className={styles.menuItem}>
                    <div className={styles.menuLeft}>
                        <Shield size={20} />
                        Security
                    </div>
                    <ChevronRight size={20} color="#9CA3AF" />
                </div>
                <div className={styles.menuItem}>
                    <div className={styles.menuLeft}>
                        <Bell size={20} />
                        Notifications
                    </div>
                    <ChevronRight size={20} color="#9CA3AF" />
                </div>
                <div className={styles.menuItem}>
                    <div className={clsx(styles.menuLeft, styles.destructive)}>
                        <LogOut size={20} />
                        Log Out
                    </div>
                </div>
            </div>
        </div>
    );
}
