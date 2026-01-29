'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { toast } from 'sonner';
import { auth } from '@/lib/firebase';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import styles from './page.module.css';

export default function SignupPage() {
    const router = useRouter();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault();

        if (password !== confirmPassword) {
            toast.error("Passwords don't match");
            return;
        }

        setLoading(true);

        try {
            await createUserWithEmailAndPassword(auth, email, password);
            // Ideally we'd also update the user profile with 'name' here using updateProfile
            toast.success('Account created successfully');
            router.push('/dashboard');
        } catch (error: any) {
            console.error(error);
            let message = 'Failed to create account';
            if (error.code === 'auth/email-already-in-use') {
                message = 'Email is already in use';
            } else if (error.code === 'auth/weak-password') {
                message = 'Password should be at least 6 characters';
            }
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className={styles.header}>
                <h1 className={styles.title}>Create Account</h1>
                <p className={styles.subtitle}>Start managing your expenses today.</p>
            </div>

            <form className={styles.form} onSubmit={handleSignup}>
                <div className={styles.inputs}>
                    <Input
                        type="text"
                        placeholder="Full Name"
                        label="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    <Input
                        type="email"
                        placeholder="Enter your email"
                        label="Email Address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Create password"
                        label="Password"
                        icon={showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        onIconClick={() => setShowPassword(!showPassword)}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Confirm password"
                        label="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                    />
                </div>

                <div className={styles.actions}>
                    <label className={styles.remember}>
                        <input type="checkbox" className={styles.checkbox} required />
                        I agree to the Terms & Privacy
                    </label>
                </div>

                <Button type="submit" fullWidth disabled={loading}>
                    {loading ? 'Creating Account...' : 'Sign Up'}
                </Button>
            </form>

            <div className={styles.divider}>
                <span>OR SIGN UP WITH</span>
            </div>

            <div className={styles.social}>
                <Button variant="outline">
                    Google
                </Button>
                <Button variant="outline">
                    Apple
                </Button>
            </div>

            <p className={styles.footer}>
                Already have an account?
                <Link href="/login" className={styles.signup}>
                    Log in
                </Link>
            </p>
        </>
    );
}
