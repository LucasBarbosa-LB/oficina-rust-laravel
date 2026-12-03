import { Link, router } from '@inertiajs/react';

import AppLayout from '../../layouts/AppLayout';
import { formatCurrency, STATUS_COLORS, STATUS_LABELS, type ServiceOrder, type User } from '../../types';

interface ServiceOrdersIndexProps {
    orders: ServiceOrder[];
    mechanics: User[];
    filters: {
        status?: string | null;
        mechanicId?: number | null;
    };
}

export default function ServiceOrdersIndex({ orders, mechanics, filters }: ServiceOrdersIndexProps) {
    function applyFilter(nextStatus: string, nextMechanic: string) {
        router.get(
            '/service-orders',
            {
                ...(nextStatus ? { status: nextStatus } : {}),
                ...(nextMechanic ? { mechanic_id: nextMechanic } : {}),
            },
            { preserveState: true },
        );
    }

    return (
        <AppLayout
            title="Ordens de Serviço"
            actions={
                <Link
                    href="/service-orders/create"
                    className="rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700"
                >
                    + Nova OS
                </Link>
            }
        >
            <div className="mb-4 flex flex-wrap gap-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-xs">
                <select
                    value={filters.status ?? ''}
                    onChange={(e) => applyFilter(e.target.value, String(filters.mechanicId ?? ''))}
                    className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm focus:border-orange-500 focus:outline-none"
                >
                    <option value="">Todos os status</option>
                    {Object.entries(STATUS_LABELS).map(([key, label]) => (
                        <option key={key} value={key}>
                            {label}
                        </option>
                    ))}
                </select>

                <select
                    value={filters.mechanicId ? String(filters.mechanicId) : ''}
                    onChange={(e) => applyFilter(filters.status ?? '', e.target.value)}
                    className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm focus:border-orange-500 focus:outline-none"
                >
                    <option value="">Todos os mecânicos</option>
                    {mechanics.map((m) => (
                        <option key={m.id} value={m.id}>
                            {m.name}
                        </option>
                    ))}
                </select>
            </div>

            <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white shadow-xs">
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
                        {orders.length === 0 ? (
                            <tr>
                                <td colSpan={6} className="px-5 py-8 text-center text-zinc-500">
                                    Nenhuma ordem de serviço encontrada.
                                </td>
                            </tr>
                        ) : (
                            orders.map((order) => (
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
                                    <td className="px-5 py-3 text-right font-semibold">
                                        {formatCurrency(order.total_amount)}
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </AppLayout>
    );
}
