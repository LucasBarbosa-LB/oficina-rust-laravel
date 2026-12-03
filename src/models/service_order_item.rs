use laravel::model::{BelongsTo, model};
use laravel::numeric::Decimal;
use laravel::time::Timestamp;

use crate::models::ServiceOrder;

#[model]
pub struct ServiceOrderItem {
    pub id: u64,
    pub service_order_id: u64,
    pub item_type: String,
    pub description: String,
    pub quantity: Decimal,
    pub unit_price: Decimal,
    pub subtotal: Decimal,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub service_order: BelongsTo<ServiceOrder>,
}
