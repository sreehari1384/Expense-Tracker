'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import Card from '@/components/ui/Card';
import styles from './Charts.module.css';

const data = [
    { name: 'Shopping', value: 400, color: '#3B82F6' },
    { name: 'Food', value: 300, color: '#10B981' },
    { name: 'Bills', value: 300, color: '#F59E0B' },
    { name: 'Transport', value: 200, color: '#EF4444' },
];

export default function SpendingChart() {
    return (
        <Card className={styles.chartCard} hoverable>
            <h3 className={styles.title}>Spending Categories</h3>
            <div className={styles.chartContainer}>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                            ))}
                        </Pie>
                        <Tooltip />
                        <Legend
                            verticalAlign="bottom"
                            height={36}
                            iconType="circle"
                            formatter={(value) => <span style={{ color: '#6B7280', fontSize: '12px' }}>{value}</span>}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}
