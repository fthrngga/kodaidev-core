# Kodai.dev Core

Aplikasi manajemen proyek internal untuk agensi/tim developer. Fokus pada pengelolaan proyek, tugas, permintaan kerja dari klien, pencatatan jam kerja (timesheet), dan perhitungan tagihan.

## Fitur

- Pembagian 3 role pengguna: `super_admin`, `worker`, dan `client`.
- Pengelolaan proyek, daftar tugas, dan job request dari klien.
- Pencatatan timesheet per tugas berdasarkan jam mulai dan selesai yang terhubung ke tarif per jam (`hourly_rate`).
- Logika database langsung di level DBMS (mendukung MySQL dan PostgreSQL): trigger untuk hitung ulang progress proyek saat status tugas berubah, stored procedure tagihan, dan audit log.
- Halaman Database Profiling untuk meninjau query SQL beserta indeksnya.
- Pembaruan status proyek secara real-time melalui Server-Sent Events (SSE).

## Tech Stack

- Backend: PHP 8.3+, Laravel 13, Inertia.js, Laravel Sanctum
- Frontend: React 18, Tailwind CSS, Vite
- Database: MySQL / PostgreSQL

## Menjalankan Secara Lokal

1. Install dependensi:

```bash
composer install
npm install
```

2. Salin `.env.example` menjadi `.env` dan buat key aplikasi:

```bash
cp .env.example .env
php artisan key:generate
```

3. Sesuaikan koneksi database (`DB_CONNECTION`, `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD`) di file `.env`.

4. Jalankan migration beserta seeder:

```bash
php artisan migrate --seed
```

Daftar akun contoh tersedia di `database/seeders/DatabaseSeeder.php`.

5. Jalankan aplikasi:

```bash
php artisan serve
npm run dev
```

Dokumentasi alur penggunaan tambahan ada di file [dokumentasi.md](dokumentasi.md).
