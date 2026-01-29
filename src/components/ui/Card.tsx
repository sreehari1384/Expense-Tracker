import clsx from 'clsx';
import { HTMLAttributes } from 'react';
import styles from './Card.module.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'gradient';
    hoverable?: boolean;
}

export default function Card({
    children,
    className,
    variant = 'default',
    hoverable = false,
    ...props
}: CardProps) {
    return (
        <div
            className={clsx(
                styles.card,
                variant === 'gradient' && styles.gradient,
                hoverable && styles.hoverable,
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
}
