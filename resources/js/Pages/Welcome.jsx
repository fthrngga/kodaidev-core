import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth, laravelVersion, phpVersion }) {
    const waLink = "https://wa.me/6289636925505?text=Halo%20Kodai%20Dev,%20saya%20ingin%20konsultasi%20mengenai%20pembuatan%20website%20dan%20sistem";

    const schemaJson = {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "name": "KodaiDev Studio",
        "alternateName": "Kodai.dev Systems Studio",
        "url": "https://core.kodaidev.my.id/",
        "logo": "https://core.kodaidev.my.id/favicon.ico",
        "description": "Studio jasa pembuatan website profesional, toko online e-commerce 3D, aplikasi web kustom, integrasi AI, serta bimbingan skripsi dan tugas akhir IT.",
        "telephone": "+6289636925505",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "Padang",
            "addressRegion": "Sumatera Barat",
            "addressCountry": "ID"
        },
        "priceRange": "$$",
        "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Layanan Pembuatan Website & Sistem KodaiDev",
            "itemListElement": [
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Jasa Pembuatan Website Company Profile & Bisnis",
                        "description": "Pembuatan website company profile modern, responsif mobile, ultra cepat, dan SEO-ready untuk bisnis dan UMKM."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Jasa Pembuatan E-Commerce & Toko Online 3D",
                        "description": "Toko online interaktif dengan showcase 3D Three.js, kasir POS, dan manajemen stok terintegrasi."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Jasa Pembuatan Aplikasi Web Kustom & SaaS",
                        "description": "Pengembangan sistem informasi web berbasis Laravel, React, FastAPI, dan PostgreSQL/MySQL."
                    }
                },
                {
                    "@type": "Offer",
                    "itemOffered": {
                        "@type": "Service",
                        "name": "Bimbingan & Pengerjaan Skripsi / Tugas Akhir IT",
                        "description": "Pengerjaan sistem tugas akhir IT lengkap dengan ERD, UML, simulasi sidang, dan garansi revisi."
                    }
                }
            ]
        }
    };

    return (
        <>
            <Head>
                <title>KodaiDev Studio — Layanan Pembuatan Website Profesional &amp; Sistem Web Kustom</title>
                <meta name="description" content="Jasa pembuatan website profesional, company profile, e-commerce 3D, aplikasi web kustom (Laravel &amp; React), serta bimbingan skripsi IT. Cepat, aman, SEO-ready, dan bergaransi." />
                <meta name="keywords" content="jasa pembuatan website, jasa buat web padang, jasa bikin website murah indonesia, software house padang, jasa aplikasi web, jasa buat skripsi it, website company profile, buat web e commerce, kodaidev studio" />
                <meta name="robots" content="index, follow" />
                <link rel="canonical" href="https://core.kodaidev.my.id/" />
                <meta name="google-site-verification" content="1w46UZ4k3u1yYXtLl6g3TTdiEKQb6aKWUkWd8bFvviE" />

                {/* Open Graph */}
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://core.kodaidev.my.id/" />
                <meta property="og:title" content="KodaiDev Studio — Jasa Pembuatan Website Profesional &amp; Software House" />
                <meta property="og:description" content="Bangun website dan aplikasi web Anda dengan standar arsitektur terbaik. Layanan pembuatan website bisnis, e-commerce, custom SaaS, dan skripsi IT." />
                <meta property="og:site_name" content="KodaiDev Studio" />
                <meta property="og:locale" content="id_ID" />

                {/* Twitter */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="KodaiDev Studio — Layanan Pembuatan Website &amp; Sistem Web" />
                <meta name="twitter:description" content="Layanan pembuatan website profesional, e-commerce 3D, aplikasi web kustom, dan tugas akhir IT berkualitas tinggi." />

                {/* Structured Data */}
                <script type="application/ld+json">
                    {JSON.stringify(schemaJson)}
                </script>
            </Head>

            <div className="min-h-screen bg-paper text-true-black selection:bg-acid-green selection:text-true-black flex flex-col font-sans">
                
                {/* Top System Ticker */}
                <div className="border-b-[1px] border-black bg-true-black py-2 px-4 text-center font-mono text-[11px] text-paper uppercase tracking-widest overflow-hidden">
                    <span className="text-acid-green font-bold">● STUDIO OPEN</span> : LAYANAN PEMBUATAN WEBSITE • SISTEM INFORMASI KUSTOM • E-COMMERCE 3D • SKRIPSI IT BERGARANSI • CLOUD HOSTING
                </div>

                {/* Header/Nav */}
                <header className="border-b-[1px] border-black bg-paper p-5 sticky top-0 z-50">
                    <div className="mx-auto flex max-w-7xl items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="h-8 w-8 border-[1px] border-black bg-acid-green shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center font-mono font-black text-true-black">
                                K
                            </div>
                            <div>
                                <h1 className="text-xl font-black uppercase tracking-wider text-true-black leading-none">
                                    Kodai<span className="text-electric-blue">.dev</span>
                                </h1>
                                <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-600 font-bold block pt-1">
                                    Web &amp; Software Studio
                                </span>
                            </div>
                        </div>

                        {/* Desktop Nav */}
                        <nav className="hidden md:flex items-center gap-6 font-mono text-xs font-bold uppercase tracking-widest">
                            <a href="#layanan" className="hover:underline underline-offset-4">Layanan Web</a>
                            <a href="#showcase" className="hover:underline underline-offset-4">Bukti Karya Live</a>
                            <a href="#blueprint" className="hover:underline underline-offset-4">Alur Kerja</a>
                            <a 
                                href="https://kodaidev.my.id" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="text-electric-blue hover:underline underline-offset-4 flex items-center gap-1"
                            >
                                Cloud PaaS ↗
                            </a>
                            <div className="h-4 w-[1px] bg-black"></div>
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="border-[1px] border-black bg-acid-green px-4 py-2 text-true-black shadow-harsh transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                                >
                                    Portal Dashboard →
                                </Link>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <Link
                                        href={route('login')}
                                        className="border-[1px] border-black bg-white px-4 py-2 transition-all hover:bg-true-black hover:text-paper shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                                    >
                                        Log in
                                    </Link>
                                    <Link
                                        href={route('register')}
                                        className="border-[1px] border-black bg-acid-green px-4 py-2 text-true-black shadow-harsh transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                                    >
                                        Daftar Klien
                                    </Link>
                                </div>
                            )}
                        </nav>

                        {/* Mobile Auth Button */}
                        <div className="flex md:hidden items-center gap-2 font-mono text-xs font-bold uppercase">
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="border-[1px] border-black bg-acid-green px-3 py-1.5 text-true-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                                >
                                    Portal
                                </Link>
                            ) : (
                                <Link
                                    href={route('login')}
                                    className="border-[1px] border-black bg-acid-green px-3 py-1.5 text-true-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                                >
                                    Log in
                                </Link>
                            )}
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <main className="mx-auto max-w-7xl flex-grow px-4 py-12 md:py-20 w-full lg:px-8">
                    
                    {/* Hero Big Box */}
                    <div className="border-[1px] border-black bg-white p-6 sm:p-10 lg:p-16 shadow-harsh relative overflow-hidden mb-16">
                        <div className="inline-block border-[1px] border-black bg-acid-green px-3 py-1 font-mono text-xs font-black uppercase tracking-widest text-true-black mb-6">
                            Layanan Pembuatan Website &amp; Software House Profesional
                        </div>

                        <h2 className="mb-6 text-4xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tight text-true-black leading-[0.95]">
                            BANGUN WEBSITE <br />
                            <span className="bg-electric-blue text-paper px-2 inline-block my-1">BERKINERJA TINGGI</span> <br />
                            UNTUK BISNIS &amp; STUDI.
                        </h2>

                        <p className="max-w-2xl font-mono text-sm sm:text-base text-zinc-700 leading-relaxed mb-10">
                            Kami merancang dan membangun <strong className="text-black">Website Company Profile</strong>, <strong className="text-black">Toko Online (E-Commerce 3D)</strong>, <strong className="text-black">Sistem Informasi Kustom</strong>, serta pendampingan <strong className="text-black">Skripsi &amp; Tugas Akhir IT</strong>. Kode bersih, desain modern anti-template, waktu muat di bawah 1 detik, dan terpasang langsung di server cloud AWS dengan HTTPS.
                        </p>
                        
                        <div className="flex flex-wrap items-center gap-4">
                            <a
                                href={waLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="border-[1px] border-black bg-acid-green px-6 sm:px-8 py-4 font-mono text-sm sm:text-base font-black uppercase tracking-widest text-true-black shadow-harsh transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            >
                                Konsultasi Website (WA) ↗
                            </a>
                            <a
                                href="#showcase"
                                className="border-[1px] border-black bg-paper px-6 sm:px-8 py-4 font-mono text-sm sm:text-base font-black uppercase tracking-widest text-true-black shadow-harsh transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                            >
                                Lihat Bukti Karya Nyata ↓
                            </a>
                            {auth.user ? (
                                <Link
                                    href={route('dashboard')}
                                    className="border-[1px] border-black bg-true-black px-6 sm:px-8 py-4 font-mono text-sm sm:text-base font-black uppercase tracking-widest text-paper shadow-harsh transition-all hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                                >
                                    Portal Klien →
                                </Link>
                            ) : null}
                        </div>

                        {/* Keunggulan Cepat Ticker */}
                        <div className="mt-12 pt-8 border-t border-zinc-200 grid grid-cols-2 sm:grid-cols-4 gap-4 font-mono text-xs">
                            <div>
                                <span className="font-bold block text-electric-blue text-sm">⚡ &lt;1 Detik</span>
                                <span className="text-zinc-600">Ultra-fast page speed</span>
                            </div>
                            <div>
                                <span className="font-bold block text-electric-blue text-sm">🔒 SSL &amp; Cloud AWS</span>
                                <span className="text-zinc-600">Hosting aman &amp; stabil</span>
                            </div>
                            <div>
                                <span className="font-bold block text-electric-blue text-sm">🎯 SEO Optimal</span>
                                <span className="text-zinc-600">Mudah terindeks Google</span>
                            </div>
                            <div>
                                <span className="font-bold block text-electric-blue text-sm">📱 100% Mobile Ready</span>
                                <span className="text-zinc-600">Sempurna di semua HP</span>
                            </div>
                        </div>
                    </div>

                    {/* Services Section */}
                    <section id="layanan" className="mb-20">
                        <div className="flex items-center justify-between mb-8 pb-4 border-b-[1px] border-black">
                            <span className="font-mono text-xs font-black uppercase tracking-widest text-electric-blue">
                                // 01. LAYANAN PEMBUATAN WEBSITE &amp; SISTEM
                            </span>
                            <span className="font-mono text-xs text-zinc-500">STANDAR INDUSTRI &amp; AKADEMIK</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                            
                            {/* Card 1: Website Company Profile */}
                            <div className="md:col-span-6 border-[1px] border-black bg-white p-8 shadow-harsh flex flex-col justify-between">
                                <div>
                                    <span className="border-[1px] border-black bg-acid-green px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-true-black inline-block mb-4">
                                        Paket Populer
                                    </span>
                                    <h3 className="text-2xl font-black uppercase tracking-tight text-true-black mb-3">
                                        Website Company Profile &amp; UMKM
                                    </h3>
                                    <p className="font-mono text-sm text-zinc-700 leading-relaxed mb-6">
                                        Bangun reputasi profesional bisnis Anda di internet. Desain orisinal tanpa template murahan, integrasi tombol WhatsApp, formulir kontak terenkripsi, galeri produk, serta optimasi SEO on-page agar bisnis Anda cepat ditemukan pelanggan di pencarian Google.
                                    </p>
                                </div>
                                <div className="space-y-2 pt-4 border-t border-zinc-100 font-mono text-xs">
                                    <div className="flex items-center gap-2">✔ <span>Desain responsif &amp; modern</span></div>
                                    <div className="flex items-center gap-2">✔ <span>Domain .com / .my.id &amp; SSL aktif</span></div>
                                    <div className="flex items-center gap-2">✔ <span>Integrasi Google Maps &amp; WhatsApp Chat</span></div>
                                </div>
                            </div>

                            {/* Card 2: E-Commerce & Toko Online 3D */}
                            <div className="md:col-span-6 border-[1px] border-black bg-white p-8 shadow-harsh flex flex-col justify-between">
                                <div>
                                    <span className="border-[1px] border-black bg-electric-blue text-paper px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-wider inline-block mb-4">
                                        Teknologi Terdepan
                                    </span>
                                    <h3 className="text-2xl font-black uppercase tracking-tight text-true-black mb-3">
                                        Toko Online (E-Commerce 3D &amp; POS Kasir)
                                    </h3>
                                    <p className="font-mono text-sm text-zinc-700 leading-relaxed mb-6">
                                        Platform penjualan online lengkap dengan etalase interaktif Three.js 3D (produk bisa diputar 360° di browser), sistem kasir toko fisik (POS), manajemen restock stok gudang, dan kalkulator cicilan otomatis seperti pada implementasi Toko Haji kami.
                                    </p>
                                </div>
                                <div className="space-y-2 pt-4 border-t border-zinc-100 font-mono text-xs">
                                    <div className="flex items-center gap-2">✔ <span>Visualisasi 3D WebGL Three.js</span></div>
                                    <div className="flex items-center gap-2">✔ <span>Manajemen inventori &amp; kasir POS</span></div>
                                    <div className="flex items-center gap-2">✔ <span>Laporan transaksi &amp; cetak invoice</span></div>
                                </div>
                            </div>

                            {/* Card 3: Custom Web & Backend SaaS */}
                            <div className="md:col-span-6 border-[1px] border-black bg-electric-blue p-8 shadow-harsh text-paper flex flex-col justify-between">
                                <div>
                                    <span className="border-[1px] border-black bg-paper text-true-black px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-wider inline-block mb-4">
                                        Skalabilitas Enterprise
                                    </span>
                                    <h3 className="text-2xl font-black uppercase tracking-tight mb-3">
                                        Sistem Informasi &amp; Aplikasi SaaS
                                    </h3>
                                    <p className="font-mono text-sm text-paper/90 leading-relaxed mb-6">
                                        Kembangkan sistem operasional khusus untuk perusahaan Anda: ERP mini, CRM, platform absensi, sistem logistik, atau portal pelanggan terisolasi. Dibangun di atas Laravel 11, React, PostgreSQL/MySQL berkinerja tinggi dengan keamanan standar industri.
                                    </p>
                                </div>
                                <div className="font-mono text-xs space-y-1 text-paper/85">
                                    <div>[ LARAVEL 11 • REACT 19 • INERTIA V2 • POSTGRESQL • MYSQL ]</div>
                                </div>
                            </div>

                            {/* Card 4: Academic Excellence (Skripsi IT) */}
                            <div className="md:col-span-6 border-[1px] border-black bg-white p-8 shadow-harsh flex flex-col justify-between">
                                <div>
                                    <span className="border-[1px] border-black bg-safety-orange text-paper px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-wider inline-block mb-4">
                                        Bimbingan Akademik
                                    </span>
                                    <h3 className="text-2xl font-black uppercase tracking-tight text-true-black mb-3">
                                        Skripsi &amp; Tugas Akhir IT (Academic Excellence)
                                    </h3>
                                    <p className="font-mono text-sm text-zinc-700 leading-relaxed mb-6">
                                        Pendampingan pengerjaan sistem Tugas Akhir mahasiswa IT dengan standar dokumentasi terlengkap: ERD, UML (Use Case, Activity, Sequence, Class Diagram), Flowchart sistem, arsitektur database, serta simulasi sidang agar Anda lulus dengan nilai A.
                                    </p>
                                </div>
                                <div className="space-y-2 pt-4 border-t border-zinc-100 font-mono text-xs">
                                    <div className="flex items-center gap-2">✔ <span>Clean code &amp; penjelasan baris demi baris</span></div>
                                    <div className="flex items-center gap-2">✔ <span>Dokumentasi bab metodologi &amp; arsitektur</span></div>
                                    <div className="flex items-center gap-2">✔ <span>Garansi revisi dosen pembimbing</span></div>
                                </div>
                            </div>

                        </div>
                    </section>

                    {/* Live Showcase Section */}
                    <section id="showcase" className="mb-20">
                        <div className="flex items-center justify-between mb-8 pb-4 border-b-[1px] border-black">
                            <span className="font-mono text-xs font-black uppercase tracking-widest text-electric-blue">
                                // 02. BUKTI KARYA NYATA — SISTEM HIDUP DI AWS
                            </span>
                            <span className="font-mono text-xs text-zinc-500">LIVE &amp; BISA DIUJI LANGSUNG</span>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                            {/* App 1: Transkripin */}
                            <div className="border-[1px] border-black bg-white p-6 shadow-harsh flex flex-col justify-between group hover:-translate-y-1 transition-transform">
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 border border-emerald-300">
                                            ● LIVE SYSTEM
                                        </span>
                                        <span className="font-mono text-[10px] text-zinc-400">SPEECH-TO-TEXT</span>
                                    </div>
                                    <h4 className="font-black uppercase tracking-tight text-lg mb-2">Transkripin</h4>
                                    <p className="font-mono text-xs text-zinc-600 leading-relaxed mb-4">
                                        Engine transkripsi suara ke teks bahasa Indonesia via Faster-Whisper AI &amp; FFmpeg DSP. Ekspor ke Word .docx langsung.
                                    </p>
                                </div>
                                <a 
                                    href="https://transkripin.kodaidev.my.id" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="border-[1px] border-black bg-acid-green py-2 px-3 text-center font-mono text-xs font-black uppercase tracking-wider block hover:bg-black hover:text-white transition-colors"
                                >
                                    Buka Transkripin ↗
                                </a>
                            </div>

                            {/* App 2: Toko Haji 3D */}
                            <div className="border-[1px] border-black bg-white p-6 shadow-harsh flex flex-col justify-between group hover:-translate-y-1 transition-transform">
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 border border-emerald-300">
                                            ● LIVE SYSTEM
                                        </span>
                                        <span className="font-mono text-[10px] text-zinc-400">3D E-COMMERCE</span>
                                    </div>
                                    <h4 className="font-black uppercase tracking-tight text-lg mb-2">Toko Haji 3D</h4>
                                    <p className="font-mono text-xs text-zinc-600 leading-relaxed mb-4">
                                        E-Commerce ritel elektronik dengan etalase 3D Three.js interaktif, sistem kasir POS, dan pelacakan cicilan pelanggan.
                                    </p>
                                </div>
                                <a 
                                    href="https://e-commerce.kodaidev.my.id" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="border-[1px] border-black bg-acid-green py-2 px-3 text-center font-mono text-xs font-black uppercase tracking-wider block hover:bg-black hover:text-white transition-colors"
                                >
                                    Buka Toko Haji ↗
                                </a>
                            </div>

                            {/* App 3: PitVision AI */}
                            <div className="border-[1px] border-black bg-white p-6 shadow-harsh flex flex-col justify-between group hover:-translate-y-1 transition-transform">
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-emerald-100 text-emerald-800 border border-emerald-300">
                                            ● LIVE SYSTEM
                                        </span>
                                        <span className="font-mono text-[10px] text-zinc-400">COMPUTER VISION</span>
                                    </div>
                                    <h4 className="font-black uppercase tracking-tight text-lg mb-2">PitVision AI</h4>
                                    <p className="font-mono text-xs text-zinc-600 leading-relaxed mb-4">
                                        Deteksi lubang jalan otomatis berbasis Deep Learning YOLOv8 &amp; estimasi luas cm² berkecepatan 30 FPS.
                                    </p>
                                </div>
                                <a 
                                    href="https://pitvision.kodaidev.my.id" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="border-[1px] border-black bg-acid-green py-2 px-3 text-center font-mono text-xs font-black uppercase tracking-wider block hover:bg-black hover:text-white transition-colors"
                                >
                                    Buka PitVision ↗
                                </a>
                            </div>

                            {/* App 4: Portofolio Lengkap */}
                            <div className="border-[1px] border-black bg-true-black text-paper p-6 shadow-harsh flex flex-col justify-between group hover:-translate-y-1 transition-transform">
                                <div>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 bg-acid-green text-true-black">
                                            ● MASTER ARCHIVE
                                        </span>
                                        <span className="font-mono text-[10px] text-zinc-400">PORTOFOLIO</span>
                                    </div>
                                    <h4 className="font-black uppercase tracking-tight text-lg mb-2 text-paper">Portofolio Lengkap</h4>
                                    <p className="font-mono text-xs text-paper/80 leading-relaxed mb-4">
                                        Telusuri rekam jejak arsitektur sistem, kode sumber GitHub, dan detail spesifikasi infrastruktur server kami.
                                    </p>
                                </div>
                                <a 
                                    href="https://porto.kodaidev.my.id" 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="border-[1px] border-black bg-paper text-true-black py-2 px-3 text-center font-mono text-xs font-black uppercase tracking-wider block hover:bg-acid-green transition-colors"
                                >
                                    Buka Portofolio ↗
                                </a>
                            </div>

                        </div>
                    </section>

                    {/* Execution Blueprint Section */}
                    <section id="blueprint" className="mb-20">
                        <div className="flex items-center justify-between mb-8 pb-4 border-b-[1px] border-black">
                            <span className="font-mono text-xs font-black uppercase tracking-widest text-electric-blue">
                                // 03. ALUR KERJA TERSTRUKTUR
                            </span>
                            <span className="font-mono text-xs text-zinc-500">4 TAHAP MENUJU WEBSITE LIVE</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            
                            <div className="border-[1px] border-black bg-white p-6 shadow-harsh">
                                <span className="font-mono text-3xl font-black text-electric-blue block mb-3">01</span>
                                <h4 className="font-black uppercase tracking-wider text-sm mb-2">Konsultasi Bebas Biaya</h4>
                                <p className="font-mono text-xs text-zinc-600 leading-relaxed">
                                    Diskusi mendalam via WhatsApp untuk memahami kebutuhan bisnis Anda, konsep visual, dan fitur yang ingin dihadirkan.
                                </p>
                            </div>

                            <div className="border-[1px] border-black bg-white p-6 shadow-harsh">
                                <span className="font-mono text-3xl font-black text-electric-blue block mb-3">02</span>
                                <h4 className="font-black uppercase tracking-wider text-sm mb-2">Blueprint &amp; Desain</h4>
                                <p className="font-mono text-xs text-zinc-600 leading-relaxed">
                                    Penyusunan arsitektur sistem, struktur database (ERD), dan mockup antarmuka yang modern serta ramah pengguna.
                                </p>
                            </div>

                            <div className="border-[1px] border-black bg-white p-6 shadow-harsh">
                                <span className="font-mono text-3xl font-black text-electric-blue block mb-3">03</span>
                                <h4 className="font-black uppercase tracking-wider text-sm mb-2">Pengembangan &amp; Koding</h4>
                                <p className="font-mono text-xs text-zinc-600 leading-relaxed">
                                    Penulisan kode bersih berstandar tinggi. Anda dapat memantau status pengerjaan secara langsung melalui portal klien ini.
                                </p>
                            </div>

                            <div className="border-[1px] border-black bg-white p-6 shadow-harsh">
                                <span className="font-mono text-3xl font-black text-electric-blue block mb-3">04</span>
                                <h4 className="font-black uppercase tracking-wider text-sm mb-2">Peluncuran &amp; Garansi</h4>
                                <p className="font-mono text-xs text-zinc-600 leading-relaxed">
                                    Website di-deploy langsung ke cloud AWS dengan SSL HTTPS aktif, diserahkan source code penuh, dan didampingi purna jual.
                                </p>
                            </div>

                        </div>
                    </section>

                    {/* CTA Section */}
                    <div className="border-[1px] border-black bg-true-black p-8 sm:p-14 shadow-harsh text-center text-paper">
                        <span className="font-mono text-xs text-acid-green uppercase tracking-widest font-bold block mb-4">
                            [ MULAI PROYEK WEBSITE ANDA ]
                        </span>
                        <h3 className="text-3xl sm:text-5xl font-black uppercase tracking-tight mb-6">
                            SIAP MEMBANGUN WEBSITE <br />
                            DENGAN ARSITEKTUR KELAS DUNIA?
                        </h3>
                        <p className="max-w-xl mx-auto font-mono text-sm text-paper/80 mb-8 leading-relaxed">
                            Jangan biarkan bisnis Anda tertinggal tanpa identitas digital yang profesional. Konsultasikan kebutuhan website Anda bersama KodaiDev Studio sekarang.
                        </p>
                        <a
                            href={waLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-block border-[1px] border-black bg-acid-green px-8 py-4 font-mono text-base font-black uppercase tracking-widest text-true-black shadow-[4px_4px_0px_0px_rgba(255,255,255,1)] transition-all hover:translate-x-[2px] hover:translate-y-[2px]"
                        >
                            Hubungi via WhatsApp (Konsultasi Langsung) ↗
                        </a>
                    </div>

                </main>

                {/* Footer */}
                <footer className="border-t-[1px] border-black bg-paper py-8 text-center font-mono text-xs text-zinc-600">
                    <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div>
                            © 2026 KODAI.DEV STUDIO • LAYANAN PEMBUATAN WEBSITE &amp; REKAYASA SISTEM
                        </div>
                        <div>
                            Mencari Platform Deploy Otomatis?{' '}
                            <a href="https://kodaidev.my.id" target="_blank" rel="noopener noreferrer" className="text-electric-blue font-bold hover:underline">
                                Kunjungi kodaidev.my.id ↗
                            </a>
                        </div>
                    </div>
                </footer>

            </div>
        </>
    );
}
