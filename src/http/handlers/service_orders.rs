use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{Customer, ServiceOrder, ServiceOrderPolicy, User, Vehicle};

#[laravel::query]
pub struct ServiceOrderFilters {
    pub status: Option<String>,
    pub mechanic_id: Option<u64>,
}

#[laravel::input]
#[validate(authenticated)]
pub struct StoreServiceOrderInput {
    #[validate(required, exists(Customer::id))]
    pub customer_id: u64,
    #[validate(required, exists(Vehicle::id))]
    pub vehicle_id: u64,
    #[validate(exists(User::id))]
    pub mechanic_id: Option<u64>,
    #[validate(required, max_length(2000))]
    pub complaint: String,
}

#[laravel::input]
#[validate(authenticated)]
pub struct UpdateServiceOrderInput {
    #[validate(exists(User::id))]
    pub mechanic_id: Option<u64>,
    #[validate(required, one_of("open", "diagnosing", "waiting_parts", "in_progress", "completed", "cancelled"))]
    pub status: String,
    #[validate(required, max_length(2000))]
    pub complaint: String,
    #[validate(max_length(4000))]
    pub diagnosis: Option<String>,
}

pub async fn index(Query(filters): Query<ServiceOrderFilters>) -> laravel::Result<Page> {
    let mut query = ServiceOrder::query()
        .with((
            ServiceOrder::customer,
            ServiceOrder::vehicle,
            ServiceOrder::mechanic,
        ))
        .latest(ServiceOrder::id);

    if let Some(status) = filters.status.as_deref().filter(|s| !s.is_empty()) {
        query = query.filter(ServiceOrder::status.eq(status));
    }

    if let Some(mechanic_id) = filters.mechanic_id {
        query = query.filter(ServiceOrder::mechanic_id.eq(mechanic_id));
    }

    let orders = query.get().await?;
    let mechanics = User::query()
        .filter(User::role.eq("mechanic"))
        .order_by(User::name.asc())
        .get()
        .await?;

    Ok(inertia::render(
        "ServiceOrders/Index",
        props! {
            orders => orders,
            mechanics => mechanics,
            filters => props! {
                status => filters.status,
                mechanicId => filters.mechanic_id,
            },
        },
    ))
}

pub async fn create() -> laravel::Result<Page> {
    let customers = Customer::query().order_by(Customer::name.asc()).get().await?;
    let vehicles = Vehicle::query().order_by(Vehicle::plate.asc()).get().await?;
    let mechanics = User::query()
        .filter(User::role.eq("mechanic"))
        .order_by(User::name.asc())
        .get()
        .await?;

    Ok(inertia::render(
        "ServiceOrders/Create",
        props! {
            customers => customers,
            vehicles => vehicles,
            mechanics => mechanics,
        },
    ))
}

pub async fn store(Valid(input): Valid<StoreServiceOrderInput>) -> laravel::Result<Redirect> {
    let now = laravel::now();
    let seq = ServiceOrder::query().count().await? + 1;
    let order_number = format!("OS-{seq:04}");

    let order = create!(ServiceOrder {
        order_number: order_number,
        customer_id: input.customer_id,
        vehicle_id: input.vehicle_id,
        mechanic_id: input.mechanic_id,
        status: "open",
        complaint: input.complaint,
        diagnosis: None::<String>,
        opened_at: now,
        completed_at: None::<laravel::time::Timestamp>,
    })
    .await?;

    Ok(Redirect::to(format!("/service-orders/{}", order.id))
        .with("status", "Ordem de serviço aberta com sucesso."))
}

pub async fn show(service_order: ServiceOrder) -> laravel::Result<Page> {
    let order = ServiceOrder::query()
        .filter(ServiceOrder::id.eq(service_order.id))
        .with((
            ServiceOrder::customer,
            ServiceOrder::vehicle,
            ServiceOrder::mechanic,
            ServiceOrder::items,
        ))
        .first_or_fail()
        .await?;

    let mechanics = User::query()
        .filter(User::role.eq("mechanic"))
        .order_by(User::name.asc())
        .get()
        .await?;

    Ok(inertia::render(
        "ServiceOrders/Show",
        props! {
            order => order,
            mechanics => mechanics,
        },
    ))
}

pub async fn update(
    Authenticated(user): Authenticated<User>,
    mut service_order: ServiceOrder,
    Valid(input): Valid<UpdateServiceOrderInput>,
) -> laravel::Result<Redirect> {
    user.authorize(ServiceOrderPolicy::update, &service_order).await?;

    let completed_at = if input.status == "completed" {
        service_order.completed_at.or_else(|| Some(laravel::now().into()))
    } else {
        None
    };

    update!(service_order {
        mechanic_id: input.mechanic_id,
        status: input.status,
        complaint: input.complaint,
        diagnosis: input.diagnosis,
        completed_at: completed_at,
    })
    .await?;

    Ok(Redirect::to(format!("/service-orders/{}", service_order.id))
        .with("status", "Ordem de serviço atualizada."))
}

pub async fn destroy(
    Authenticated(user): Authenticated<User>,
    service_order: ServiceOrder,
) -> laravel::Result<Redirect> {
    user.authorize(ServiceOrderPolicy::delete, &service_order).await?;

    service_order.delete().await?;

    Ok(Redirect::to("/service-orders").with("status", "Ordem de serviço removida."))
}
