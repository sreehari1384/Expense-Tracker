'use client';

import { useState, useEffect } from 'react';
import {
    Globe, DollarSign, User, Shield, Lock, Bell, Database, ChevronRight, Check
} from 'lucide-react';
import Modal from '@/components/ui/Modal';
import { useSettings } from '@/context/SettingsContext';
import styles from './page.module.css';
import { deleteUser } from 'firebase/auth';
import { auth } from '@/lib/firebase';

const CURRENCIES = [
    { label: 'USD ($)', value: 'USD ($)' },
    { label: 'EUR (€)', value: 'EUR (€)' },
    { label: 'GBP (£)', value: 'GBP (£)' },
    { label: 'INR (₹)', value: 'INR (₹)' },
    { label: 'JPY (¥)', value: 'JPY (¥)' },
];

const LANGUAGES = [
    { label: 'English', value: 'English' },
    { label: 'Spanish', value: 'Spanish' },
    { label: 'French', value: 'French' },
    { label: 'German', value: 'German' },
];

const AVATARS = [
    { label: 'Default', value: 'default', color: '#ccc' },
    { label: 'Blue', value: 'blue', color: '#3B82F6' },
    { label: 'Green', value: 'green', color: '#10B981' },
    { label: 'Purple', value: 'purple', color: '#8B5CF6' },
    { label: 'Pink', value: 'pink', color: '#EC4899' },
    { label: 'Orange', value: 'orange', color: '#F97316' },
];


