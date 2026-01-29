'use client';

import { useState } from 'react';
import { ArrowUpRight, ArrowDownLeft, PiggyBank, TrendingUp } from 'lucide-react';
import Card from '@/components/ui/Card';
import TransactionModal from './TransactionModal';
import styles from './BalanceCard.module.css';
import { useTransactions } from '@/context/TransactionContext';
import { useSettings } from '@/context/SettingsContext';

export default function BalanceCard() {
    const [modalType, setModalType] = useState<'income' | 'expense' | 'savings' | null>(null);
    const { availableBalance } = useTransactions();
    const { getCurrencySymbol, t } = useSettings();
    const symbol = getCurrencySymbol();

    return (
        <>
            <Card variant="gradient" className={styles.container}>
                <div className={styles.label}>{t.availableBalance}</div>
                <div className={styles.balanceRow}>
                    <span className={styles.amount}>
                        {symbol}{availableBalance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </span>
                    <span className={styles.trend}>
                        <TrendingUp size={14} /> +0%
                    </span>
                </div>

                <div className={styles.actions}>
                    <button
                        className={styles.actionBtn}
                        onClick={() => setModalType('income')}
                    >
                        <div className={styles.iconCircle}>
                            <ArrowDownLeft size={24} />
                        </div>
                        <span className={styles.actionLabel}>{t.addIncome}</span>
                    </button>
                    <button
                        className={styles.actionBtn}
                        onClick={() => setModalType('expense')}
                    >
                        <div className={styles.iconCircle}>
                            <ArrowUpRight size={24} />
                        </div>
                        <span className={styles.actionLabel}>{t.addExpense}</span>
                    </button>
                    <button
                        className={styles.actionBtn}
                        onClick={() => setModalType('savings')}
                    >
                        <div className={styles.iconCircle}>
                            <PiggyBank size={24} />
                        </div>
                        <span className={styles.actionLabel}>{t.addSavings}</span>
                    </button>
                </div>
            </Card>

            <TransactionModal
                type={modalType}
                isOpen={!!modalType}
                onClose={() => setModalType(null)}
            />
        </>
    );
}
