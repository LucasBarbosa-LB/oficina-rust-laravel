import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        role: 'admin',
        specialty: '',
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post('/register');
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
            <div className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">
                <h1 className="mb-1 text-xl font-bold text-zinc-900">Criar Conta</h1>
                <p className="mb-6 text-sm text-zinc-500">Cadastre um administrador ou mecânico da oficina</p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-sm font-medium text-zinc-700">Nome</label>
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
                        <label className="mb-1 block text-sm font-medium text-zinc-700">E-mail</label>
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
                        <label className="mb-1 block text-sm font-medium text-zinc-700">Perfil</label>
                        <select
                            value={data.role}
                            onChange={(e) => setData('role', e.target.value)}
                            className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                        >
                            <option value="admin">Administrador / Atendente</option>
                            <option value="mechanic">Mecânico</option>
                        </select>
                    </div>

                    {data.role === 'mechanic' && (
                        <div>
                            <label className="mb-1 block text-sm font-medium text-zinc-700">Especialidade</label>
                            <input
                                type="text"
                                placeholder="Ex: Suspensão, Motor, Elétrica"
                                value={data.specialty}
                                onChange={(e) => setData('specialty', e.target.value)}
                                className="w-full rounded-lg border border-zinc-300 px-3 py-2 text-sm focus:border-orange-500 focus:outline-none"
                            />
                        </div>
                    )}

                    <div>
                        <label className="mb-1 block text-sm font-medium text-zinc-700">Senha</label>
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
                        className="w-full rounded-lg bg-orange-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60"
                    >
                        {processing ? 'Cadastrando...' : 'Cadastrar'}
                    </button>
                </form>

                <p className="mt-5 text-center text-sm text-zinc-600">
                    Já tem conta?{' '}
                    <Link href="/login" className="font-medium text-orange-600 hover:underline">
                        Entrar
                    </Link>
                </p>
            </div>
        </div>
    );
}
