import { Link, router, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import AppLayout from '../../layouts/AppLayout';
import { formatCurrency, STATUS_COLORS, STATUS_LABELS, type ServiceOrder, type User } from '../../types';

interface ShowServiceOrderProps {
    order: ServiceOrder;
    mechanics: User[];
}

export default function ShowServiceOrder({ order, mechanics }: ShowServiceOrderProps) {
    const orderForm = useForm({
        mechanic_id: order.mechanic_id ? String(order.mechanic_id) : '',
        status: order.status,
        complaint: order.complaint,
        diagnosis: order.diagnosis ?? '',
    });

    const itemForm = useForm({
        item_type: 'service',
        description: '',
        quantity: '1',
        unit_price: '',
    });

    function handleOrderUpdate(e: FormEvent) {
        e.preventDefault();
        orderForm.put(`/service-orders/${order.id}`);
    }

    function handleAddItem(e: FormEvent) {
        e.preventDefault();
        itemForm.post(`/service-orders/${order.id}/items`, {
            onSuccess: () => itemForm.reset('description', 'unit_price'),
        });
    }

    return (
        <AppLayout
            title={`Ordem de Serviço ${order.order_number}`}
            actions={
                <div className="flex items-center gap-2">
                    <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                            STATUS_COLORS[order.status] ?? 'bg-zinc-100 text-zinc-700'
                        }`}
                    >
                        {STATUS_LABELS[order.status] ?? order.status}
                    </span>
                    <Link
                        href="/service-orders"
                        className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                    >
                        Voltar
                    </Link>
                </div>
            }
        >
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs">
                        <h2 className="mb-3 text-base font-semibold text-zinc-900">Dados do Atendimento</h2>
                        <div className="grid gap-4 text-sm sm:grid-cols-2">
                            <div>
                                <div className="text-xs text-zinc-500">Cliente</div>
                                <div className="font-medium text-zinc-900">{order.customer?.name ?? '—'}</div>
                                <div className="text-xs text-zinc-500">{order.customer?.phone}</div>
                            </div>
                            <div>
                                <div className="text-xs text-zinc-500">Veículo</div>
                                <div className="font-medium text-zinc-900">
                                    {order.vehicle
                                        ? `${order.vehicle.brand} ${order.vehicle.model} (${order.vehicle.year})`
                                        : '—'}
                                </div>
                                <div className="font-mono text-xs text-zinc-500">{order.vehicle?.plate}</div>
                            </div>
                        </div>
                    </div>

                    <div className="rounded-xl border border-zinc-200 bg-white shadow-xs">
                        <div className="flex items-center justify-between border-b border-zinc-200 px-5 py-4">
                            <h2 className="text-base font-semibold text-zinc-900">Peças e Serviços</h2>
                            <div className="text-lg font-bold text-orange-700">
                                Total: {formatCurrency(order.total_amount)}
                            </div>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500">
                                    <tr>
                                        <th className="px-5 py-3">Tipo</th>
                                        <th className="px-5 py-3">Descrição</th>
                                        <th className="px-5 py-3 text-right">Qtd</th>
                                        <th className="px-5 py-3 text-right">Valor Unit.</th>
                                        <th className="px-5 py-3 text-right">Subtotal</th>
                                        <th className="px-5 py-3"></th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-zinc-100">
                                    {(order.items ?? []).length === 0 ? (
                                        <tr>
                                            <td colSpan={6} className="px-5 py-6 text-center text-zinc-500">
                                                Nenhuma peça ou serviço lançado ainda.
                                            </td>
                                        </tr>
                                    ) : (
                                        (order.items ?? []).map((item) => (
                                            <tr key={item.id}>
                                                <td className="px-5 py-3">
                                                    <span className="rounded bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700">
                                                        {item.item_type === 'part' ? 'Peça' : 'Serviço'}
                                                    </span>
                                                </td>
                                                <td className="px-5 py-3 font-medium">{item.description}</td>
                                                <td className="px-5 py-3 text-right">{item.quantity}</td>
                                                <td className="px-5 py-3 text-right">
                                                    {formatCurrency(item.unit_price)}
                                                </td>
                                                <td className="px-5 py-3 text-right font-semibold">
                                                    {formatCurrency(item.subtotal)}
                                                </td>
                                                <td className="px-5 py-3 text-right">
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            router.delete(
                                                                `/service-orders/${order.id}/items/${item.id}`,
                                                            )
                                                        }
                                                        className="text-xs font-medium text-red-600 hover:underline"
                                                    >
                                                        Remover
                                                    </button>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        <form
                            onSubmit={handleAddItem}
                            className="grid gap-3 border-t border-zinc-200 bg-zinc-50 p-4 sm:grid-cols-12"
                        >
                            <select
                                value={itemForm.data.item_type}
                                onChange={(e) => itemForm.setData('item_type', e.target.value)}
                                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm sm:col-span-2"
                            >
                                <option value="service">Serviço</option>
                                <option value="part">Peça</option>
                            </select>

                            <input
                                type="text"
                                placeholder="Descrição da peça ou serviço"
                                value={itemForm.data.description}
                                onChange={(e) => itemForm.setData('description', e.target.value)}
                                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm sm:col-span-5"
                                required
                            />

                            <input
                                type="number"
                                step="0.01"
                                min="0.01"
                                placeholder="Qtd"
                                value={itemForm.data.quantity}
                                onChange={(e) => itemForm.setData('quantity', e.target.value)}
                                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm sm:col-span-2"
                                required
                            />

                            <input
                                type="number"
                                step="0.01"
                                min="0"
                                placeholder="Preço"
                                value={itemForm.data.unit_price}
                                onChange={(e) => itemForm.setData('unit_price', e.target.value)}
                                className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm sm:col-span-2"
                                required
                            />

                            <button
                                type="submit"
                                disabled={itemForm.processing}
                                className="rounded-lg bg-zinc-900 px-3 py-2 text-sm font-semibold text-white hover:bg-zinc-800 sm:col-span-1"
                            >
                                +
                            </button>
                        </form>
                    </div>
                </div>

                <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs">
                    <h2 className="mb-4 text-base font-semibold text-zinc-900">Execução & Diagnóstico</h2>

                    <form onSubmit={handleOrderUpdate} className="space-y-4">
                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-700">Status</label>
                            <select
                                value={orderForm.data.status}
                                onChange={(e) => orderForm.setData('status', e.target.value)}
                                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                            >
                                {Object.entries(STATUS_LABELS).map(([key, label]) => (
                                    <option key={key} value={key}>
                                        {label}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-700">Mecânico Atribuído</label>
                            <select
                                value={orderForm.data.mechanic_id}
                                onChange={(e) => orderForm.setData('mechanic_id', e.target.value)}
                                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                            >
                                <option value="">Não atribuído</option>
                                {mechanics.map((m) => (
                                    <option key={m.id} value={m.id}>
                                        {m.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-700">Relato do Problema</label>
                            <textarea
                                rows={3}
                                value={orderForm.data.complaint}
                                onChange={(e) => orderForm.setData('complaint', e.target.value)}
                                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                                required
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-700">Diagnóstico Técnico</label>
                            <textarea
                                rows={4}
                                value={orderForm.data.diagnosis}
                                onChange={(e) => orderForm.setData('diagnosis', e.target.value)}
                                placeholder="Anote o diagnóstico encontrado pelo mecânico..."
                                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={orderForm.processing}
                            className="w-full rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60"
                        >
                            {orderForm.processing ? 'Salvando...' : 'Atualizar OS'}
                        </button>
                    </form>
                </div>
            </div>
        </AppLayout>
    );
}
