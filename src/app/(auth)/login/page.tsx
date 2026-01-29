'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { signInWithEmailAndPassword, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { toast } from 'sonner';
import { auth } from '@/lib/firebase';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import styles from './page.module.css';

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            await signInWithEmailAndPassword(auth, email, password);
            toast.success('Logged in successfully');
            router.push('/dashboard');
        } catch (error: any) {
            console.error(error);
            let message = 'Failed to login';
            if (error.code === 'auth/invalid-credential') {
                message = 'Invalid email or password';
            } else if (error.code === 'auth/user-not-found') {
                message = 'User not found';
            } else if (error.code === 'auth/wrong-password') {
                message = 'Incorrect password';
            }
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    const handleGoogleLogin = async () => {
        try {
            const provider = new GoogleAuthProvider();
            await signInWithPopup(auth, provider);
            toast.success('Logged in with Google');
            router.push('/dashboard');
        } catch (error: any) {
            console.error(error);
            toast.error('Failed to login with Google');
        }
    };

    return (
        <>
            <div className={styles.header}>
                <h1 className={styles.title}>Welcome Back</h1>
                <p className={styles.subtitle}>Please enter your details to sign in.</p>
            </div>

            <form className={styles.form} onSubmit={handleLogin}>
                <div className={styles.inputs}>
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
                        placeholder="Enter your password"
                        label="Password"
                        icon={showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        onIconClick={() => setShowPassword(!showPassword)}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div className={styles.actions}>
                    <label className={styles.remember}>
                        <input type="checkbox" className={styles.checkbox} />
                        Remember me
                    </label>
                    <Link href="/forgot-password" className={styles.forgot}>
                        Forgot Password?
                    </Link>
                </div>

                <Button type="submit" fullWidth disabled={loading}>
                    {loading ? 'Logging in...' : 'Log In'}
                </Button>
            </form>

            <div className={styles.divider}>
                <span>OR CONTINUE WITH</span>
            </div>

            <div className={styles.social}>
                <Button variant="outline" onClick={handleGoogleLogin} type="button">
                    Google
                </Button>
                <Button variant="outline">
                    Apple
                </Button>
            </div>

            <p className={styles.footer}>
                Don't have an account?
                <Link href="/signup" className={styles.signup}>
                    Sign up
                </Link>
            </p>
        </>
    );
}
