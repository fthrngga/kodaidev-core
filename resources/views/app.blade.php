<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">

        <title inertia>{{ config('app.name', 'Kodai.dev Studio') }}</title>
        <meta name="description" content="Kodai.dev Studio — Layanan Jasa Pembuatan Website Profesional, Aplikasi Web Kustom, dan Pendampingan Teknis Skripsi IT. Cepat, aman, modern, dan bergaransi." />
        <meta name="keywords" content="jasa pembuatan website, jasa buat web, software house padang, jasa aplikasi web, pembuatan website profesional, jasa skripsi it, website company profile, kodaidev studio" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://core.kodaidev.my.id/" />
        <meta name="google-site-verification" content="1w46UZ4k3u1yYXtLl6g3TTdiEKQb6aKWUkWd8bFvviE" />

        <!-- Favicon & Brand Icons (Google Search Compliant) -->
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="icon" type="image/png" sizes="192x192" href="/icon-192.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />

        <!-- Open Graph -->
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://core.kodaidev.my.id/" />
        <meta property="og:title" content="Kodai.dev Studio — Jasa Pembuatan Website &amp; Software House" />
        <meta property="og:description" content="Layanan jasa pembuatan website profesional, toko online e-commerce, sistem informasi kustom, dan tugas akhir IT berkualitas tinggi." />
        <meta property="og:locale" content="id_ID" />

        <!-- Fonts -->
        <link rel="preconnect" href="https://fonts.bunny.net">
        <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />

        <!-- Scripts -->
        @routes
        @viteReactRefresh
        @vite(['resources/js/app.jsx', "resources/js/Pages/{$page['component']}.jsx"])
        @inertiaHead
    </head>
    <body class="font-sans antialiased">
        @inertia
    </body>
</html>
