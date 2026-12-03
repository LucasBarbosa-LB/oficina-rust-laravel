import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

export default function Login() {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
    });

    function handleSubmit(e: FormEvent) {
        e.preventDefault();
        post('/login');
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
            <div className="w-full max-w-md rounded-xl border border-zinc-200 bg-white p-8 shadow-sm">
                <div className="mb-6 flex items-center gap-3">
                    <span className="inline-flex size-10 items-center justify-center rounded-lg bg-orange-600 text-base font-black text-white">
                        OS
                    </span>
                    <div>
                        <h1 className="text-xl font-bold text-zinc-900">OficinaOS</h1>
                        <p className="text-sm text-zinc-500">Acesse o gerenciador de ordens de serviço</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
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
                        {processing ? 'Entrando...' : 'Entrar'}
                    </button>
                </form>

                <p className="mt-5 text-center text-sm text-zinc-600">
                    Não tem conta?{' '}
                    <Link href="/register" className="font-medium text-orange-600 hover:underline">
                        Criar conta
                    </Link>
                </p>
            </div>
        </div>
    );
}
