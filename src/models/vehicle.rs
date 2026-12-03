use laravel::model::{BelongsTo, Faker, HasMany, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::{Customer, ServiceOrder};

#[model]
pub struct Vehicle {
    pub id: u64,
    pub customer_id: u64,
    pub plate: String,
    pub brand: String,
    pub model: String,
    pub year: i32,
    pub color: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[belongs_to]
    pub customer: BelongsTo<Customer>,
    #[has_many]
    pub service_orders: HasMany<ServiceOrder>,
}

#[factory(Vehicle)]
pub struct VehicleFactory;

impl VehicleFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Vehicle> {
        create!(Vehicle {
            customer: Customer::factory(),
            plate: format!("ABC-{}", fake.number(1000..=9999)),
            brand: "Toyota",
            model: "Corolla",
            year: 2022,
            color: Some("Prata".to_string()),
        })
    }
}
