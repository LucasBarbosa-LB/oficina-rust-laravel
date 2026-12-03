use laravel::auth::{Auth, page};
use laravel::hash::Password;
use laravel::inertia::{self, Page};
use laravel::model::create;
use laravel::prelude::*;

use crate::models::User;

#[laravel::input]
#[validate(anyone)]
pub struct LoginInput {
    #[transform(lowercase)]
    #[validate(required, email)]
    pub email: String,
    #[validate(required)]
    pub password: Password,
}

#[laravel::input]
#[validate(anyone)]
pub struct RegisterInput {
    #[validate(required, max_length(255))]
    pub name: String,
    #[transform(lowercase)]
    #[validate(required, email, max_length(255), unique(User::email))]
    pub email: String,
    #[validate(required, min_length(6))]
    pub password: Password,
    #[validate(required, one_of("admin", "mechanic"))]
    pub role: String,
    pub specialty: Option<String>,
}

#[page(login)]
pub async fn show_login() -> Page {
    inertia::render("Auth/Login", ())
}

pub async fn login(
    auth: Auth<User>,
    Valid(input): Valid<LoginInput>,
) -> laravel::Result<Redirect> {
    auth.attempt(&input.email, &input.password).remember(true).await?;

    Ok(Redirect::to("/dashboard"))
}

pub async fn show_register() -> Page {
    inertia::render("Auth/Register", ())
}

pub async fn register(
    auth: Auth<User>,
    Valid(input): Valid<RegisterInput>,
) -> laravel::Result<Redirect> {
    let user = create!(User {
        name: input.name,
        email: input.email,
        password: input.password,
        role: input.role,
        specialty: input.specialty,
        email_verified_at: Some(laravel::now()),
    })
    .await?;

    auth.login(&user).await?;

    Ok(Redirect::to("/dashboard"))
}

pub async fn logout(auth: Auth<User>) -> laravel::Result<Redirect> {
    auth.logout().await?;

    Ok(Redirect::to("/login"))
}
