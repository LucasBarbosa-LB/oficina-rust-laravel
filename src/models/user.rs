use laravel::auth::{Authenticatable, RememberToken};
use laravel::hash::PasswordHash;
use laravel::model::{Faker, HasMany, IntoCreate, create, factory, model};
use laravel::time::Timestamp;

use crate::models::ServiceOrder;

#[model]
#[derive(Authenticatable)]
pub struct User {
    pub id: u64,
    pub name: String,
    pub email: String,
    pub email_verified_at: Option<Timestamp>,
    #[serde(skip)]
    pub password: PasswordHash,
    #[serde(skip)]
    pub remember_token: Option<RememberToken>,
    #[default]
    pub role: String,
    pub specialty: Option<String>,
    pub created_at: Timestamp,
    pub updated_at: Timestamp,

    #[has_many(foreign_key = "mechanic_id")]
    pub assigned_orders: HasMany<ServiceOrder>,
}

impl User {
    pub fn is_admin(&self) -> bool {
        self.role == "admin"
    }

    pub fn is_mechanic(&self) -> bool {
        self.role == "mechanic"
    }
}

#[factory(User)]
pub struct UserFactory;

impl UserFactory {
    fn definition(fake: &mut Faker) -> impl IntoCreate<User> {
        create!(User {
            name: fake.name(),
            email: fake.unique().email(),
            email_verified_at: laravel::now(),
            password: "password",
            role: "mechanic",
            specialty: Some("Mecânica Geral".to_string()),
        })
    }

    pub fn admin(self) -> Self {
        self.state(|user, _| user.role("admin").specialty(None::<String>))
    }

    pub fn unverified(self) -> Self {
        self.state(|user, _| user.email_verified_at(None::<Timestamp>))
    }
}
