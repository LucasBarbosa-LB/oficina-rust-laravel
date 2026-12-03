export interface User {
    id: number;
    name: string;
    email: string;
    role: 'admin' | 'mechanic' | string;
    specialty?: string | null;
    assigned_orders_count?: number;
}

export interface Customer {
    id: number;
    name: string;
    phone: string;
    email?: string | null;
    document?: string | null;
    vehicles_count?: number;
    service_orders_count?: number;
}

export interface Vehicle {
    id: number;
    customer_id: number;
    plate: string;
    brand: string;
    model: string;
    year: number;
    color?: string | null;
    customer?: Customer;
}

export interface ServiceOrderItem {
    id: number;
    service_order_id: number;
    item_type: 'service' | 'part' | string;
    description: string;
    quantity: string | number;
    unit_price: string | number;
    subtotal: string | number;
}

export interface ServiceOrder {
    id: number;
    order_number: string;
    customer_id: number;
    vehicle_id: number;
    mechanic_id?: number | null;
    status: 'open' | 'diagnosing' | 'waiting_parts' | 'in_progress' | 'completed' | 'cancelled' | string;
    complaint: string;
    diagnosis?: string | null;
    total_amount: string | number;
    opened_at: string;
    completed_at?: string | null;
    customer?: Customer;
    vehicle?: Vehicle;
    mechanic?: User | null;
    items?: ServiceOrderItem[];
}

export interface SharedProps {
    name?: string;
    auth?: {
        user?: User | null;
    };
    status?: string | null;
    [key: string]: unknown;
}

export const STATUS_LABELS: Record<string, string> = {
    open: 'Aberta',
    diagnosing: 'Em Diagnóstico',
    waiting_parts: 'Aguardando Peças',
    in_progress: 'Em Execução',
    completed: 'Concluída',
    cancelled: 'Cancelada',
};

export const STATUS_COLORS: Record<string, string> = {
    open: 'bg-sky-100 text-sky-800',
    diagnosing: 'bg-amber-100 text-amber-800',
    waiting_parts: 'bg-orange-100 text-orange-800',
    in_progress: 'bg-indigo-100 text-indigo-800',
    completed: 'bg-emerald-100 text-emerald-800',
    cancelled: 'bg-zinc-200 text-zinc-700',
};

export function formatCurrency(value: string | number | undefined): string {
    const num = Number(value ?? 0);
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(
        Number.isNaN(num) ? 0 : num,
    );
}
