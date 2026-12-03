import { useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import AppLayout from '../../layouts/AppLayout';
import type { User } from '../../types';

interface MechanicsIndexProps {
    mechanics: User[];
}

export default function MechanicsIndex({ mechanics }: MechanicsIndexProps) {
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        password: '',
        specialty: '',
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post('/mechanics', { onSuccess: () => reset() });
    }

    return (
        <AppLayout title="Mecânicos">
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs lg:col-span-1">
                    <h2 className="mb-4 text-base font-semibold text-zinc-900">Cadastrar Mecânico</h2>

                    <form onSubmit={handleSubmit} className="space-y-3">
                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-700">Nome *</label>
                            <input
                                type="text"
                                value={data.name}
                                onChange={(e) => setData('name', e.target.value)}
                                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                                required
                            />
                            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-700">E-mail *</label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                                required
                            />
                            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-700">Especialidade</label>
                            <input
                                type="text"
                                placeholder="Ex: Motor, Elétrica, Freios"
                                value={data.specialty}
                                onChange={(e) => setData('specialty', e.target.value)}
                                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                            />
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-700">Senha inicial *</label>
                            <input
                                type="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                                required
                            />
                            {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password}</p>}
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full rounded-lg bg-orange-600 px-4 py-2 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60"
                        >
                            Cadastrar Mecânico
                        </button>
                    </form>
                </div>

                <div className="rounded-xl border border-zinc-200 bg-white shadow-xs lg:col-span-2">
                    <div className="border-b border-zinc-200 px-5 py-4">
                        <h2 className="text-base font-semibold text-zinc-900">Equipe Técnica</h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500">
                                <tr>
                                    <th className="px-5 py-3">Nome</th>
                                    <th className="px-5 py-3">E-mail</th>
                                    <th className="px-5 py-3">Especialidade</th>
                                    <th className="px-5 py-3 text-right">OS Atribuídas</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100">
                                {mechanics.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="px-5 py-8 text-center text-zinc-500">
                                            Nenhum mecânico cadastrado.
                                        </td>
                                    </tr>
                                ) : (
                                    mechanics.map((m) => (
                                        <tr key={m.id} className="hover:bg-zinc-50">
                                            <td className="px-5 py-3 font-medium text-zinc-900">{m.name}</td>
                                            <td className="px-5 py-3 text-zinc-600">{m.email}</td>
                                            <td className="px-5 py-3">{m.specialty ?? 'Geral'}</td>
                                            <td className="px-5 py-3 text-right font-semibold">
                                                {m.assigned_orders_count ?? 0}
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
