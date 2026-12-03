use laravel::auth::Authenticate;
use laravel::http::middleware::PreventRequestForgery;
use laravel::prelude::*;

use crate::http::handlers::{
    auth, customers, dashboard, mechanics, service_order_items, service_orders, vehicles,
};

pub fn routes(route: &mut Router) {
    route.get("/", async || Redirect::to("/dashboard"));

    route.get("/login", auth::show_login);
    route.post("/login", auth::login);
    route.get("/register", auth::show_register);
    route.post("/register", auth::register);
    route.post("/logout", auth::logout);

    route.middleware(Authenticate).group(|group| {
        group.get("/dashboard", dashboard::index);

        group.get("/customers", customers::index);
        group.post("/customers", customers::store);
        group.put("/customers/{customer}", customers::update);
        group.delete("/customers/{customer}", customers::destroy);

        group.get("/vehicles", vehicles::index);
        group.post("/vehicles", vehicles::store);
        group.put("/vehicles/{vehicle}", vehicles::update);
        group.delete("/vehicles/{vehicle}", vehicles::destroy);

        group.get("/mechanics", mechanics::index);
        group.post("/mechanics", mechanics::store);

        group.get("/service-orders", service_orders::index);
        group.get("/service-orders/create", service_orders::create);
        group.post("/service-orders", service_orders::store);
        group.get("/service-orders/{service_order}", service_orders::show);
        group.put("/service-orders/{service_order}", service_orders::update);
        group.delete("/service-orders/{service_order}", service_orders::destroy);

        group.post("/service-orders/{service_order}/items", service_order_items::store);
        group.delete(
            "/service-orders/{service_order}/items/{item}",
            service_order_items::destroy,
        );
    });

    route
        .fallback(async || laravel::abort(404))
        .without_middleware::<PreventRequestForgery>();
}
