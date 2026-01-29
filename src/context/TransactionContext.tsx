'use client';

import { createContext, useContext, useState, ReactNode, useMemo } from 'react';
import { ShoppingCart, Lock, User, AlertCircle, TrendingUp, TrendingDown, RefreshCw, PiggyBank } from 'lucide-react';

export type TransactionType = 'transaction' | 'security' | 'system' | 'savings';

export interface ActivityItem {
    id: number;
    title: string;
    description: string;
    amount?: number;
    time: string;
    date: string;
    type: TransactionType;
    icon: any; // Using any for simplicity with Lucide icons in state
    color: string;
    iconColor: string;
}

interface TransactionContextType {
    activities: ActivityItem[];
    addActivity: (item: Omit<ActivityItem, 'id' | 'time' | 'date'>) => void;
    totalIncome: number;
    totalExpenses: number;
    totalSavings: number;
    availableBalance: number;
}

const TransactionContext = createContext<TransactionContextType | undefined>(undefined);

const INITIAL_ACTIVITIES: ActivityItem[] = [];

export function TransactionProvider({ children }: { children: ReactNode }) {
    const [activities, setActivities] = useState<ActivityItem[]>(INITIAL_ACTIVITIES);

    const addActivity = (item: Omit<ActivityItem, 'id' | 'time' | 'date'>) => {
        const newActivity: ActivityItem = {
            ...item,
            id: Date.now(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            date: 'Today', // Simplifying for demo
        };
        setActivities(prev => [newActivity, ...prev]);
    };

    const { totalIncome, totalExpenses, totalSavings } = useMemo(() => {
        let income = 0;
        let expenses = 0;
        let savings = 0;

        activities.forEach(item => {
            if (item.amount) {
                // Determine type based on some logic if it's not explicitly stored in separate fields?
                // Actually, 'amount' in 'activities' usually had sign already for transaction history display.
                // But for calculation, we need to know the intent.
                // The current ActivityItem structure kind of mixes display concerns with data.
                // Using the 'type' field which we expanded:
                
                // Assuming consumers of addActivity set the correct sign on 'amount':
                // Income: +val
                // Expense: -val
                // Savings: -val (transfer out of available)

                // However, reliably extending this means checking how we store it.
                // Let's rely on the signed amount mostly, but 'savings' is a specific category.
                
                // Wait, 'TransactionType' is 'transaction' | 'security' | 'system' | 'savings'.
                // 'transaction' was generic. We might need to differentiate income vs expense if they both use 'transaction'.
                // Looking at prior code:
                // type: 'income' ? numAmount : -numAmount
                // and type was just passed to addActivity as 'transaction'.
                // This is slightly lossy.
                
                // Better approach: Check positive vs negative for income/expense
                // AND check if type is 'savings'.
                
                if (item.type === 'savings') {
                    savings += Math.abs(item.amount);
                } else if (item.amount > 0) {
                    income += item.amount;
                } else {
                    expenses += Math.abs(item.amount);
                }
            }
        });

        return { totalIncome: income, totalExpenses: expenses, totalSavings: savings };
    }, [activities]);

    const availableBalance = totalIncome - totalExpenses - totalSavings;

    return (
        <TransactionContext.Provider value={{ 
            activities, 
            addActivity,
            totalIncome,
            totalExpenses,
            totalSavings,
            availableBalance
        }}>
            {children}
        </TransactionContext.Provider>
    );
}

export function useTransactions() {
    const context = useContext(TransactionContext);
    if (context === undefined) {
        throw new Error('useTransactions must be used within a TransactionProvider');
    }
    return context;
}
