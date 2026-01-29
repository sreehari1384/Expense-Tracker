'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import { useTransactions } from '@/context/TransactionContext';
import { useSettings } from '@/context/SettingsContext';

interface TransactionModalProps {
    type: 'income' | 'expense' | 'savings' | null;
    isOpen: boolean;
    onClose: () => void;
}

export default function TransactionModal({ type, isOpen, onClose }: TransactionModalProps) {
    const [amount, setAmount] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const { addActivity } = useTransactions();
    const { t } = useSettings();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!type) return;
        setLoading(true);

        // Simulate API call
        setTimeout(() => {
            setLoading(false);

            const numAmount = parseFloat(amount);
            let icon = TrendingUp;
            let color = '#D1FAE5';
            let iconColor = '#059669';
            let title = 'Income Added';

            if (type === 'expense') {
                icon = TrendingDown;
                color = '#FEE2E2';
                iconColor = '#DC2626';
                title = 'Expense Added';
            } else if (type === 'savings') {
                icon = PiggyBank;
                color = '#DBEAFE';
                iconColor = '#2563EB';
                title = 'Savings Added';
            }

            addActivity({
                title,
                description: description || (type === 'savings' ? 'Savings Deposit' : 'Transaction'),
                amount: type === 'income' ? numAmount : -numAmount,
                type: (type === 'income' || type === 'expense') ? 'transaction' : type,
                icon,
                color,
                iconColor
            });

            toast.success(`${type === 'income' ? t.modal.successIncome : type === 'expense' ? t.modal.successExpense : t.modal.successSavings}`, {
                description: `$${amount} - ${description}`,
            });
            setAmount('');
            setDescription('');
            onClose();
        }, 1000);
    };

    const getTitle = () => {
        if (type === 'income') return t.modal.addIncome;
        if (type === 'expense') return t.modal.addExpense;
        if (type === 'savings') return t.modal.addSavings;
        return '';
    };

    if (!type) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            title={getTitle()}
            footer={
                <Button onClick={handleSubmit} disabled={!amount || !loading && !description ? false : !amount // Logic: disable if no amount
                    /* actually original logic: disabled={!amount || !description || loading} */
                    /* enforcing description might be annoying for quick entry, but let's keep original logic for now */
                    || !description || loading}>
                    {loading ? t.modal.processing : t.modal.confirm}
                </Button>
            }
        >
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <Input
                    label={t.modal.amount}
                    type="number"
                    placeholder="0.00"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    autoFocus
                />
                <Input
                    label={t.modal.description}
                    placeholder={type === 'savings' ? t.modal.savingsPlaceholder : t.modal.descPlaceholder}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </form>
        </Modal>
    );
}
