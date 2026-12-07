# Migration files

No application migrations exist in Phase 1. The CLI runner creates only the `schema_migrations` tracking table.

Add a migration as `YYYYMMDDHHMMSS_lowercase_description.php`. Each file must return a callable that accepts `PDO` and applies one forward-only change. The runner does not offer a reset or destructive rollback operation.
