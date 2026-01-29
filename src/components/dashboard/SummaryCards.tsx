'use client';

import Card from '@/components/ui/Card';
import styles from './SummaryCards.module.css';
import { useTransactions } from '@/context/TransactionContext';
import { useSettings } from '@/context/SettingsContext';

export default function SummaryCards() {
    const { totalIncome, totalExpenses, totalSavings } = useTransactions();
    const { getCurrencySymbol, t } = useSettings();
    const symbol = getCurrencySymbol();

    const formatCurrency = (val: number) => {
        return symbol + val.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 });
    };

    return (
        <div className={styles.grid}>
            <Card className={styles.card}>
                <div className={styles.header}>
                    <span className={styles.dot} style={{ background: '#10B981' }} />
                    {t.income}
                </div>
                <div className={styles.amount}>{formatCurrency(totalIncome)}</div>
            </Card>

            <Card className={styles.card}>
                <div className={styles.header}>
                    <span className={styles.dot} style={{ background: '#EF4444' }} />
                    {t.expenses}
                </div>
                <div className={styles.amount}>{formatCurrency(totalExpenses)}</div>
            </Card>

            <Card className={styles.card}>
                <div className={styles.header}>
                    <span className={styles.dot} style={{ background: '#3B82F6' }} />
                    {t.savings}
                </div>
                <div className={styles.amount}>{formatCurrency(totalSavings)}</div>
                <div className={styles.trend}>+0%</div>
            </Card>
        </div>
    );
}
