# Kodai.dev Core - Dokumentasi Sistem

## Apa itu Kodai.dev Core?
Kodai.dev Core adalah sistem manajemen proyek (Project Management) eksklusif yang dirancang untuk internal agensi digital (khususnya untuk *developer*). Sistem ini mengedepankan performa tinggi dan desain antarmuka yang sangat utiliter (fokus pada fungsi dan efisiensi, tanpa animasi atau desain modern yang memperlambat). 

## Mengapa Perlu Register dan Login?
Sistem ini bersifat rahasia dan internal untuk agensi Anda. Data proyek, *timesheet* (catatan jam kerja *developer*), tagihan (*invoice*), hingga perhitungan biaya klien sangatlah sensitif. 
- **Register:** Digunakan untuk menambahkan *developer* baru ke dalam sistem agar jam kerjanya bisa dilacak.
- **Login:** Digunakan untuk membatasi akses, di mana setiap pengguna (developer) hanya akan mencatat *timesheet* atas nama dirinya sendiri, dan sistem dapat melacak siapa yang melakukan perubahan pada tugas-tugas (tasks).

## Arsitektur Database Khusus (LSP)
Sistem ini tidak hanya menyimpan data, tetapi didesain khusus menggunakan arsitektur **PostgreSQL** tingkat lanjut.
1. **Trigger:** Saat status sebuah task diubah menjadi "done", sistem *database* itu sendiri (bukan PHP/Laravel) yang akan menghitung ulang progress persentase proyeknya.
2. **Stored Procedure:** Perhitungan tagihan bulanan klien di-*generate* langsung di database berdasarkan durasi di *timesheet* dikali dengan bayaran per jam (hourly rate) dari setiap developer.
3. **Index B-Tree:** Menjamin pencarian data (khususnya untuk laporan *timesheet* bulanan) beroperasi dengan kecepatan maksimal.

## Cara Menggunakan Aplikasi

### 1. Pendaftaran (Register)
Buka halaman utama, klik **Register**. Masukkan Nama, Email, dan Password Anda. Setelah berhasil, Anda akan masuk ke halaman *Dashboard*.

### 2. Command Center (Dashboard)
Ini adalah halaman utama setelah login. Di sini Anda bisa melihat secara cepat metrik-metrik penting (jumlah proyek, tugas yang telat, dan beban kerja). Halaman ini juga memiliki tabel log aktivitas untuk memantau aktivitas sistem.

### 3. Project Board
Klik menu **Projects** di navigasi atas. Di halaman ini, Anda tidak akan menemukan tata letak papan Kanban pada umumnya. Halaman ini menggunakan *list view* tebal bergaris yang menampilkan data secara padat. Anda bisa melihat daftar Proyek beserta Tugas-Tugas (*tasks*) di dalamnya, estimasi jam, dan siapa developer yang menanganinya.

### 4. Timesheet Logger
Klik menu **Timesheets**. Halaman ini berfungsi sebagai "mesin absen" tugas.
- Pilih tugas yang sedang Anda kerjakan.
- Masukkan jam mulai (*Start Time*) dan jam selesai (*End Time*).
- Klik "Submit". (Waktu yang Anda masukkan akan memengaruhi *invoice* bulanan klien).

### 5. Database Profiling
Klik menu **Profiling**. Halaman ini khusus didesain untuk menunjukkan kemampuan *query* yang kompleks. Anda akan menemukan cuplikan *raw SQL Query* yang men-join beberapa tabel besar. *Query* ini dapat di-*copy* dan dijalankan dengan perintah `EXPLAIN ANALYZE` di dalam terminal PostgreSQL Anda untuk menguji efisiensi indeks.
