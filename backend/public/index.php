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
$router = new \Kidonest\Http\Router();
$router->get('/health/live', [$healthController, 'live']);
$router->get('/health/ready', [$healthController, 'ready']);
$router->dispatch($_SERVER['REQUEST_METHOD'] ?? 'GET', $routePath);
