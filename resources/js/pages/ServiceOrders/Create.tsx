import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import AppLayout from '../../layouts/AppLayout';
import type { Customer, User, Vehicle } from '../../types';

interface CreateServiceOrderProps {
    customers: Customer[];
    vehicles: Vehicle[];
    mechanics: User[];
}

export default function CreateServiceOrder({ customers, vehicles, mechanics }: CreateServiceOrderProps) {
    const { data, setData, post, processing, errors } = useForm({
        customer_id: customers[0]?.id ? String(customers[0].id) : '',
        vehicle_id: '',
        mechanic_id: '',
        complaint: '',
    });

    const filteredVehicles = vehicles.filter((v) => String(v.customer_id) === String(data.customer_id));

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post('/service-orders');
    }

    return (
        <AppLayout
            title="Nova Ordem de Serviço"
            actions={
                <Link
                    href="/service-orders"
                    className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50"
                >
                    Voltar
                </Link>
            }
        >
            <div className="max-w-2xl rounded-xl border border-zinc-200 bg-white p-6 shadow-xs">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-zinc-700">Cliente *</label>
                        <select
                            value={data.customer_id}
                            onChange={(e) => {
                                setData('customer_id', e.target.value);
                                setData('vehicle_id', '');
                            }}
                            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                            required
                        >
                            <option value="">Selecione um cliente...</option>
                            {customers.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.name} ({c.phone})
                                </option>
                            ))}
                        </select>
                        {errors.customer_id && <p className="mt-1 text-xs text-red-600">{errors.customer_id}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-zinc-700">Veículo *</label>
                        <select
                            value={data.vehicle_id}
                            onChange={(e) => setData('vehicle_id', e.target.value)}
                            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                            required
                        >
                            <option value="">Selecione o veículo...</option>
                            {filteredVehicles.map((v) => (
                                <option key={v.id} value={v.id}>
                                    {v.plate} — {v.brand} {v.model} ({v.year})
                                </option>
                            ))}
                        </select>
                        {errors.vehicle_id && <p className="mt-1 text-xs text-red-600">{errors.vehicle_id}</p>}
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-zinc-700">Mecânico Responsável</label>
                        <select
                            value={data.mechanic_id}
                            onChange={(e) => setData('mechanic_id', e.target.value)}
                            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                        >
                            <option value="">Atribuir depois</option>
                            {mechanics.map((m) => (
                                <option key={m.id} value={m.id}>
                                    {m.name} {m.specialty ? `(${m.specialty})` : ''}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-1 block text-sm font-medium text-zinc-700">
                            Relato do Problema / Solicitação *
                        </label>
                        <textarea
                            rows={4}
                            value={data.complaint}
                            onChange={(e) => setData('complaint', e.target.value)}
                            placeholder="Descreva os sintomas relatados pelo cliente..."
                            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                            required
                        />
                        {errors.complaint && <p className="mt-1 text-xs text-red-600">{errors.complaint}</p>}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="rounded-lg bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60"
                    >
                        {processing ? 'Abrindo OS...' : 'Abrir Ordem de Serviço'}
                    </button>
                </form>
            </div>
        </AppLayout>
    );
}
