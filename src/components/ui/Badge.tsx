import clsx from 'clsx';
import { HTMLAttributes } from 'react';
import styles from './Badge.module.css';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
    variant?: 'success' | 'warning' | 'danger' | 'info';
}

export default function Badge({
    children,
    className,
    variant = 'info',
    ...props
}: BadgeProps) {
    return (
        <span className={clsx(styles.badge, styles[variant], className)} {...props}>
            {children}
        </span>
    );
}
