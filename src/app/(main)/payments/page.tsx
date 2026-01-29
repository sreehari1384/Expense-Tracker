'use client';

import { CreditCard, Send, Calendar, Check, Clock, AlertCircle, Receipt } from 'lucide-react';
import { toast } from 'sonner';
import Card from '@/components/ui/Card';
import styles from './page.module.css';
import clsx from 'clsx';

const TRANSACTIONS = [
    { id: 1, name: 'Electric Bill', amount: -150.00, status: 'success', date: 'Today, 2:30 PM' },
    { id: 2, name: 'Freelance Work', amount: 450.00, status: 'success', date: 'Yesterday, 10:00 AM' },
    { id: 3, name: 'Bank Transfer', amount: -200.00, status: 'pending', date: 'Yesterday, 6:00 PM' },
    { id: 4, name: 'Netflix', amount: -15.99, status: 'failed', date: 'Oct 24, 2025' },
];

export default function PaymentsPage() {
    const handleAction = (action: string) => {
        toast.info(`${action}`, {
            description: 'Opening payment gateway or scheduling form...',
        });
    };

    return (
        <div>
            <div className={styles.header}>
                <h1 className={styles.title}>Payments</h1>
            </div>

            <div className={styles.summary}>
                <Card className={styles.summaryCard}>
                    <span className={styles.sumLabel}>Total Spent</span>
                    <span className={styles.sumAmount}>$1,250.00</span>
                </Card>
                <Card className={styles.summaryCard}>
                    <span className={styles.sumLabel}>Upcoming</span>
                    <span className={styles.sumAmount}>$340.00</span>
                </Card>
            </div>

            <div className={styles.actions}>
                <button
                    className={styles.actionBtn}
                    onClick={() => handleAction('Pay Bills')}
                >
                    <div className={styles.iconBox}>
                        <Receipt size={24} />
                    </div>
                    <span className={styles.actionLabel}>Pay Bills</span>
                </button>
                <button
                    className={styles.actionBtn}
                    onClick={() => handleAction('Transfer Money')}
                >
                    <div className={styles.iconBox}>
                        <Send size={24} />
                    </div>
                    <span className={styles.actionLabel}>Transfer</span>
                </button>
                <button
                    className={styles.actionBtn}
                    onClick={() => handleAction('Scheduled Payments')}
                >
                    <div className={styles.iconBox}>
                        <Calendar size={24} />
                    </div>
                    <span className={styles.actionLabel}>Scheduled</span>
                </button>
            </div>

            <h2 className={styles.sectionTitle}>Recent Transactions</h2>
            <div className={styles.list}>
                {TRANSACTIONS.map(tx => (
                    <div key={tx.id} className={styles.transaction}>
                        <div className={styles.txLeft}>
                            <div className={styles.txIcon}>
                                {tx.status === 'success' ? <Check size={20} /> :
                                    tx.status === 'pending' ? <Clock size={20} /> :
                                        <AlertCircle size={20} />}
                            </div>
                            <div className={styles.txInfo}>
                                <span className={styles.txName}>{tx.name}</span>
                                <span className={clsx(styles.txStatus, styles[tx.status])}>
                                    {tx.status}
                                </span>
                            </div>
                        </div>
                        <div className={clsx(styles.txAmount, tx.amount > 0 ? styles.income : styles.expense)}>
                            {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(2)}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
