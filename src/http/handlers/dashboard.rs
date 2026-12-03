use laravel::inertia::{self, Page, props};
use laravel::numeric::Decimal;
use laravel::prelude::*;

use crate::models::{Customer, ServiceOrder, User, Vehicle};

pub async fn index(Authenticated(user): Authenticated<User>) -> laravel::Result<Page> {
    let orders = ServiceOrder::query()
        .with((
            ServiceOrder::customer,
            ServiceOrder::vehicle,
            ServiceOrder::mechanic,
        ))
        .latest(ServiceOrder::id)
        .get()
        .await?;

    let open_count = orders.iter().filter(|o| o.status == "open").count();
    let in_progress_count = orders
        .iter()
        .filter(|o| matches!(o.status.as_str(), "diagnosing" | "waiting_parts" | "in_progress"))
        .count();
    let completed_count = orders.iter().filter(|o| o.status == "completed").count();
    let total_revenue = orders
        .iter()
        .filter(|o| o.status == "completed")
        .fold(Decimal::from(0), |acc, o| &acc + &o.total_amount);

    let customers_count = Customer::query().count().await?;
    let vehicles_count = Vehicle::query().count().await?;

    let recent_orders: Vec<_> = orders.into_iter().take(8).collect();

    Ok(inertia::render(
        "Dashboard",
        props! {
            userName => user.name,
            metrics => props! {
                openCount => open_count,
                inProgressCount => in_progress_count,
                completedCount => completed_count,
                totalRevenue => total_revenue,
                customersCount => customers_count,
                vehiclesCount => vehicles_count,
            },
            recentOrders => recent_orders,
        },
    ))
}
