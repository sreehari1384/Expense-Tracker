'use client';

import { useState } from 'react';
import { Search, ChevronDown, ChevronUp, Mail, MessageSquare } from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import styles from './page.module.css';
import clsx from 'clsx';

const FAQS = [
    { id: 1, question: 'How do I reset my password?', answer: 'Go to Settings > Account & Security > Change Password to update your credentials.' },
    { id: 2, question: 'Can I export my data?', answer: 'Yes, you can export your transaction history from the Settings > Data & Alerts > Data Backup section.' },
    { id: 3, question: 'How do I add a new card?', answer: 'Navigate to the Cards tab and tap the + icon in the top right corner to link a new payment method.' },
];

export default function SupportPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    const toggleFaq = (id: number) => {
        setOpenFaq(openFaq === id ? null : id);
    };

    return (
        <div>
            <div className={styles.header}>
                <h1 className={styles.title}>How can we help?</h1>
                <div className={styles.searchWrapper}>
                    <Search className={styles.searchIcon} size={20} />
                    <input
                        type="text"
                        placeholder="Search for issues..."
                        className={styles.searchInput}
                    />
                </div>
            </div>

            <div className={styles.categories}>
                <button className={clsx(styles.pill, styles.activePill)}>Popular</button>
                <button className={styles.pill}>Budgeting</button>
                <button className={styles.pill}>Account</button>
                <button className={styles.pill}>System</button>
            </div>

            <div className={styles.faqSection}>
                <h2 className={styles.sectionTitle}>Frequently Asked Questions</h2>
                {FAQS.map(faq => (
                    <div key={faq.id} className={styles.accordionItem}>
                        <div className={styles.accordionHeader} onClick={() => toggleFaq(faq.id)}>
                            {faq.question}
                            {openFaq === faq.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                        </div>
                        {openFaq === faq.id && (
                            <div className={styles.accordionContent}>
                                {faq.answer}
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className={styles.contact}>
                <div className={styles.contactRow}>
                    <span className={styles.contactLabel}>Email Support</span>
                    <span className={styles.responseTime}>Avg. 2 hrs</span>
                </div>
                <p style={{ color: '#6B7280', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    Send us a detailed message and we'll get back to you.
                </p>
                <Button variant="outline" fullWidth icon={<Mail size={18} />}>
                    Contact Support
                </Button>
            </div>

            <div className={styles.contact}>
                <div className={styles.contactRow}>
                    <span className={styles.contactLabel}>Send a Message</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <Input placeholder="Topic" />
                    <textarea
                        placeholder="Describe your issue..."
                        style={{
                            width: '100%',
                            padding: '0.75rem',
                            borderRadius: '0.75rem',
                            border: '1px solid var(--border-color)',
                            minHeight: '100px',
                            fontFamily: 'inherit'
                        }}
                    />
                    <Button fullWidth icon={<MessageSquare size={18} />}>
                        Submit Request
                    </Button>
                </div>
            </div>
        </div>
    );
}
