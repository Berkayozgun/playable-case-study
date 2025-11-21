'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../store/authStore';

interface AuthGuardProps {
    children: React.ReactNode;
    role?: 'admin' | 'customer';
}

const AuthGuard = ({ children, role }: AuthGuardProps) => {
    const { isAuthenticated, user, checkAuth, isLoading } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    useEffect(() => {
        if (!isLoading) {
            if (!isAuthenticated) {
                router.push('/login');
            } else if (role && user?.role !== role) {
                router.push('/');
            }
        }
    }, [isAuthenticated, user, role, router, isLoading]);

    if (isLoading) {
        return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }

    if (!isAuthenticated || (role && user?.role !== role)) {
        return null;
    }

    return <>{children}</>;
};

export default AuthGuard;
