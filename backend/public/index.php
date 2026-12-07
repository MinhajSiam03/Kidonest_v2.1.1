<?php
declare(strict_types=1);

require dirname(__DIR__) . DIRECTORY_SEPARATOR
    . 'config' . DIRECTORY_SEPARATOR . 'bootstrap.php';

if ((new \Kidonest\Http\Cors())->handle()) {
    return;
}

$requestPath = parse_url($_SERVER['REQUEST_URI'] ?? '/', PHP_URL_PATH);
if (!is_string($requestPath)) {
    $requestPath = '/';
}

$apiPrefix = '/api/v1';
if ($requestPath === $apiPrefix) {
    $routePath = '/';
} elseif (strncmp($requestPath, $apiPrefix . '/', strlen($apiPrefix) + 1) === 0) {
    $routePath = substr($requestPath, strlen($apiPrefix));
} else {
    \Kidonest\Http\JsonResponse::error(
        'not_found',
        'The requested endpoint was not found.',
        404
    );
    return;
}

$healthController = new \Kidonest\Health\HealthController();
$adminAuthController = new \Kidonest\Auth\AdminAuthController();
$adminProductController = new \Kidonest\Product\AdminProductController();
$storeCatalogController = new \Kidonest\Product\StoreCatalogController();
$router = new \Kidonest\Http\Router();
$router->get('/health/live', [$healthController, 'live']);
$router->get('/health/ready', [$healthController, 'ready']);
$router->post('/admin/auth/login', [$adminAuthController, 'login']);
$router->post('/admin/auth/logout', [$adminAuthController, 'logout']);
$router->get('/admin/auth/me', [$adminAuthController, 'me']);
$router->get('/admin/products', [$adminProductController, 'index']);
$router->post('/admin/products', [$adminProductController, 'create']);
$router->get('/store/products', [$storeCatalogController, 'index']);

if (preg_match('/^\/admin\/products\/(\d+)$/D', $routePath, $matches) === 1) {
    $productId = (int) $matches[1];
    $router->get($routePath, static fn () => $adminProductController->show($productId));
    $router->patch($routePath, static fn () => $adminProductController->update($productId));
    $router->delete($routePath, static fn () => $adminProductController->delete($productId));
} elseif (preg_match(
    '/^\/admin\/products\/(\d+)\/images\/([a-f0-9]{32})$/D',
    $routePath,
    $matches
) === 1) {
    $productId = (int) $matches[1];
    $imageId = $matches[2];
    $router->get(
        $routePath,
        static fn () => $adminProductController->image($productId, $imageId)
    );
} elseif (preg_match(
    '/^\/store\/products\/([a-z0-9][a-z0-9-]{0,159})$/D',
    $routePath,
    $matches
) === 1) {
    $slug = $matches[1];
    $router->get($routePath, static fn () => $storeCatalogController->show($slug));
} elseif (preg_match(
    '/^\/store\/media\/([a-f0-9]{32})$/D',
    $routePath,
    $matches
) === 1) {
    $imageId = $matches[1];
    $router->get($routePath, static fn () => $storeCatalogController->image($imageId));
}

$router->dispatch($_SERVER['REQUEST_METHOD'] ?? 'GET', $routePath);
