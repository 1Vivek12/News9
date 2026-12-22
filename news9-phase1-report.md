# NEWS9 – THE VOICE OF TRUTH — Phase 1 Report

**Scope:** Database schema, idempotent Hindi category seed, and secure PDO configuration foundation only.  
**Frontend & Brand Assets:** Completely untouched. No login pages, Admin Panel, fake production news, or Phase 2 API endpoints created.

---

## 1. Files Created

| File | Purpose |
| :--- | :--- |
| `database/schema.sql` | MySQL/MariaDB schema (`InnoDB`, `utf8mb4` / `utf8mb4_unicode_ci`) with `users`, `categories`, `articles`, `portraits`, and `audit_logs` |
| `database/seed-categories.sql` | Idempotent `INSERT IGNORE` seed for all 9 Hindi categories |
| `database/.htaccess` | Denies all direct HTTP access to SQL files |
| `config/config.example.php` | Safe placeholder configuration (env-var ready, zero real credentials) |
| `config/database.php` | Reusable PHP 8.2+ `PDO` connection factory with prepared statements and `utf8mb4` |
| `config/.htaccess` | Denies all direct HTTP access to config files |
| `news9-phase1-report.md` | This Phase 1 report |

*All files are placed **outside** `public/` to match Hostinger's recommended private-config layout.*

---

## 2. Schema Summary

- **`users`**: `id` PK, `full_name`, unique `email`, `password_hash`, `role` `ENUM('admin','editor','reporter')`, `is_active`, `last_login_at`, `created_at`, `updated_at`. *(Zero default admin password seeded.)*
- **`categories`**: `id` PK, unique `slug`, `label`, `title`, `intro`, `display_order`, `is_video_category`, `is_active`, `created_at`, `updated_at`.
- **`articles`**: `id` PK, `title`, unique `slug`, `category_id` FK (`RESTRICT`), `author_id` FK (`SET NULL`), `author_name`, `kicker`, `summary`, `content` (`LONGTEXT`), image metadata, `video_url`/`video_duration`, `status` `ENUM('draft','pending_review','published','archived')`, `is_featured`, `is_lead`, `is_breaking`, `published_at`, `created_at`, `updated_at`.
  - Indexed on `category_id`, `status`, `published_at`, `(status, published_at)`, `(category_id, status, published_at)`, `(is_featured, status, published_at)`, and `author_id`.
- **`portraits`**: `id` PK, `name`, `caption`, `image_path` (for `assets/portraits/`), `alt_text`, `display_order`, `is_active`, `created_at`, `updated_at` — strictly separate from `assets/brand/`.
- **`audit_logs`**: `id` PK, `user_id` FK (`SET NULL`), `action`, `entity_type`, `entity_id`, `details`, `ip_address`, `user_agent`, `created_at`.

---

## 3. Validation Results

| Check | Status | Details |
| :--- | :---: | :--- |
| All 5 required tables defined | **PASS** *(static)* | `users`, `categories`, `articles`, `portraits`, `audit_logs` |
| Foreign keys & unique constraints | **PASS** *(static)* | `3` FKs (`fk_articles_category`, `fk_articles_author`, `fk_audit_logs_user`), unique `uq_articles_slug`, `uq_categories_slug`, `uq_users_email` |
| Status & role definitions | **PASS** *(static)* | All 4 statuses (`draft`, `pending_review`, `published`, `archived`) and all 3 roles (`admin`, `editor`, `reporter`) verified |
| Hindi UTF-8 (`utf8mb4`) | **PASS** *(static)* | `5 / 5` tables use `CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`; `SET NAMES utf8mb4` set in SQL and PDO |
| 9 Hindi categories seeded (no duplicates) | **PASS** *(static)* | `गोरखपुर`, `उत्तर प्रदेश`, `राजनीति`, `देश`, `दुनिया`, `खेल`, `मनोरंजन`, `बिजनेस`, `वीडियो` via `INSERT IGNORE` |
| Portrait `display_order` field | **PASS** *(static)* | Included and indexed `(is_active, display_order, created_at)` |
| No hardcoded credentials / default passwords | **PASS** *(static)* | Placeholder strings and `getenv()` only |
| Direct HTTP access blocked | **PASS** *(static)* | `.htaccess` (`Require all denied` + Apache 2.2 fallback) added to both `config/` and `database/` |
| Existing 43 `SAMPLE` articles & frontend untouched | **PASS** | `preview/data/news9-data.js` and all HTML/CSS/JS/brand assets unchanged |
| **Live MySQL / MariaDB execution** | **NOT TESTED** | Neither `mysql`/`mariadb` nor `mysqld` is installed in this environment |
| **PHP CLI syntax lint (`php -l`)** | **NOT TESTED** | `php` binary is not installed in this environment |

---

## 4. Remaining Setup Requirements (Manual on Hostinger)

1. Create the MySQL/MariaDB database and database user in **Hostinger hPanel** (note the exact DB name, user, and password).
2. Upload `database/` and `config/` **outside `public_html/`** (e.g., `/home/<user>/news9-config/` and `/home/<user>/news9-database/`).
3. In **phpMyAdmin**, import `database/schema.sql`, then import `database/seed-categories.sql`. Confirm `9` rows appear in `categories` and run `seed-categories.sql` a second time to verify `0` duplicates.
4. Copy `config/config.example.php` → `config/config.php` in the private directory, fill in the real Hostinger credentials (never commit `config.php` to Git), and set `NEWS9_CONFIG_PATH` if placed in a custom folder.
5. Run `php -l config/config.example.php config/database.php` on a PHP 8.2+ environment before deploying.
6. Phase 2 (read-only public API endpoints) has **not** been started.
