use laravel::hash::Password;
use laravel::inertia::{self, Page, props};
use laravel::model::create;
use laravel::prelude::*;

use crate::models::User;

#[laravel::input]
#[validate(authenticated)]
pub struct StoreMechanicInput {
    #[validate(required, max_length(255))]
    pub name: String,
    #[transform(lowercase)]
    #[validate(required, email, max_length(255), unique(User::email))]
    pub email: String,
    #[validate(required, min_length(6))]
    pub password: Password,
    #[validate(max_length(120))]
    pub specialty: Option<String>,
}

pub async fn index() -> laravel::Result<Page> {
    let mechanics = User::query()
        .filter(User::role.eq("mechanic"))
        .with_count(User::assigned_orders)
        .order_by(User::name.asc())
        .get()
        .await?;

    Ok(inertia::render(
        "Mechanics/Index",
        props! {
            mechanics => mechanics,
        },
    ))
}

pub async fn store(Valid(input): Valid<StoreMechanicInput>) -> laravel::Result<Redirect> {
    create!(User {
        name: input.name,
        email: input.email,
        password: input.password,
        role: "mechanic",
        specialty: input.specialty,
        email_verified_at: Some(laravel::now()),
    })
    .await?;

    Ok(Redirect::to("/mechanics").with("status", "Mecânico cadastrado com sucesso."))
}
