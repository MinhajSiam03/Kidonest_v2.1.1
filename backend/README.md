# KidoNest PHP API foundation

This directory contains a dependency-free PHP API foundation for the KidoNest storefront and Admin frontend. It currently provides versioned routing, JSON error handling, exact-origin CORS, database readiness checks, and a CLI migration runner. It intentionally contains no authentication, business endpoints, or business tables.

## Requirements

- PHP 8.4 CLI/runtime
- PDO and the `pdo_mysql` extension
- MySQL or MariaDB
- Apache `mod_rewrite` when using the supplied `.htaccess`

No Composer packages are required.

## Local setup (Windows PowerShell)

From the project directory:

```powershell
Set-Location D:\projects\Kidonest\backend
Copy-Item .env.example .env
```

Edit `.env` with the local database host, database name, username, password, and exact browser origins. Do not commit `.env` or use real credentials in `.env.example`. The database and user must already exist; the API does not create them.

Start the API using PHP's built-in development server:

```powershell
php -S 127.0.0.1:8000 -t public public/router.php
```

Test the live endpoint:

```powershell
curl.exe -i http://127.0.0.1:8000/api/v1/health/live
```

Test readiness (requires a reachable configured MySQL/MariaDB database):

```powershell
curl.exe -i http://127.0.0.1:8000/api/v1/health/ready
```

The live route does not access the database. The ready route runs `SELECT 1`; on a database/configuration failure it returns HTTP 503 with a generic JSON error and logs internal diagnostics to the PHP/server error log.

## Database migrations

Run the non-mutating filename discovery check first. It does not connect to the database or execute migration files:

```powershell
php bin/migrate.php --dry-run
```

Apply migrations:

```powershell
php bin/migrate.php
```

The runner creates a `schema_migrations` tracking table if it does not exist. There are currently no application migrations, so no business tables are created. Future migration files belong in `database/migrations/`, must be named `YYYYMMDDHHMMSS_lowercase_description.php`, and must return a callable that accepts a `PDO` instance. The callable should be idempotent where possible. Applied migrations are recorded after successful execution. There is intentionally no reset or destructive rollback command. MySQL/MariaDB DDL may auto-commit, so a failed DDL migration must be reviewed and repaired deliberately before retrying.

## cPanel deployment

Keep `.env`, `config/`, `src/`, `bin/`, and `database/` outside the web document root. A practical layout is a private backend directory in the account home directory with its `public/` directory configured as the API subdomain's document root. The public URL then remains `/api/v1/...`; `public/.htaccess` rewrites requests to the front controller. If the cPanel account cannot point a subdomain at that directory, place only the public entry files under the API document root and configure their bootstrap include to the private application directory.

Set environment variables in the hosting control panel where supported, or keep the `.env` file outside the document root with restrictive filesystem permissions. Configure `CORS_ALLOWED_ORIGINS` as a comma-separated list of exact origins (scheme, host, and optional port; no paths or wildcards), for example:

```text
CORS_ALLOWED_ORIGINS=https://kidonest.example,https://admin.kidonest.example
```

The API allows credentialed requests only from those configured origins. CORS is not authentication. Use a least-privilege database account and TLS in production.

## Response contract

Success responses use `{"data": ...}`. Errors use `{"error":{"code":"...","message":"..."}}`; internal exception details and credentials are not returned to clients.