export default function SettingsPage() {
    const { currency, setCurrency, language, setLanguage, username, setUsername, avatar, setAvatar, t, user } = useSettings();
    const [activeModal, setActiveModal] = useState<'currency' | 'language' | 'profile' | 'account' | 'password' | 'notifications' | 'backup' | null>(null);
    const [editName, setEditName] = useState(username);

    // Account State
    const [email, setEmail] = useState('');

    useEffect(() => {
        if (user?.email) {
            setEmail(user.email);
        }
    }, [user]);

    // Change Password State
    const [currentPass, setCurrentPass] = useState('');
    const [newPass, setNewPass] = useState('');
    const [confirmPass, setConfirmPass] = useState('');

    // Notifications State
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [pushNotifs, setPushNotifs] = useState(true);
    const [weeklyReport, setWeeklyReport] = useState(false);

    const handleSelectOption = (value: string) => {
        if (activeModal === 'currency') setCurrency(value);
        if (activeModal === 'language') setLanguage(value);
        if (activeModal === 'profile') setAvatar(value);
        if (activeModal !== 'profile') setActiveModal(null);
    };

    const saveProfile = () => {
        setUsername(editName);
        setActiveModal(null);
    };

    const handleDeleteAccount = async () => {
        if (!confirm("Are you sure you want to delete your account? This action cannot be undone.")) return;

        try {
            if (auth.currentUser) {
                await deleteUser(auth.currentUser);
                alert("Account deleted successfully.");
                window.location.href = '/signup';
            }
        } catch (error: any) {
            console.error("Error deleting account:", error);
            if (error.code === 'auth/requires-recent-login') {
                alert("Please log in again to delete your account.");
                // Redirect to login or show login modal (simple redirect for now)
                window.location.href = '/login';
            } else {
                alert("Failed to delete account. " + error.message);
            }
        }
    };

    const handleChangePassword = () => {
        if (newPass !== confirmPass) {
            alert(t.modal?.passMismatch || "Passwords don't match");
            return;
        }
        // Mock API call
        alert('Password updated successfully (Mock)');
        setActiveModal(null);
        setCurrentPass('');
        setNewPass('');
        setConfirmPass('');
    };

    const renderModalContent = () => {
        switch (activeModal) {
            case 'profile':
                return (
                    <div className={styles.profileEdit}>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>{t.settings.username}</label>
                            <input
                                className={styles.input}
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>{t.settings.selectAvatar}</label>
                            <div className={styles.avatarGrid}>
                                {AVATARS.map((av) => (
                                    <button
                                        key={av.value}
                                        className={styles.avatarOption}
                                        onClick={() => setAvatar(av.value)}
                                        style={{
                                            borderColor: avatar === av.value ? 'var(--primary-blue)' : 'transparent',
                                            borderWidth: 2,
                                            borderStyle: 'solid'
                                        }}
                                    >
                                        <div style={{ width: 40, height: 40, borderRadius: '50%', background: av.color }} />
                                    </button>
                                ))}
                            </div>
                        </div>
                        <button className={styles.saveBtn} onClick={saveProfile}>
                            {t.settings.save}
                        </button>
                    </div>
                );
            case 'account':
                return (
                    <div className={styles.profileEdit}>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Email Address</label>
                            <input
                                className={styles.input}
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                            />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Member Since</label>
                            <input className={styles.input} value={user?.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : "January 2026"} disabled />
                        </div>
                        <button className={`${styles.saveBtn} ${styles.deleteBtn}`} onClick={handleDeleteAccount}>
                            Delete Account
                        </button>
                    </div>
                );
            case 'password':
                return (
                    <div className={styles.profileEdit}>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Current Password</label>
                            <input type="password" className={styles.input} value={currentPass} onChange={e => setCurrentPass(e.target.value)} />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>New Password</label>
                            <input type="password" className={styles.input} value={newPass} onChange={e => setNewPass(e.target.value)} />
                        </div>
                        <div className={styles.inputGroup}>
                            <label className={styles.inputLabel}>Confirm New Password</label>
                            <input type="password" className={styles.input} value={confirmPass} onChange={e => setConfirmPass(e.target.value)} />
                        </div>
                        <button className={styles.saveBtn} onClick={handleChangePassword}>
                            Update Password
                        </button>
                    </div>
                );
            case 'notifications':
                return (
                    <div className={styles.profileEdit}>
                        <div className={styles.toggleRow} onClick={() => setEmailAlerts(!emailAlerts)}>
                            <span className={styles.toggleLabel}>Email Alerts</span>
                            <div className={`${styles.toggle} ${emailAlerts ? styles.active : ''}`}>
                                <div className={styles.toggleHandle} />
                            </div>
                        </div>
                        <div className={styles.toggleRow} onClick={() => setPushNotifs(!pushNotifs)}>
                            <span className={styles.toggleLabel}>Push Notifications</span>
                            <div className={`${styles.toggle} ${pushNotifs ? styles.active : ''}`}>
                                <div className={styles.toggleHandle} />
                            </div>
                        </div>
                        <div className={styles.toggleRow} onClick={() => setWeeklyReport(!weeklyReport)}>
                            <span className={styles.toggleLabel}>Weekly Report</span>
                            <div className={`${styles.toggle} ${weeklyReport ? styles.active : ''}`}>
                                <div className={styles.toggleHandle} />
                            </div>
                        </div>
                    </div>
                );
            case 'backup':
                return (
                    <div className={styles.profileEdit}>
                        <div className={styles.backupActions}>
                            <button className={styles.outlineBtn} onClick={() => alert('Export CSV Mock')}>export_data.csv</button>
                            <button className={styles.outlineBtn} onClick={() => alert('Export JSON Mock')}>export_data.json</button>
                        </div>
                    </div>
                );
            case 'currency':
            case 'language':
                const options = activeModal === 'currency' ? CURRENCIES : LANGUAGES;
                const currentValue = activeModal === 'currency' ? currency : language;
                return (
                    <div className={styles.optionsList}>
                        {options.map((opt) => (
                            <button
                                key={opt.value}
                                className={styles.optionItem}
                                onClick={() => handleSelectOption(opt.value)}
                            >
                                <span>{opt.label}</span>
                                {currentValue === opt.value && <Check size={20} className={styles.checkIcon} />}
                            </button>
                        ))}
                    </div>
                );
            default:
                return null;
        }
    };

    const getModalTitle = () => {
        switch (activeModal) {
            case 'currency': return t.settings.currency;
            case 'language': return t.settings.language;
            case 'profile': return t.settings.editProfile;
            case 'account': return t.settings.accountSettings;
            case 'password': return t.settings.changePassword;
            case 'notifications': return t.settings.notifications;
            case 'backup': return t.settings.backup;
            default: return '';
        }
    };

    return (
        <div>
            <div className={styles.header}>
                <h1 className={styles.title}>{t.settings.title}</h1>
            </div>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>{t.settings.profile}</h2>
                <div className={styles.card}>
                    <div className={styles.item} onClick={() => {
                        setEditName(username);
                        setActiveModal('profile');
                    }} style={{ cursor: 'pointer' }}>
                        <div className={styles.itemLeft}>
                            <div className={styles.iconBox}><User size={20} /></div>
                            <span className={styles.label}>{t.settings.editProfile}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <div style={{
                                width: 24, height: 24, borderRadius: '50%', marginRight: 8,
                                background: AVATARS.find(a => a.value === avatar)?.color || '#ccc'
                            }} />
                            <span className={styles.value}>{username}</span>
                            <ChevronRight size={20} color="#9CA3AF" />
                        </div>
                    </div>
                </div>
            </div>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>{t.settings.preferences}</h2>
                <div className={styles.card}>
                    <div className={styles.item} onClick={() => setActiveModal('currency')} style={{ cursor: 'pointer' }}>
                        <div className={styles.itemLeft}>
                            <div className={styles.iconBox}><DollarSign size={20} /></div>
                            <span className={styles.label}>{t.settings.currency}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <span className={styles.value}>{currency}</span>
                            <ChevronRight size={20} color="#9CA3AF" />
                        </div>
                    </div>
                    <div className={styles.item} onClick={() => setActiveModal('language')} style={{ cursor: 'pointer' }}>
                        <div className={styles.itemLeft}>
                            <div className={styles.iconBox}><Globe size={20} /></div>
                            <span className={styles.label}>{t.settings.language}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <span className={styles.value}>{language}</span>
                            <ChevronRight size={20} color="#9CA3AF" />
                        </div>
                    </div>
                </div>
            </div>

            <Modal
                isOpen={!!activeModal}
                onClose={() => setActiveModal(null)}
                title={getModalTitle()}
            >
                {renderModalContent()}
            </Modal>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>{t.settings.account}</h2>
                <div className={styles.card}>
                    <div className={styles.item} onClick={() => setActiveModal('account')} style={{ cursor: 'pointer' }}>
                        <div className={styles.itemLeft}>
                            <div className={styles.iconBox}><User size={20} /></div>
                            <span className={styles.label}>{t.settings.accountSettings}</span>
                        </div>
                        <ChevronRight size={20} color="#9CA3AF" />
                    </div>
                    <div className={styles.item} onClick={() => setActiveModal('password')} style={{ cursor: 'pointer' }}>
                        <div className={styles.itemLeft}>
                            <div className={styles.iconBox}><Lock size={20} /></div>
                            <span className={styles.label}>{t.settings.changePassword}</span>
                        </div>
                        <ChevronRight size={20} color="#9CA3AF" />
                    </div>
                </div>
            </div>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>{t.settings.data}</h2>
                <div className={styles.card}>
                    <div className={styles.item} onClick={() => setActiveModal('notifications')} style={{ cursor: 'pointer' }}>
                        <div className={styles.itemLeft}>
                            <div className={styles.iconBox}><Bell size={20} /></div>
                            <span className={styles.label}>{t.settings.notifications}</span>
                        </div>
                        <ChevronRight size={20} color="#9CA3AF" />
                    </div>
                    <div className={styles.item} onClick={() => setActiveModal('backup')} style={{ cursor: 'pointer' }}>
                        <div className={styles.itemLeft}>
                            <div className={styles.iconBox}><Database size={20} /></div>
                            <span className={styles.label}>{t.settings.backup}</span>
                        </div>
                        <ChevronRight size={20} color="#9CA3AF" />
                    </div>
                </div>
            </div>

            <button
                className={styles.logout}
                onClick={() => {
                    // Simulate logout
                    window.location.href = '/login';
                }}
            >
                {t.settings.logout}
            </button>

            <div className={styles.version}>
                {t.settings.version} 1.0.0
            </div>
        </div>
    );
}
