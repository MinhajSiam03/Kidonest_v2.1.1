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
$adminCategoryController = new \Kidonest\Category\AdminCategoryController();
$storeCategoryController = new \Kidonest\Category\StoreCategoryController();
$adminVariantController = new \Kidonest\Product\AdminProductVariantController();
$adminInventoryController = new \Kidonest\Product\AdminInventoryController();
$router = new \Kidonest\Http\Router();
$router->get('/health/live', [$healthController, 'live']);
$router->get('/health/ready', [$healthController, 'ready']);
$router->post('/admin/auth/login', [$adminAuthController, 'login']);
$router->post('/admin/auth/logout', [$adminAuthController, 'logout']);
$router->get('/admin/auth/me', [$adminAuthController, 'me']);
$router->get('/admin/products', [$adminProductController, 'index']);
$router->post('/admin/products', [$adminProductController, 'create']);
$router->get('/admin/categories', [$adminCategoryController, 'index']);
$router->post('/admin/categories', [$adminCategoryController, 'create']);
$router->get('/admin/inventory', [$adminInventoryController, 'index']);
$router->get('/admin/inventory/movements', [$adminInventoryController, 'movements']);
$router->post('/admin/inventory/adjustments', [$adminInventoryController, 'adjust']);
$router->get('/store/products', [$storeCatalogController, 'index']);
$router->get('/store/categories', [$storeCategoryController, 'index']);

if (preg_match('/^\/admin\/products\/(\d+)$/D', $routePath, $matches) === 1) {
    $productId = (int) $matches[1];
    $router->get($routePath, static fn () => $adminProductController->show($productId));
    $router->patch($routePath, static fn () => $adminProductController->update($productId));
    $router->delete($routePath, static fn () => $adminProductController->delete($productId));
} elseif (preg_match(
    '/^\/admin\/products\/(\d+)\/variants$/D',
    $routePath,
    $matches
) === 1) {
    $productId = (int) $matches[1];
    $router->get(
        $routePath,
        static fn () => $adminVariantController->index($productId)
    );
    $router->post(
        $routePath,
        static fn () => $adminVariantController->create($productId)
    );
} elseif (preg_match(
    '/^\/admin\/products\/(\d+)\/variants\/(\d+)$/D',
    $routePath,
    $matches
) === 1) {
    $productId = (int) $matches[1];
    $variantId = (int) $matches[2];
    $router->patch(
        $routePath,
        static fn () => $adminVariantController->update($productId, $variantId)
    );
    $router->delete(
        $routePath,
        static fn () => $adminVariantController->delete($productId, $variantId)
    );
} elseif (preg_match(
    '/^\/admin\/inventory\/(product|variant)\/(\d+)$/D',
    $routePath,
    $matches
) === 1) {
    $itemType = $matches[1];
    $itemId = (int) $matches[2];
    $router->get(
        $routePath,
        static fn () => $adminInventoryController->show($itemType, $itemId)
    );
} elseif (preg_match(
    '/^\/admin\/categories\/(\d+)$/D',
    $routePath,
    $matches
) === 1) {
    $categoryId = (int) $matches[1];
    $router->get(
        $routePath,
        static fn () => $adminCategoryController->show($categoryId)
    );
    $router->patch(
        $routePath,
        static fn () => $adminCategoryController->update($categoryId)
    );
    $router->delete(
        $routePath,
        static fn () => $adminCategoryController->delete($categoryId)
    );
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
