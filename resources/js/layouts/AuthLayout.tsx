import type { ReactNode } from 'react';
import AuthCardLayout from '@/layouts/auth/AuthCardLayout';

export default function AuthLayout({
    title = '',
    description = '',
    children,
}: {
    title?: string;
    description?: string;
    children?: ReactNode;
}) {
    return (
        <AuthCardLayout title={title} description={description}>
            {children}
        </AuthCardLayout>
    );
}
