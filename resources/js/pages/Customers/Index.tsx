import { router, useForm } from '@inertiajs/react';
import { type FormEvent, useState } from 'react';

import AppLayout from '../../layouts/AppLayout';
import type { Customer } from '../../types';

interface CustomersIndexProps {
    customers: Customer[];
    filters: {
        search?: string | null;
    };
}

export default function CustomersIndex({ customers, filters }: CustomersIndexProps) {
    const [editing, setEditing] = useState<Customer | null>(null);
    const [search, setSearch] = useState(filters.search ?? '');

    const { data, setData, post, put, processing, errors, reset } = useForm({
        name: '',
        phone: '',
        email: '',
        document: '',
    });

    function startEdit(customer: Customer) {
        setEditing(customer);
        setData({
            name: customer.name,
            phone: customer.phone,
            email: customer.email ?? '',
            document: customer.document ?? '',
        });
    }

    function cancelEdit() {
        setEditing(null);
        reset();
    }

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        if (editing) {
            put(`/customers/${editing.id}`, {
                onSuccess: () => cancelEdit(),
            });
        } else {
            post('/customers', {
                onSuccess: () => reset(),
            });
        }
    }

    function handleSearch(e: FormEvent) {
        e.preventDefault();
        router.get('/customers', { search }, { preserveState: true });
    }

    return (
        <AppLayout title="Clientes">
            <div className="grid gap-6 lg:grid-cols-3">
                <div className="rounded-xl border border-zinc-200 bg-white p-5 shadow-xs lg:col-span-1">
                    <h2 className="mb-4 text-base font-semibold text-zinc-900">
                        {editing ? 'Editar Cliente' : 'Novo Cliente'}
                    </h2>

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
                            <label className="mb-1 block text-xs font-medium text-zinc-700">Telefone *</label>
                            <input
                                type="text"
                                value={data.phone}
                                onChange={(e) => setData('phone', e.target.value)}
                                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                                required
                            />
                            {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-700">E-mail</label>
                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                            />
                            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                        </div>

                        <div>
                            <label className="mb-1 block text-xs font-medium text-zinc-700">CPF / CNPJ</label>
                            <input
                                type="text"
                                value={data.document}
                                onChange={(e) => setData('document', e.target.value)}
                                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                            />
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
                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 px-5 py-4">
                        <h2 className="text-base font-semibold text-zinc-900">Lista de Clientes</h2>
                        <form onSubmit={handleSearch} className="flex gap-2">
                            <input
                                type="text"
                                placeholder="Buscar por nome..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm focus:border-orange-500 focus:outline-none"
                            />
                            <button
                                type="submit"
                                className="rounded-lg border border-zinc-300 px-3 py-1.5 text-sm font-medium hover:bg-zinc-50"
                            >
                                Buscar
                            </button>
                        </form>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-zinc-200 bg-zinc-50 text-xs uppercase text-zinc-500">
                                <tr>
                                    <th className="px-5 py-3">Nome</th>
                                    <th className="px-5 py-3">Telefone</th>
                                    <th className="px-5 py-3">Veículos</th>
                                    <th className="px-5 py-3">OS</th>
                                    <th className="px-5 py-3 text-right">Ações</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-zinc-100">
                                {customers.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="px-5 py-8 text-center text-zinc-500">
                                            Nenhum cliente encontrado.
                                        </td>
                                    </tr>
                                ) : (
                                    customers.map((customer) => (
                                        <tr key={customer.id} className="hover:bg-zinc-50">
                                            <td className="px-5 py-3">
                                                <div className="font-medium text-zinc-900">{customer.name}</div>
                                                {customer.email && (
                                                    <div className="text-xs text-zinc-500">{customer.email}</div>
                                                )}
                                            </td>
                                            <td className="px-5 py-3">{customer.phone}</td>
                                            <td className="px-5 py-3">{customer.vehicles_count ?? 0}</td>
                                            <td className="px-5 py-3">{customer.service_orders_count ?? 0}</td>
                                            <td className="px-5 py-3 text-right">
                                                <div className="inline-flex gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => startEdit(customer)}
                                                        className="text-xs font-medium text-orange-600 hover:underline"
                                                    >
                                                        Editar
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => router.delete(`/customers/${customer.id}`)}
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
