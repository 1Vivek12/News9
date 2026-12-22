<?php
declare(strict_types=1);

/**
 * NEWS9 – THE VOICE OF TRUTH
 * Reusable PDO Database Connection Factory (PHP 8.2+ / MySQL & MariaDB)
 *
 * Security Guarantees:
 * - Prepared statements enforced (ATTR_EMULATE_PREPARES = false).
 * - Strict UTF-8 (utf8mb4) for Hindi / Devanagari editorial text.
 * - Throws RuntimeException on misconfiguration without leaking credentials.
 * - Expects real config at `config.php` (kept outside public_html/).
 */

if (!function_exists('news9_load_config')) {
    /**
     * Load private configuration from NEWS9_CONFIG_PATH or sibling config.php.
     */
    function news9_load_config(): array
    {
        $configPath = getenv('NEWS9_CONFIG_PATH') ?: (__DIR__ . '/config.php');

        if (!is_file($configPath) || !is_readable($configPath)) {
            throw new RuntimeException(
                'Database configuration file not found. Copy config.example.php to a private config.php outside public_html/.'
            );
        }

        $config = require $configPath;
        if (!is_array($config) || !isset($config['db']) || !is_array($config['db'])) {
            throw new RuntimeException('Invalid NEWS9 configuration structure.');
        }

        return $config;
    }
}

if (!function_exists('news9_db')) {
    /**
     * Return a shared PDO instance using real prepared statements and utf8mb4.
     */
    function news9_db(?array $config = null): PDO
    {
        static $pdo = null;

        if ($pdo instanceof PDO) {
            return $pdo;
        }

        $cfg = $config ?? news9_load_config();
        $db = $cfg['db'] ?? [];

        $host    = (string) ($db['host'] ?? 'localhost');
        $port    = (int) ($db['port'] ?? 3306);
        $name    = (string) ($db['name'] ?? '');
        $user    = (string) ($db['user'] ?? '');
        $pass    = (string) ($db['password'] ?? '');
        $charset = (string) ($db['charset'] ?? 'utf8mb4');

        if ($name === '' || $user === '') {
            throw new RuntimeException('Database name and user must be configured.');
        }

        $dsn = sprintf(
            'mysql:host=%s;port=%d;dbname=%s;charset=%s',
            $host,
            $port,
            $name,
            $charset
        );

        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
            PDO::ATTR_STRINGIFY_FETCHES  => false,
        ];

        $pdo = new PDO($dsn, $user, $pass, $options);
        $pdo->exec("SET NAMES utf8mb4 COLLATE utf8mb4_unicode_ci");
        $pdo->exec("SET time_zone = '+05:30'");

        return $pdo;
    }
}
