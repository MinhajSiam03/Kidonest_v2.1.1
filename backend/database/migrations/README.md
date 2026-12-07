# Migration files

The Admin authentication migration creates the authentication tables. The product catalogue migration creates `products` and `product_images`. The CLI runner also creates the `schema_migrations` tracking table when needed.

Add a migration as `YYYYMMDDHHMMSS_lowercase_description.php`. Each file must return a callable that accepts `PDO` and applies one forward-only change. The runner does not offer a reset or destructive rollback operation.
