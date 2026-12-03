import { Link } from '@inertiajs/react';

import AppLayout from '../layouts/AppLayout';
import { formatCurrency, STATUS_COLORS, STATUS_LABELS, type ServiceOrder } from '../types';

interface DashboardProps {
    userName: string;
    metrics: {
        openCount: number;
        inProgressCount: number;
        completedCount: number;
        totalRevenue: string | number;
        customersCount: number;
        vehiclesCount: number;
    };
    recentOrders: ServiceOrder[];
}

export default function Dashboard({ metrics, recentOrders }: DashboardProps) {
    const cards = [
        { label: 'OS Abertas', value: String(metrics.openCount), accent: 'text-sky-700' },
        { label: 'Em Andamento', value: String(metrics.inProgressCount), accent: 'text-indigo-700' },
        { label: 'OS Concluídas', value: String(metrics.completedCount), accent: 'text-emerald-700' },
        { label: 'Faturamento Concluído', value: formatCurrency(metrics.totalRevenue), accent: 'text-orange-700' },
    ];

    return (
        <AppLayout
            title="Dashboard"
            actions={
                <Link
                    href="/service-orders/create"
                    className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
                >
                    + Nova OS
                </Link>
            }
        >
            <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {cards.map((card) => (
                    <div key={card.label} className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs">
                        <div className="text-xs font-medium uppercase tracking-wider text-zinc-500">{card.label}</div>
                        <div className={`mt-2 text-2xl font-bold ${card.accent}`}>{card.value}</div>
                    </div>
                ))}
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white shadow-xs">
                <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
                    <div>
                        <h2 className="text-base font-semibold text-zinc-900">Ordens de Serviço Recentes</h2>
                        <p className="text-xs text-zinc-500">
                            {metrics.customersCount} clientes e {metrics.vehiclesCount} veículos cadastrados
                        </p>
                    </div>
                    <Link href="/service-orders" className="text-sm font-medium text-orange-600 hover:underline">
                        Ver todas
                    </Link>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500">
                            <tr>
                                <th className="px-5 py-3">OS</th>
                                <th className="px-5 py-3">Cliente</th>
                                <th className="px-5 py-3">Veículo</th>
                                <th className="px-5 py-3">Mecânico</th>
                                <th className="px-5 py-3">Status</th>
                                <th className="px-5 py-3 text-right">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-100">
                            {recentOrders.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-5 py-8 text-center text-zinc-500">
                                        Nenhuma ordem de serviço registrada ainda.
                                    </td>
                                </tr>
                            ) : (
                                recentOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-zinc-50">
                                        <td className="px-5 py-3 font-medium">
                                            <Link
                                                href={`/service-orders/${order.id}`}
                                                className="text-orange-600 hover:underline"
                                            >
                                                {order.order_number}
                                            </Link>
                                        </td>
                                        <td className="px-5 py-3">{order.customer?.name ?? '—'}</td>
                                        <td className="px-5 py-3">
                                            {order.vehicle
                                                ? `${order.vehicle.brand} ${order.vehicle.model} (${order.vehicle.plate})`
                                                : '—'}
                                        </td>
                                        <td className="px-5 py-3">{order.mechanic?.name ?? 'Não atribuído'}</td>
                                        <td className="px-5 py-3">
                                            <span
                                                className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                                    STATUS_COLORS[order.status] ?? 'bg-zinc-100 text-zinc-700'
                                                }`}
                                            >
                                                {STATUS_LABELS[order.status] ?? order.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-3 text-right font-medium">
                                            {formatCurrency(order.total_amount)}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </AppLayout>
    );
}
