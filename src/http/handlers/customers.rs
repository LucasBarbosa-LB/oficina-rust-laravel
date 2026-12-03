use laravel::inertia::{self, Page, props};
use laravel::model::{create, update};
use laravel::prelude::*;

use crate::models::Customer;

#[laravel::input(fills = Customer)]
#[validate(authenticated)]
pub struct CustomerInput {
    #[validate(required, max_length(255))]
    pub name: String,
    #[validate(required, max_length(30))]
    pub phone: String,
    #[validate(email, max_length(255))]
    pub email: Option<String>,
    #[validate(max_length(30))]
    pub document: Option<String>,
}

#[laravel::query]
pub struct CustomerFilters {
    pub search: Option<String>,
}

pub async fn index(Query(filters): Query<CustomerFilters>) -> laravel::Result<Page> {
    let mut query = Customer::query()
        .with_count(Customer::vehicles)
        .with_count(Customer::service_orders)
        .latest(Customer::id);

    if let Some(search) = filters.search.as_deref().map(str::trim).filter(|s| !s.is_empty()) {
        let pattern = format!("%{search}%");
        query = query.filter(Customer::name.like(pattern));
    }

    let customers = query.get().await?;

    Ok(inertia::render(
        "Customers/Index",
        props! {
            customers => customers,
            filters => props! {
                search => filters.search,
            },
        },
    ))
}

pub async fn store(Valid(input): Valid<CustomerInput>) -> laravel::Result<Redirect> {
    create!(Customer { ..input }).await?;

    Ok(Redirect::to("/customers").with("status", "Cliente cadastrado com sucesso."))
}

pub async fn update(
    mut customer: Customer,
    Valid(input): Valid<CustomerInput>,
) -> laravel::Result<Redirect> {
    update!(customer { ..input }).await?;

    Ok(Redirect::to("/customers").with("status", "Cliente atualizado com sucesso."))
}

pub async fn destroy(customer: Customer) -> laravel::Result<Redirect> {
    customer.delete().await?;

    Ok(Redirect::to("/customers").with("status", "Cliente removido com sucesso."))
}
