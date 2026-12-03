use laravel::auth::policy;
use laravel::model::{BelongsTo, Faker, HasMany, IntoCreate, create, factory, model, update};
use laravel::numeric::Decimal;
use laravel::time::Timestamp;

use crate::models::{Customer, ServiceOrderItem, User, Vehicle};

#[model]
pub struct ServiceOrder {
    pub id: u64,
    pub order_number: String,
    pub customer_id: u64,
    pub vehicle_id: u64,
    pub mechanic_id: Option<u64>,
    #[default]
    pub status: String,
    pub complaint: String,
    pub diagnosis: Option<String>,
    #[default]
    pub total_amount: Decimal,
    pub opened_at: Timestamp,
    pub completed_at: Option<Timestamp>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub customer: BelongsTo<Customer>,
    #[belongs_to]
    pub vehicle: BelongsTo<Vehicle>,
    #[belongs_to(foreign_key = "mechanic_id")]
    pub mechanic: BelongsTo<Option<User>>,
    #[has_many]
    pub items: HasMany<ServiceOrderItem>,
}

impl ServiceOrder {
    pub const VALID_STATUSES: [&'static str; 6] = [
        "open",
        "diagnosing",
        "waiting_parts",
        "in_progress",
        "completed",
        "cancelled",
    ];

    pub async fn recalculate_total(&mut self) -> laravel::Result<Decimal> {
        let items = ServiceOrderItem::query()
            .filter(ServiceOrderItem::service_order_id.eq(self.id))
            .get()
            .await?;

        let total = items
            .iter()
            .fold(Decimal::from(0), |acc, item| &acc + &item.subtotal);

        update!(self { total_amount: total.clone() }).await?;

        Ok(total)
    }
}

pub struct ServiceOrderPolicy;

#[policy]
impl ServiceOrderPolicy {
    pub fn view(user: &User, order: &ServiceOrder) -> bool {
        user.is_admin() || order.mechanic_id == Some(user.id)
    }

    pub fn update(user: &User, order: &ServiceOrder) -> bool {
        user.is_admin() || order.mechanic_id == Some(user.id)
    }

    pub fn delete(user: &User, _order: &ServiceOrder) -> bool {
        user.is_admin()
    }
}

#[factory(ServiceOrder)]
pub struct ServiceOrderFactory;

impl ServiceOrderFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<ServiceOrder> {
        create!(ServiceOrder {
            order_number: format!("OS-{}", fake.number(10000..=99999)),
            customer: Customer::factory(),
            vehicle: Vehicle::factory(),
            mechanic_id: None::<u64>,
            status: "open",
            complaint: "Barulho na suspensão dianteira ao passar em lombadas.",
            diagnosis: None::<String>,
            opened_at: laravel::now(),
            completed_at: None::<Timestamp>,
        })
    }
}
