use laravel::db::AnyTransaction;

pub async fn migrate(tx: &mut AnyTransaction<'_>) -> laravel::Result<()> {
    tx.schema()
        .alter("users", |table| {
            table.string("role").default("mechanic");
            table.string("specialty").nullable();
        })
        .await?;

    tx.schema()
        .create("customers", |table| {
            table.id();
            table.string("name");
            table.string("phone");
            table.string("email").nullable();
            table.string("document").nullable();
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("vehicles", |table| {
            table.id();
            table.foreign_id("customer_id").constrained().cascade_on_delete();
            table.string("plate").unique();
            table.string("brand");
            table.string("model");
            table.integer("year");
            table.string("color").nullable();
            table.timestamps();
        })
        .await?;

    tx.schema()
        .create("service_orders", |table| {
            table.id();
            table.string("order_number").unique();
            table.foreign_id("customer_id").constrained().cascade_on_delete();
            table.foreign_id("vehicle_id").constrained().cascade_on_delete();
            table.foreign_id("mechanic_id").nullable().references("users").null_on_delete();
            table.string("status").default("open");
            table.text("complaint");
            table.text("diagnosis").nullable();
            table.decimal("total_amount", 10, 2).default(0);
            table.timestamp("opened_at");
            table.timestamp("completed_at").nullable();
            table.timestamps();

            table.index(["status", "mechanic_id"]);
        })
        .await?;

    tx.schema()
        .create("service_order_items", |table| {
            table.id();
            table.foreign_id("service_order_id").constrained().cascade_on_delete();
            table.string("item_type");
            table.string("description");
            table.decimal("quantity", 10, 2);
            table.decimal("unit_price", 10, 2);
            table.decimal("subtotal", 10, 2);
            table.timestamps();
        })
        .await
}
