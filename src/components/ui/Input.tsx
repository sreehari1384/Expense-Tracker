import clsx from 'clsx';
import { InputHTMLAttributes, ReactNode } from 'react';
import styles from './Input.module.css';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    icon?: ReactNode;
    onIconClick?: () => void;
}

export default function Input({
    label,
    className,
    icon,
    onIconClick,
    id,
    ...props
}: InputProps) {
    return (
        <div className={clsx(styles.container, className)}>
            {label && (
                <label htmlFor={id} className={styles.label}>
                    {label}
                </label>
            )}
            <div className={styles.inputWrapper}>
                <input id={id} className={styles.input} {...props} />
                {icon && (
                    <div className={styles.icon} onClick={onIconClick}>
                        {icon}
                    </div>
                )}
            </div>
        </div>
    );
}
