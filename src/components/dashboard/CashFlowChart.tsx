'use client';

import { useMemo } from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import Card from '@/components/ui/Card';
import styles from './Charts.module.css';
import { useTransactions } from '@/context/TransactionContext';

export default function CashFlowChart() {
    const { activities } = useTransactions();

    const data = useMemo(() => {
        // Simple aggregation by date/day
        // Since our mock date is just 'Today' or 'Yesterday', we map those.
        // In a real app, we'd parse ISO dates.

        const dayMap = new Map<string, { name: string, income: number, expense: number }>();

        activities.forEach(act => {
            const key = act.date; // 'Today', etc.
            if (!dayMap.has(key)) {
                dayMap.set(key, { name: key, income: 0, expense: 0 });
            }
            const entry = dayMap.get(key)!;

            if (act.type === 'transaction' || act.type === 'savings' || act.type === 'income' as any /* handle internal typings if loose */) {
                // We rely on amount sign or separate tracking.
                // In my context update, I realized 'type' is 'savings' | 'transaction'.
                // Income was pos amount, Expense was neg amount.
                // Savings was savings type (neg amount).

                // Let's check amounts.
                if (act.type === 'savings') {
                    // Savings is an outflow from available, technically an expense in cash flow Terms?
                    // Or maybe ignore savings for "Income vs Expense" chart?
                    // Usually Cash Flow = Income vs Expenses. Savings is internal transfer or expense depending on view.
                    // Let's count Savings as Expense for the chart to balance the flow, or ignore.
                    // If I transfer to savings, it's money 'used'.
                    // Let's treat it as expense for now so it shows up.
                    entry.expense += Math.abs(act.amount || 0);
                } else {
                    if ((act.amount || 0) > 0) {
                        entry.income += (act.amount || 0);
                    } else {
                        entry.expense += Math.abs(act.amount || 0);
                    }
                }
            }
        });

        // Convert map to array and maybe sort?
        // If empty, show empty state or at least one placeholder day?
        const result = Array.from(dayMap.values());

        if (result.length === 0) {
            return [
                { name: 'Mon', income: 0, expense: 0 },
                { name: 'Tue', income: 0, expense: 0 },
                { name: 'Wed', income: 0, expense: 0 },
                { name: 'Thu', income: 0, expense: 0 },
                { name: 'Fri', income: 0, expense: 0 },
                { name: 'Sat', income: 0, expense: 0 },
                { name: 'Sun', income: 0, expense: 0 },
            ];
        }

        return result.reverse(); // Newest is first in activities, but charts usually go left-to-right (old to new)
    }, [activities]);

    return (
        <Card className={styles.chartCard} hoverable>
            <h3 className={styles.title}>Cash Flow</h3>
            <div className={styles.chartContainer}>
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} barGap={4}>
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fontSize: 12, fill: '#9CA3AF' }}
                            dy={10}
                        />
                        <Tooltip
                            cursor={{ fill: 'transparent' }}
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        />
                        <Bar dataKey="income" fill="#10B981" radius={[4, 4, 4, 4]} barSize={8} />
                        <Bar dataKey="expense" fill="#EF4444" radius={[4, 4, 4, 4]} barSize={8} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
