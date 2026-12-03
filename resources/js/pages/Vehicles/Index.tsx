import { router, useForm } from '@inertiajs/react';
import { type FormEvent, useState } from 'react';

import AppLayout from '../../layouts/AppLayout';
import type { Customer, Vehicle } from '../../types';

interface VehiclesIndexProps {
    vehicles: Vehicle[];
    customers: Customer[];
}

export default function VehiclesIndex({ vehicles, customers }: VehiclesIndexProps) {
    const [editing, setEditing] = useState<Vehicle | null>(null);

    const { data, setData, post, put, processing, errors, reset } = useForm({
        customer_id: customers[0]?.id ? String(customers[0].id) : '',
        plate: '',
        brand: '',
        model: '',
        year: String(new Date().getFullYear()),
        color: '',
    });

    function startEdit(vehicle: Vehicle) {
        setEditing(vehicle);
        setData({
            customer_id: String(vehicle.customer_id),
            plate: vehicle.plate,
            brand: vehicle.brand,
            model: vehicle.model,
            year: String(vehicle.year),
            color: vehicle.color ?? '',
        });
    }

    function cancelEdit() {
        setEditing(null);
        reset();
    }

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (editing) {
            put(`/vehicles/${editing.id}`, { onSuccess: () => cancelEdit() });
        } else {
            post('/vehicles', { onSuccess: () => reset() });
        }
    }

    return (
        <AppLayout title="Veículos">
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs lg:col-span-1">
                    <h2 className="mb-4 text-base font-semibold text-zinc-900">
                        {editing ? 'Editar Veículo' : 'Novo Veículo'}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-3">
                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-700">Cliente *</label>
                            <select
                                value={data.customer_id}
                                onChange={(e) => setData('customer_id', e.target.value)}
                                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                                required
                            >
                                <option value="">Selecione...</option>
                                {customers.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {c.name}
                                    </option>
                                ))}
                            </select>
                            {errors.customer_id && <p className="mt-1 text-xs text-red-600">{errors.customer_id}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-700">Placa *</label>
                            <input
                                type="text"
                                placeholder="ABC-1D23"
                                value={data.plate}
                                onChange={(e) => setData('plate', e.target.value.toUpperCase())}
                                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                                required
                            />
                            {errors.plate && <p className="mt-1 text-xs text-red-600">{errors.plate}</p>}
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="mb-1 block text-xs font-medium text-zinc-700">Marca *</label>
                                <input
                                    type="text"
                                    value={data.brand}
                                    onChange={(e) => setData('brand', e.target.value)}
                                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                                    required
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-zinc-700">Modelo *</label>
                                <input
                                    type="text"
                                    value={data.model}
                                    onChange={(e) => setData('model', e.target.value)}
                                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <div>
                                <label className="mb-1 block text-xs font-medium text-zinc-700">Ano *</label>
                                <input
                                    type="number"
                                    value={data.year}
                                    onChange={(e) => setData('year', e.target.value)}
                                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                                    required
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-medium text-zinc-700">Cor</label>
                                <input
                                    type="text"
                                    value={data.color}
                                    onChange={(e) => setData('color', e.target.value)}
                                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                                />
                            </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                            <button
                                type="submit"
                                disabled={processing}
                                className="flex-1 rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60"
                            >
                                {editing ? 'Salvar' : 'Cadastrar'}
                            </button>
                            {editing && (
                                <button
                                    type="button"
                                    onClick={cancelEdit}
                                    className="rounded-lg border border-zinc-300 px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50"
                                >
                                    Cancelar
                                </button>
                            )}
                        </div>
                    </form>
                </div>

                <div className="rounded-xl border border-zinc-200 bg-white shadow-xs lg:col-span-2">
                    <div className="border-b border-zinc-200 px-5 py-4">
                        <h2 className="text-base font-semibold text-zinc-900">Frota Cadastrada</h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500">
                                <tr>
                                    <th className="px-5 py-3">Placa</th>
                                    <th className="px-5 py-3">Veículo</th>
                                    <th className="px-5 py-3">Ano / Cor</th>
                                    <th className="px-5 py-3">Proprietário</th>
                                    <th className="px-5 py-3 text-right">Ações</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100">
                                {vehicles.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-5 py-8 text-center text-zinc-500">
                                            Nenhum veículo cadastrado.
                                        </td>
                                    </tr>
                                ) : (
                                    vehicles.map((vehicle) => (
                                        <tr key={vehicle.id} className="hover:bg-zinc-50">
                                            <td className="px-5 py-3 font-mono font-semibold">{vehicle.plate}</td>
                                            <td className="px-5 py-3">
                                                {vehicle.brand} {vehicle.model}
                                            </td>
                                            <td className="px-5 py-3">
                                                {vehicle.year} {vehicle.color ? `• ${vehicle.color}` : ''}
                                            </td>
                                            <td className="px-5 py-3">{vehicle.customer?.name ?? '—'}</td>
                                            <td className="px-5 py-3 text-right">
                                                <div className="inline-flex gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => startEdit(vehicle)}
                                                        className="text-xs font-medium text-orange-600 hover:underline"
                                                    >
                                                        Editar
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => router.delete(`/vehicles/${vehicle.id}`)}
                                                        className="text-xs font-medium text-red-600 hover:underline"
                                                    >
                                                        Excluir
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
