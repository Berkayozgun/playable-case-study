'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '../store/authStore';

interface AuthGuardProps {
    children: React.ReactNode;
    requiredRole?: 'admin' | 'customer';
}

const AuthGuard = ({ children, requiredRole }: AuthGuardProps) => {
    const { isAuthenticated, user, checkAuth, isLoading } = useAuthStore();
    const router = useRouter();

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    useEffect(() => {
        if (!isLoading) {
            if (!isAuthenticated) {
                router.push('/login');
            } else if (requiredRole && user?.role !== requiredRole) {
                router.push('/');
            }
        }
    }, [isAuthenticated, user, requiredRole, router, isLoading]);

    if (isLoading) {
        return <div className="flex justify-center items-center h-screen">Loading...</div>;
    }

    if (!isAuthenticated || (requiredRole && user?.role !== requiredRole)) {
        return null;
    }

    return <>{children}</>;
};

export default AuthGuard;
