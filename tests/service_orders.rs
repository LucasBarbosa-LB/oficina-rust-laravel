use app::models::{Customer, ServiceOrder, User, Vehicle};
use laravel::numeric::Decimal;
use laravel::testing::prelude::*;

#[laravel::test]
async fn guests_are_redirected_to_login(app: Application) -> laravel::Result<()> {
    app.get("/dashboard").await.assert_redirect_to("/login");
    app.get("/service-orders").await.assert_redirect_to("/login");

    Ok(())
}

#[laravel::test]
async fn admin_can_open_service_order_and_add_items(app: Application) -> laravel::Result<()> {
    let admin = User::factory().admin().create().await?;
    let mechanic = User::factory().create().await?;
    let customer = Customer::factory().create().await?;
    let vehicle = Vehicle::factory()
        .for_(Vehicle::customer, &customer)
        .create()
        .await?;

    app.post("/service-orders")
        .acting_as(&admin)
        .form([
            ("customer_id", customer.id.to_string()),
            ("vehicle_id", vehicle.id.to_string()),
            ("mechanic_id", mechanic.id.to_string()),
            ("complaint", "Troca de pastilhas de freio".to_string()),
        ])
        .await
        .assert_redirect();

    let order = ServiceOrder::query().first_or_fail().await?;
    assert_eq!(order.status, "open");
    assert_eq!(order.mechanic_id, Some(mechanic.id));

    app.post(format!("/service-orders/{}/items", order.id))
        .acting_as(&admin)
        .form([
            ("item_type", "part"),
            ("description", "Jogo de pastilhas dianteiras"),
            ("quantity", "2"),
            ("unit_price", "120.50"),
        ])
        .await
        .assert_redirect();

    let updated = ServiceOrder::find_or_fail(order.id).await?;
    assert_eq!(updated.total_amount, "241.00".parse::<Decimal>()?);

    Ok(())
}

#[laravel::test]
async fn unassigned_mechanic_cannot_update_another_mechanics_order(
    app: Application,
) -> laravel::Result<()> {
    let assigned_mechanic = User::factory().create().await?;
    let other_mechanic = User::factory().create().await?;
    let order = ServiceOrder::factory()
        .for_(ServiceOrder::mechanic, &assigned_mechanic)
        .create()
        .await?;

    app.put(format!("/service-orders/{}", order.id))
        .acting_as(&other_mechanic)
        .form([
            ("mechanic_id", other_mechanic.id.to_string()),
            ("status", "in_progress".to_string()),
            ("complaint", order.complaint.clone()),
            ("diagnosis", "Tentativa indevida".to_string()),
        ])
        .await
        .assert_forbidden();

    Ok(())
}
