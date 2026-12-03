use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::{Customer, Vehicle};

#[laravel::input(fills = Vehicle)]
#[validate(authenticated)]
pub struct VehicleInput {
    #[validate(required, exists(Customer::id))]
    pub customer_id: u64,
    #[validate(required, max_length(20))]
    pub plate: String,
    #[validate(required, max_length(100))]
    pub brand: String,
    #[validate(required, max_length(100))]
    pub model: String,
    #[validate(required, min_value(1900), max_value(2100))]
    pub year: i32,
    #[validate(max_length(50))]
    pub color: Option<String>,
}

pub async fn index() -> laravel::Result<Page> {
    let vehicles = Vehicle::query()
        .with(Vehicle::customer)
        .latest(Vehicle::id)
        .get()
        .await?;
    let customers = Customer::query().order_by(Customer::name.asc()).get().await?;

    Ok(inertia::render(
        "Vehicles/Index",
        props! {
            vehicles => vehicles,
            customers => customers,
        },
    ))
}

pub async fn store(Valid(input): Valid<VehicleInput>) -> laravel::Result<Redirect> {
    create!(Vehicle { ..input }).await?;

    Ok(Redirect::to("/vehicles").with("status", "Veículo cadastrado com sucesso."))
}

pub async fn update(
    mut vehicle: Vehicle,
    Valid(input): Valid<VehicleInput>,
) -> laravel::Result<Redirect> {
    update!(vehicle { ..input }).await?;

    Ok(Redirect::to("/vehicles").with("status", "Veículo atualizado com sucesso."))
}

pub async fn destroy(vehicle: Vehicle) -> laravel::Result<Redirect> {
    vehicle.delete().await?;

    Ok(Redirect::to("/vehicles").with("status", "Veículo removido com sucesso."))
}
