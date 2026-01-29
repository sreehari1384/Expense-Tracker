'use client';

import { useState } from 'react';
import { Wifi, Snowflake, Edit, Shield, Trash2, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import clsx from 'clsx';
import styles from './page.module.css';

const INITIAL_CARDS = [
    { id: 1, type: 'Visa', number: '•••• •••• •••• 4589', balance: 14235.00, holder: 'ALEX JOHNSON', theme: 'blue' },
    { id: 2, type: 'Mastercard', number: '•••• •••• •••• 9021', balance: 5600.50, holder: 'ALEX JOHNSON', theme: 'gold' },
];

export default function CardsPage() {
    const [cards, setCards] = useState(INITIAL_CARDS);
    const [frozen, setFrozen] = useState(false);
    const [acticeCardIndex, setActiveCardIndex] = useState(0);

    const activeCard = cards[acticeCardIndex];

    const handleRemove = () => {
        if (!activeCard) return;

        // Simulate API call
        toast.promise(new Promise(resolve => setTimeout(resolve, 1000)), {
            loading: 'Removing card...',
            success: () => {
                const newCards = cards.filter(c => c.id !== activeCard.id);
                setCards(newCards);
                setActiveCardIndex(0); // Reset to first card
                return 'Card removed successfully';
            },
            error: 'Failed to remove card',
        });
    };

    return (
        <div>
            <div className={styles.header}>
                <h1 className={styles.title}>My Cards</h1>
            </div>

            {cards.length > 0 ? (
                <>
                    <div className={styles.carousel}>
                        {cards.map((card, index) => (
                            <div
                                key={card.id}
                                className={styles.cardContainer}
                                onClick={() => setActiveCardIndex(index)}
                            >
                                <div
                                    className={clsx(
                                        styles.creditCard,
                                        styles[card.theme],
                                        index !== acticeCardIndex && styles.inactiveCard // If you had such a style
                                    )}
                                    style={{ opacity: index === acticeCardIndex ? 1 : 0.7, transform: index === acticeCardIndex ? 'scale(1)' : 'scale(0.95)', transition: 'all 0.3s ease' }}
                                >
                                    <div className={styles.cardTop}>
                                        <div>
                                            <div className={styles.balanceLabel}>Current Balance</div>
                                            <div className={styles.balance}>${card.balance.toLocaleString()}</div>
                                        </div>
                                        <Wifi size={24} />
                                    </div>

                                    <div className={styles.cardMiddle}>
                                        {card.number}
                                    </div>

                                    <div className={styles.cardBottom}>
                                        <div className={styles.holder}>{card.holder}</div>
                                        <div className={styles.cardType}>{card.type}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className={styles.settings}>
                        <div className={styles.settingItem}>
                            <div className={styles.settingLeft}>
                                <div className={styles.settingIcon}>
                                    <Snowflake size={20} />
                                </div>
                                <span className={styles.settingLabel}>Freeze Card</span>
                            </div>
                            <div
                                className={clsx(styles.toggle, frozen && styles.toggleActive)}
                                onClick={() => {
                                    setFrozen(!frozen);
                                    toast.success(frozen ? `Card un-frozen` : `Card frozen`);
                                }}
                            >
                                <div className={styles.toggleHandle} />
                            </div>
                        </div>

                        <div className={styles.settingItem} onClick={() => toast.info('Edit details feature')}>
                            <div className={styles.settingLeft}>
                                <div className={styles.settingIcon}>
                                    <Edit size={20} />
                                </div>
                                <span className={styles.settingLabel}>Edit Card Details</span>
                            </div>
                            <ChevronRight size={20} color="#9CA3AF" />
                        </div>

                        <div className={styles.settingItem} onClick={() => toast.info('Security settings feature')}>
                            <div className={styles.settingLeft}>
                                <div className={styles.settingIcon}>
                                    <Shield size={20} />
                                </div>
                                <span className={styles.settingLabel}>Security & PIN</span>
                            </div>
                            <ChevronRight size={20} color="#9CA3AF" />
                        </div>

                        <div className={styles.settingItem} onClick={handleRemove}>
                            <div className={styles.settingLeft}>
                                <div className={clsx(styles.settingIcon, styles.destructiveIcon)}>
                                    <Trash2 size={20} color="#DC2626" />
                                </div>
                                <span className={clsx(styles.settingLabel, styles.destructive)}>Remove Card</span>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <div style={{ textAlign: 'center', padding: '4rem 1rem', color: 'var(--text-secondary)' }}>
                    <p>No cards available.</p>
                    <button
                        onClick={() => {
                            setCards(INITIAL_CARDS);
                            toast.success('Reset cards successfully');
                        }}
                        style={{ marginTop: '1rem', color: 'var(--primary-blue)', fontWeight: 600 }}
                    >
                        Reset Demo
                    </button>
                </div>
            )}
        </div>
    );
}
