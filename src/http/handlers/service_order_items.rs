use laravel::model::create;
use laravel::numeric::Decimal;
use laravel::prelude::*;

use crate::models::{ServiceOrder, ServiceOrderItem, ServiceOrderPolicy, User};

#[laravel::input]
#[validate(authenticated)]
pub struct StoreServiceOrderItemInput {
    #[validate(required, one_of("service", "part"))]
    pub item_type: String,
    #[validate(required, max_length(255))]
    pub description: String,
    #[validate(required)]
    pub quantity: Decimal,
    #[validate(required)]
    pub unit_price: Decimal,
}

pub async fn store(
    Authenticated(user): Authenticated<User>,
    mut service_order: ServiceOrder,
    Valid(input): Valid<StoreServiceOrderItemInput>,
) -> laravel::Result<Redirect> {
    user.authorize(ServiceOrderPolicy::update, &service_order).await?;

    let subtotal = &input.quantity * &input.unit_price;

    create!(ServiceOrderItem {
        service_order_id: service_order.id,
        item_type: input.item_type,
        description: input.description,
        quantity: input.quantity,
        unit_price: input.unit_price,
        subtotal: subtotal,
    })
    .await?;

    service_order.recalculate_total().await?;

    Ok(Redirect::to(format!("/service-orders/{}", service_order.id))
        .with("status", "Item adicionado à ordem de serviço."))
}

pub async fn destroy(
    Authenticated(user): Authenticated<User>,
    mut service_order: ServiceOrder,
    item: ServiceOrderItem,
) -> laravel::Result<Redirect> {
    user.authorize(ServiceOrderPolicy::update, &service_order).await?;

    if item.service_order_id != service_order.id {
        return Err(laravel::abort(404).into());
    }

    item.delete().await?;
    service_order.recalculate_total().await?;

    Ok(Redirect::to(format!("/service-orders/{}", service_order.id))
        .with("status", "Item removido da ordem de serviço."))
}
