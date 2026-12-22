<?php
declare(strict_types=1);

/**
 * NEWS9 – THE VOICE OF TRUTH
 * Example Production Configuration (SAFE PLACEHOLDERS ONLY)
 *
 * Deployment Instructions (Hostinger Shared Hosting):
 * 1. Keep the `config/` directory OUTSIDE `public_html/` (e.g., `/home/<user>/news9-config/`).
 * 2. Copy this file to `config.php` in that private location.
 * 3. Fill in real values from Hostinger hPanel (never commit `config.php` to Git).
 * 4. Do NOT hardcode default admin passwords anywhere in code or SQL.
 */

return [
    'app' => [
        'name'     => 'NEWS9',
        'tagline'  => 'THE VOICE OF TRUTH',
        'env'      => getenv('NEWS9_ENV') ?: 'production', // development | production
        'timezone' => 'Asia/Kolkata',
        'base_url' => getenv('NEWS9_BASE_URL') ?: 'https://YOUR_DOMAIN_HERE',
    ],
    'db' => [
        'host'     => getenv('NEWS9_DB_HOST') ?: 'localhost',
        'port'     => (int) (getenv('NEWS9_DB_PORT') ?: 3306),
        'name'     => getenv('NEWS9_DB_NAME') ?: 'REPLACE_WITH_DB_NAME',
        'user'     => getenv('NEWS9_DB_USER') ?: 'REPLACE_WITH_DB_USER',
        'password' => getenv('NEWS9_DB_PASS') ?: 'REPLACE_WITH_DB_PASSWORD',
        'charset'  => 'utf8mb4',
    ],
    'uploads' => [
        'articles_dir'  => 'assets/uploads/articles',
        'portraits_dir' => 'assets/portraits', // Separate from assets/brand/ (never overwrite brand assets)
        'max_bytes'     => 3 * 1024 * 1024,    // 3 MB per image
        'allowed_mime'  => ['image/jpeg', 'image/png', 'image/webp'],
    ],
];
