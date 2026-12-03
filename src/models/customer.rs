use laravel::model::{Faker, HasMany, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::{ServiceOrder, Vehicle};

#[model]
pub struct Customer {
    pub id: u64,
    pub name: String,
    pub phone: String,
    pub email: Option<String>,
    pub document: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_many]
    pub vehicles: HasMany<Vehicle>,
    #[has_many]
    pub service_orders: HasMany<ServiceOrder>,
}

#[factory(Customer)]
pub struct CustomerFactory;

impl CustomerFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<Customer> {
        create!(Customer {
            name: fake.name(),
            phone: "(11) 99999-0000",
            email: Some(fake.unique().email()),
            document: None::<String>,
        })
    }
}
