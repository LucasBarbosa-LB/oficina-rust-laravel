import { Link, router, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';

import type { SharedProps } from '../types';

interface AppLayoutProps {
    title: string;
    children: ReactNode;
    actions?: ReactNode;
}

const navItems = [
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/service-orders', label: 'Ordens de Serviço' },
    { href: '/customers', label: 'Clientes' },
    { href: '/vehicles', label: 'Veículos' },
    { href: '/mechanics', label: 'Mecânicos' },
];

export default function AppLayout({ title, children, actions }: AppLayoutProps) {
    const { props, url } = usePage<SharedProps>();
    const user = props.auth?.user;
    const status = typeof props.status === 'string' ? props.status : null;

    return (
        <div className="min-h-screen bg-zinc-50 text-zinc-900">
            <header className="border-b border-zinc-200 bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
                    <div className="flex items-center gap-6">
                        <Link href="/dashboard" className="flex items-center gap-2 font-bold tracking-tight text-zinc-900">
                            <span className="inline-flex size-8 items-center justify-center rounded-lg bg-orange-600 text-sm font-black text-white">
                                OS
                            </span>
                            <span>OficinaOS</span>
                        </Link>
                        <nav className="hidden items-center gap-1 md:flex">
                            {navItems.map((item) => {
                                const active = url.startsWith(item.href);
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
                                            active
                                                ? 'bg-orange-50 text-orange-700'
                                                : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
                                        }`}
                                    >
                                        {item.label}
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    {user && (
                        <div className="flex items-center gap-3">
                            <div className="hidden text-right sm:block">
                                <div className="text-sm font-medium text-zinc-900">{user.name}</div>
                                <div className="text-xs text-zinc-500">
                                    {user.role === 'admin' ? 'Administrador' : 'Mecânico'}
                                </div>
                            </div>
                            <button
                                type="button"
                                onClick={() => router.post('/logout')}
                                className="rounded-md border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
                            >
                                Sair
                            </button>
                        </div>
                    )}
                </div>
            </header>

            <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                    <h1 className="text-2xl font-bold tracking-tight text-zinc-900">{title}</h1>
                    {actions && <div className="flex items-center gap-2">{actions}</div>}
                </div>

                {status && (
                    <div className="mb-5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                        {status}
                    </div>
                )}

                {children}
            </main>
        </div>
    );
}
