'use client';

import Header from '@/shared/widgets/header';


export default function ClientLayout({
    children,
} : {
    children: React.ReactNode;
}) {
    return (
        <>
        <Header />
        {children}
        </>
    );
}