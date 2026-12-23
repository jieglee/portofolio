// Localized copy for the Wavy case study page (modules/projects/wavy/WavyCaseStudy.tsx).
// Every feature and technology listed here is verified against the three Wavy repositories.

export type WavyLocale = "en" | "id";

type Item = { title: string; desc: string };

export interface WavyContent {
    tagline: string;
    meta: { label: string; value: string }[];
    sections: {
        intro: string;
        overview: string;
        concept: string;
        architecture: string;
        mobile: string;
        web: string;
        backend: string;
        stack: string;
        gallery: string;
        source: string;
    };
    intro: {
        heading: string;
        paragraphs: string[];
        badge: string;
        teamHeading: string;
        teamRole: string;
    };
    overview: { heading: string; lead: string; components: Item[]; inspiration: string };
    concept: { heading: string; lead: string; roles: Item[]; rbacHeading: string; rbac: string[] };
    architecture: {
        heading: string;
        lead: string;
        clients: string;
        api: string;
        services: string;
        serviceNotes: Record<string, string>;
        notes: string[];
    };
    mobile: { heading: string; lead: string; customer: string; staff: string; customerFeatures: Item[]; staffFeatures: Item[] };
    web: { heading: string; lead: string; customerTitle: string; customerLead: string; customer: Item[]; backstageTitle: string; backstageLead: string; backstage: Item[] };
    backend: { heading: string; lead: string; features: Item[]; flowHeading: string; flowLead: string; flow: Item[] };
    stack: { heading: string; lead: string; groups: Record<"web" | "mobile" | "backend" | "services", string>; desc: Record<string, string> };
    gallery: { heading: string; lead: string; caption: string; hint: string };
    source: { heading: string; lead: string; repos: Item[]; open: string };
    closing: { heading: string; body: string; quote: string };
}

const en: WavyContent = {
    tagline: "One platform for every concert ticket, from the box office to the gate.",
    meta: [
        { label: "Project Type", value: "Full-Stack Web & Mobile Application" },
        { label: "Category", value: "Software Engineering" },
        { label: "Context", value: "School Exam Project · Grade XII, Semester 5" },
        { label: "Team", value: "2 Developers" },
    ],
    sections: {
        intro: "Introduction",
        overview: "Overview",
        concept: "Concept",
        architecture: "Architecture",
        mobile: "Mobile App",
        web: "Web App",
        backend: "Backend",
        stack: "Tech Stack",
        gallery: "Showcase",
        source: "Source Code",
    },
    intro: {
        heading: "A concert ticketing platform, built end to end",
        paragraphs: [
            "Wavy was developed as a school exam project at SMK Taruna Bhakti, Software Engineering (RPL) program, Grade XII Semester 5.",
            "The project was built collaboratively by a team of two, designing and developing a concert ticketing platform that runs on both the web and mobile.",
            "Wavy delivers an integrated ticketing flow: Event Organizers (EO) manage their events, customers buy tickets, and on concert day every ticket is validated at the gate with a QR Code.",
        ],
        badge: "SMK Taruna Bhakti · RPL",
        teamHeading: "The Team",
        teamRole: "Full-Stack Developer",
    },
    overview: {
        heading: "Three components, one platform",
        lead: "Wavy is a full-stack concert ticketing platform designed to manage the entire concert ticketing process. It consists of three main components:",
        components: [
            { title: "Web Application", desc: "Customer storefront plus the Backstage dashboard for event organizers and administrators." },
            { title: "Mobile Application", desc: "Customer app for purchasing and managing tickets, alongside staff functionality for gate validation." },
            { title: "Backend API", desc: "Centralized REST API that connects the web and mobile applications." },
        ],
        inspiration:
            "Wavy was inspired by the user experience of Indonesian concert ticketing platforms, particularly LOKET, while maintaining its own visual identity and branding.",
    },
    concept: {
        heading: "Four roles, each with its own space",
        lead: "The whole system revolves around four roles. Each role has its own entry point and only sees the features it is allowed to use.",
        roles: [
            { title: "Customer", desc: "Browses concerts, purchases tickets, completes payments, and accesses digital QR tickets." },
            { title: "Event Organizer", desc: "Registers, then manages events, ticket categories, venues, sales, and staff through Backstage." },
            { title: "Admin", desc: "Manages the platform, verifies event organizers, and oversees platform activities." },
            { title: "Staff", desc: "Validates concert tickets through QR scanning, including offline scanning capabilities." },
        ],
        rbacHeading: "Role-based access control",
        rbac: [
            "Every login issues a JWT that carries the token type (customer, backstage, or staff) and, for Backstage, the role (admin or organizer).",
            "Route groups on the API are guarded by dedicated Hono middleware: customer routes, Backstage routes, admin-only routes, and staff routes each verify the token before the request reaches the business logic.",
            "Event organizers must be verified by an admin first: unverified, rejected, or suspended organizers are blocked from Backstage.",
            "Staff accounts are scoped to the events they are assigned to, so a scanner can only validate tickets for its own event.",
        ],
    },
    architecture: {
        heading: "One API behind every screen",
        lead: "The web and mobile apps never talk to the database or third-party services directly. Both go through the same REST API, which owns all business logic and every integration.",
        clients: "Clients",
        api: "REST API",
        services: "Data & Services",
        serviceNotes: {
            postgres: "Primary database",
            cloudinary: "Image hosting",
            midtrans: "Payments",
            smtp: "Email OTP & notifications",
            google: "Social sign-in",
        },
        notes: [
            "A single source of truth: prices, quotas, orders, and ticket status are computed once on the server, so web and mobile always agree.",
            "Secrets such as the Midtrans server key, Cloudinary credentials, and the ticket signing key stay on the server and never ship to a client.",
            "New clients (like the staff scanner) plug into the same API without duplicating logic.",
        ],
    },
    mobile: {
        heading: "Mobile app with Expo & React Native",
        lead: "The mobile app serves two audiences in one codebase: customers who buy and carry their tickets, and gate staff who scan them on concert day.",
        customer: "For customers",
        staff: "For staff",
        customerFeatures: [
            { title: "Authentication", desc: "Sign in with Email OTP or Google Sign-In." },
            { title: "Onboarding", desc: "Introductory screens for first-time users." },
            { title: "Home & Catalog", desc: "Browse and discover upcoming concerts." },
            { title: "Event Details", desc: "Concert information, line-up, and ticket categories." },
            { title: "Checkout & Payment", desc: "Order tickets and pay through Midtrans." },
            { title: "Digital QR Ticket", desc: "Every ticket is a signed QR Code on the phone." },
            { title: "Ticket Transfer", desc: "Send a ticket to another person." },
            { title: "Order History", desc: "Track every order and its payment status." },
            { title: "Profile & Settings", desc: "Manage account details and preferences." },
        ],
        staffFeatures: [
            { title: "Staff Mode", desc: "A dedicated staff login and interface for gate duty." },
            { title: "QR Ticket Scanning", desc: "Scan tickets with the camera via Expo Camera." },
            { title: "Offline Validation", desc: "Verify ticket signatures on-device without internet, backed by Expo SQLite." },
            { title: "Synchronization", desc: "Check-ins sync back to the server once the connection returns." },
        ],
    },
    web: {
        heading: "Web app with Next.js",
        lead: "The web application is split into two experiences: a public storefront for fans and Backstage, the operational dashboard for organizers and admins.",
        customerTitle: "Customer Website",
        customerLead: "Where fans discover concerts and buy tickets.",
        customer: [
            { title: "Landing Page", desc: "Highlights featured concerts and the Wavy brand." },
            { title: "Concert Catalog", desc: "Browse and search all available concerts." },
            { title: "Concert Details", desc: "Event info, line-up, schedule, and venue." },
            { title: "3D Venue Selection", desc: "An interactive 3D venue built with Three.js and React Three Fiber." },
            { title: "Ticket Categories", desc: "Choose a category with live prices and availability." },
            { title: "Checkout", desc: "Fill in ticket holder details and pay." },
            { title: "Account & Tickets", desc: "Manage orders, tickets, and account settings." },
        ],
        backstageTitle: "Backstage Dashboard",
        backstageLead: "Where organizers and admins run the platform.",
        backstage: [
            { title: "Event Management", desc: "Create and manage events end to end." },
            { title: "Ticket Categories", desc: "Define categories, prices, and quotas." },
            { title: "Venue & Seats", desc: "Configure the venue and seat map." },
            { title: "Sales Monitoring", desc: "Follow sales and transactions per event." },
            { title: "Refunds", desc: "Process refund requests." },
            { title: "Staff Management", desc: "Assign gate staff to events." },
            { title: "Visitors", desc: "Visitor stats: tickets issued, owners, and check-ins." },
            { title: "Admin Dashboard", desc: "Oversee users, orders, and platform activity." },
            { title: "EO Verification", desc: "Admins review and verify event organizers." },
        ],
    },
    backend: {
        heading: "Backend with Hono & Bun",
        lead: "The backend is a REST API built with Hono running on the Bun runtime, backed by PostgreSQL on Neon. It handles authentication, payments, ticket issuance, and every integration.",
        features: [
            { title: "REST API", desc: "Modular Hono routes with Zod request validation." },
            { title: "Bun Runtime", desc: "Fast JavaScript runtime for the server and tests." },
            { title: "PostgreSQL (Neon)", desc: "Serverless Postgres over SSL as the primary database." },
            { title: "Auth & Authorization", desc: "JWT sessions with role-based middleware." },
            { title: "Email OTP & Google OAuth", desc: "Passwordless OTP via SMTP and Google sign-in." },
            { title: "Midtrans Payments", desc: "Snap and Core API integration for checkout." },
            { title: "Payment Webhook", desc: "Midtrans notifications confirm orders automatically." },
            { title: "Ed25519 QR Tickets", desc: "Each ticket QR is a token signed with Ed25519." },
            { title: "Offline Verification", desc: "A public key endpoint lets staff verify QR codes offline." },
            { title: "Cloudinary Uploads", desc: "Event posters and images are uploaded to Cloudinary." },
            { title: "Excel Reports", desc: "Sales reports exported to Excel with ExcelJS." },
            { title: "Email & WhatsApp", desc: "Order and reminder notifications on both channels." },
        ],
        flowHeading: "From checkout to the gate",
        flowLead: "How the backend ties the web, mobile, and external services together in a single ticket's lifecycle.",
        flow: [
            { title: "Checkout", desc: "The customer places an order on the web or mobile app." },
            { title: "Payment", desc: "The API creates a Midtrans transaction and the customer pays." },
            { title: "Webhook", desc: "Midtrans notifies the API, which marks the order as paid." },
            { title: "Ticket issued", desc: "Each ticket gets a code and an Ed25519-signed QR." },
            { title: "Notified", desc: "The customer receives the order by email and WhatsApp." },
            { title: "Gate scan", desc: "Staff verify the QR signature, even offline, then sync." },
        ],
    },
    stack: {
        heading: "Technology stack",
        lead: "The tools behind each layer of Wavy and the role each one plays.",
        groups: { web: "Web Development", mobile: "Mobile Development", backend: "Backend Development", services: "Database & Services" },
        desc: {
            nextjs: "App Router framework for the storefront and Backstage.",
            react: "UI library powering the web interface.",
            nodejs: "Runtime for the Next.js build and tooling.",
            tailwind: "Utility-first styling for every page.",
            threejs: "3D rendering engine for the venue view.",
            r3f: "React renderer for Three.js scenes.",
            expo: "Framework and toolchain for the mobile app.",
            reactnative: "Native UI for iOS and Android.",
            exporouter: "File-based navigation for screens.",
            nativewind: "Tailwind-style styling in React Native.",
            reanimated: "Smooth native animations.",
            expocamera: "Camera access for QR scanning.",
            exposqlite: "Local storage for offline validation.",
            hono: "Lightweight web framework for the REST API.",
            bun: "Fast JavaScript runtime for the server.",
            postgres: "Relational database hosted on Neon.",
            midtrans: "Payment gateway for ticket checkout.",
            cloudinary: "Image upload and hosting.",
            google: "Google sign-in for customers.",
            nodemailer: "SMTP emails for OTP and notifications.",
            zod: "Schema validation for requests and forms.",
            jwt: "Stateless session tokens per role.",
            ed25519: "Digital signatures for QR tickets.",
        },
    },
    gallery: {
        heading: "Project showcase",
        lead: "Wavy across devices: the mobile onboarding and event screens, the 3D venue selection, and the customer landing page.",
        caption: "Wavy on iPhone, MacBook, and tablet",
        hint: "Click to view full size",
    },
    source: {
        heading: "Source code",
        lead: "Wavy is split into three repositories, one per component.",
        repos: [
            { title: "Web Application", desc: "Next.js storefront and Backstage dashboard." },
            { title: "Backend API", desc: "Hono + Bun REST API." },
            { title: "Mobile Application", desc: "Expo / React Native app for customers and staff." },
        ],
        open: "View repository",
    },
    closing: {
        heading: "Wrapping up",
        body: "Wavy is the result of a collaborative full-stack development effort covering web, mobile, backend, database, payment integration, and ticket validation, all working together as one platform.",
        quote: "Wavy — One platform for every concert ticket, from the box office to the gate.",
    },
};

const id: WavyContent = {
    tagline: "Satu platform untuk setiap tiket konser, dari box office sampai gerbang.",
    meta: [
        { label: "Tipe Proyek", value: "Aplikasi Web & Mobile Full-Stack" },
        { label: "Kategori", value: "Software Engineering" },
        { label: "Konteks", value: "Proyek Ujian Sekolah · Kelas XII, Semester 5" },
        { label: "Tim", value: "2 Developer" },
    ],
    sections: {
        intro: "Pengenalan",
        overview: "Gambaran Umum",
        concept: "Konsep",
        architecture: "Arsitektur",
        mobile: "Aplikasi Mobile",
        web: "Aplikasi Web",
        backend: "Backend",
        stack: "Tech Stack",
        gallery: "Showcase",
        source: "Source Code",
    },
    intro: {
        heading: "Platform tiket konser, dibangun dari ujung ke ujung",
        paragraphs: [
            "Wavy dikembangkan sebagai project ujian sekolah di SMK Taruna Bhakti, Program Keahlian Rekayasa Perangkat Lunak (RPL), Kelas XII Semester 5.",
            "Project ini dikerjakan secara berkelompok oleh dua orang sebagai bentuk kolaborasi dalam merancang dan mengembangkan platform pemesanan tiket konser berbasis web dan mobile.",
            "Wavy menghadirkan sistem pemesanan tiket konser yang terintegrasi, mulai dari pengelolaan event oleh Event Organizer (EO), pembelian tiket oleh pelanggan, hingga validasi tiket menggunakan QR Code pada hari konser.",
        ],
        badge: "SMK Taruna Bhakti · RPL",
        teamHeading: "Tim Pengembang",
        teamRole: "Full-Stack Developer",
    },
    overview: {
        heading: "Tiga komponen, satu platform",
        lead: "Wavy adalah platform tiket konser full-stack yang dirancang untuk mengelola seluruh proses penjualan tiket konser. Platform ini terdiri dari tiga komponen utama:",
        components: [
            { title: "Aplikasi Web", desc: "Storefront untuk pelanggan dan dashboard Backstage untuk event organizer serta administrator." },
            { title: "Aplikasi Mobile", desc: "Aplikasi pelanggan untuk membeli dan mengelola tiket, sekaligus fitur staff untuk validasi di gerbang." },
            { title: "Backend API", desc: "REST API terpusat yang menghubungkan aplikasi web dan mobile." },
        ],
        inspiration:
            "Wavy terinspirasi dari pengalaman pengguna platform tiket konser di Indonesia, khususnya LOKET, namun tetap memiliki identitas visual dan branding sendiri.",
    },
    concept: {
        heading: "Empat role, masing-masing dengan ruangnya sendiri",
        lead: "Seluruh sistem dibangun di sekitar empat role. Setiap role punya pintu masuk sendiri dan hanya melihat fitur yang boleh ia gunakan.",
        roles: [
            { title: "Customer", desc: "Menjelajahi konser, membeli tiket, menyelesaikan pembayaran, dan mengakses tiket QR digital." },
            { title: "Event Organizer", desc: "Mendaftar, lalu mengelola event, kategori tiket, venue, penjualan, dan staff melalui Backstage." },
            { title: "Admin", desc: "Mengelola platform, memverifikasi event organizer, dan mengawasi aktivitas platform." },
            { title: "Staff", desc: "Memvalidasi tiket konser lewat pemindaian QR, termasuk saat offline." },
        ],
        rbacHeading: "Role-based access control",
        rbac: [
            "Setiap login menghasilkan JWT yang membawa tipe token (customer, backstage, atau staff) dan, untuk Backstage, role-nya (admin atau organizer).",
            "Kelompok route di API dijaga oleh middleware Hono khusus: route customer, Backstage, khusus admin, dan staff masing-masing memverifikasi token sebelum request sampai ke business logic.",
            "Event organizer harus diverifikasi admin terlebih dahulu: organizer yang belum terverifikasi, ditolak, atau ditangguhkan tidak bisa masuk ke Backstage.",
            "Akun staff dibatasi pada event tempat mereka ditugaskan, sehingga scanner hanya bisa memvalidasi tiket untuk event-nya sendiri.",
        ],
    },
    architecture: {
        heading: "Satu API di balik setiap layar",
        lead: "Aplikasi web dan mobile tidak pernah mengakses database atau layanan pihak ketiga secara langsung. Keduanya melewati REST API yang sama, yang memegang seluruh business logic dan semua integrasi.",
        clients: "Klien",
        api: "REST API",
        services: "Data & Layanan",
        serviceNotes: {
            postgres: "Database utama",
            cloudinary: "Hosting gambar",
            midtrans: "Pembayaran",
            smtp: "Email OTP & notifikasi",
            google: "Login sosial",
        },
        notes: [
            "Satu sumber kebenaran: harga, kuota, pesanan, dan status tiket dihitung sekali di server, sehingga web dan mobile selalu sinkron.",
            "Rahasia seperti server key Midtrans, kredensial Cloudinary, dan kunci tanda tangan tiket tetap di server dan tidak pernah dikirim ke klien.",
            "Klien baru (seperti scanner staff) cukup terhubung ke API yang sama tanpa menduplikasi logic.",
        ],
    },
    mobile: {
        heading: "Aplikasi mobile dengan Expo & React Native",
        lead: "Aplikasi mobile melayani dua jenis pengguna dalam satu codebase: pelanggan yang membeli dan membawa tiketnya, serta staff gerbang yang memindainya di hari konser.",
        customer: "Untuk pelanggan",
        staff: "Untuk staff",
        customerFeatures: [
            { title: "Autentikasi", desc: "Masuk dengan Email OTP atau Google Sign-In." },
            { title: "Onboarding", desc: "Layar perkenalan untuk pengguna baru." },
            { title: "Home & Katalog", desc: "Jelajahi dan temukan konser yang akan datang." },
            { title: "Detail Event", desc: "Informasi konser, line-up, dan kategori tiket." },
            { title: "Checkout & Pembayaran", desc: "Pesan tiket dan bayar melalui Midtrans." },
            { title: "Tiket QR Digital", desc: "Setiap tiket berupa QR Code bertanda tangan di ponsel." },
            { title: "Transfer Tiket", desc: "Kirim tiket ke orang lain." },
            { title: "Riwayat Pesanan", desc: "Pantau setiap pesanan dan status pembayarannya." },
            { title: "Profil & Pengaturan", desc: "Kelola data akun dan preferensi." },
        ],
        staffFeatures: [
            { title: "Mode Staff", desc: "Login dan tampilan khusus staff untuk bertugas di gerbang." },
            { title: "Scan Tiket QR", desc: "Pindai tiket dengan kamera lewat Expo Camera." },
            { title: "Validasi Offline", desc: "Verifikasi tanda tangan tiket di perangkat tanpa internet, didukung Expo SQLite." },
            { title: "Sinkronisasi", desc: "Data check-in disinkronkan ke server begitu koneksi kembali." },
        ],
    },
    web: {
        heading: "Aplikasi web dengan Next.js",
        lead: "Aplikasi web terbagi menjadi dua pengalaman: storefront publik untuk penggemar dan Backstage, dashboard operasional untuk organizer dan admin.",
        customerTitle: "Website Pelanggan",
        customerLead: "Tempat penggemar menemukan konser dan membeli tiket.",
        customer: [
            { title: "Landing Page", desc: "Menampilkan konser unggulan dan brand Wavy." },
            { title: "Katalog Konser", desc: "Jelajahi dan cari semua konser yang tersedia." },
            { title: "Detail Konser", desc: "Info event, line-up, jadwal, dan venue." },
            { title: "Pemilihan Venue 3D", desc: "Venue 3D interaktif dengan Three.js dan React Three Fiber." },
            { title: "Kategori Tiket", desc: "Pilih kategori dengan harga dan ketersediaan langsung." },
            { title: "Checkout", desc: "Isi data pemegang tiket lalu bayar." },
            { title: "Akun & Tiket", desc: "Kelola pesanan, tiket, dan pengaturan akun." },
        ],
        backstageTitle: "Dashboard Backstage",
        backstageLead: "Tempat organizer dan admin menjalankan platform.",
        backstage: [
            { title: "Manajemen Event", desc: "Buat dan kelola event dari awal sampai akhir." },
            { title: "Kategori Tiket", desc: "Atur kategori, harga, dan kuota." },
            { title: "Venue & Kursi", desc: "Konfigurasi venue dan peta kursi." },
            { title: "Monitoring Penjualan", desc: "Pantau penjualan dan transaksi per event." },
            { title: "Refund", desc: "Proses permintaan refund." },
            { title: "Manajemen Staff", desc: "Tugaskan staff gerbang ke event." },
            { title: "Pengunjung", desc: "Statistik pengunjung: tiket terbit, pemilik, dan check-in." },
            { title: "Dashboard Admin", desc: "Awasi pengguna, pesanan, dan aktivitas platform." },
            { title: "Verifikasi EO", desc: "Admin meninjau dan memverifikasi event organizer." },
        ],
    },
    backend: {
        heading: "Backend dengan Hono & Bun",
        lead: "Backend berupa REST API yang dibangun dengan Hono di atas runtime Bun, dengan PostgreSQL di Neon. Backend menangani autentikasi, pembayaran, penerbitan tiket, dan semua integrasi.",
        features: [
            { title: "REST API", desc: "Route Hono yang modular dengan validasi request Zod." },
            { title: "Runtime Bun", desc: "Runtime JavaScript yang cepat untuk server dan testing." },
            { title: "PostgreSQL (Neon)", desc: "Postgres serverless via SSL sebagai database utama." },
            { title: "Autentikasi & Otorisasi", desc: "Sesi JWT dengan middleware berbasis role." },
            { title: "Email OTP & Google OAuth", desc: "OTP tanpa password via SMTP dan login Google." },
            { title: "Pembayaran Midtrans", desc: "Integrasi Snap dan Core API untuk checkout." },
            { title: "Payment Webhook", desc: "Notifikasi Midtrans mengonfirmasi pesanan otomatis." },
            { title: "Tiket QR Ed25519", desc: "Setiap QR tiket adalah token bertanda tangan Ed25519." },
            { title: "Verifikasi Offline", desc: "Endpoint public key memungkinkan staff memverifikasi QR secara offline." },
            { title: "Upload Cloudinary", desc: "Poster dan gambar event diunggah ke Cloudinary." },
            { title: "Laporan Excel", desc: "Laporan penjualan diekspor ke Excel dengan ExcelJS." },
            { title: "Email & WhatsApp", desc: "Notifikasi pesanan dan pengingat di kedua kanal." },
        ],
        flowHeading: "Dari checkout sampai gerbang",
        flowLead: "Bagaimana backend menghubungkan web, mobile, dan layanan eksternal dalam siklus hidup satu tiket.",
        flow: [
            { title: "Checkout", desc: "Pelanggan membuat pesanan di web atau aplikasi mobile." },
            { title: "Pembayaran", desc: "API membuat transaksi Midtrans dan pelanggan membayar." },
            { title: "Webhook", desc: "Midtrans memberi notifikasi ke API, pesanan ditandai lunas." },
            { title: "Tiket terbit", desc: "Setiap tiket mendapat kode dan QR bertanda tangan Ed25519." },
            { title: "Notifikasi", desc: "Pelanggan menerima pesanan lewat email dan WhatsApp." },
            { title: "Scan di gerbang", desc: "Staff memverifikasi tanda tangan QR, bahkan offline, lalu sinkron." },
        ],
    },
    stack: {
        heading: "Technology stack",
        lead: "Tools di balik setiap lapisan Wavy beserta perannya masing-masing.",
        groups: { web: "Web Development", mobile: "Mobile Development", backend: "Backend Development", services: "Database & Services" },
        desc: {
            nextjs: "Framework App Router untuk storefront dan Backstage.",
            react: "Library UI untuk antarmuka web.",
            nodejs: "Runtime untuk build dan tooling Next.js.",
            tailwind: "Styling utility-first di setiap halaman.",
            threejs: "Engine rendering 3D untuk tampilan venue.",
            r3f: "Renderer React untuk scene Three.js.",
            expo: "Framework dan toolchain aplikasi mobile.",
            reactnative: "UI native untuk iOS dan Android.",
            exporouter: "Navigasi berbasis file untuk layar.",
            nativewind: "Styling ala Tailwind di React Native.",
            reanimated: "Animasi native yang halus.",
            expocamera: "Akses kamera untuk scan QR.",
            exposqlite: "Penyimpanan lokal untuk validasi offline.",
            hono: "Web framework ringan untuk REST API.",
            bun: "Runtime JavaScript cepat untuk server.",
            postgres: "Database relasional yang di-host di Neon.",
            midtrans: "Payment gateway untuk checkout tiket.",
            cloudinary: "Upload dan hosting gambar.",
            google: "Login Google untuk pelanggan.",
            nodemailer: "Email SMTP untuk OTP dan notifikasi.",
            zod: "Validasi skema untuk request dan form.",
            jwt: "Token sesi stateless per role.",
            ed25519: "Tanda tangan digital untuk tiket QR.",
        },
    },
    gallery: {
        heading: "Project showcase",
        lead: "Wavy di berbagai perangkat: layar onboarding dan event di mobile, pemilihan venue 3D, dan landing page pelanggan.",
        caption: "Wavy di iPhone, MacBook, dan tablet",
        hint: "Klik untuk melihat ukuran penuh",
    },
    source: {
        heading: "Source code",
        lead: "Wavy dipisah menjadi tiga repository, satu untuk setiap komponen.",
        repos: [
            { title: "Aplikasi Web", desc: "Storefront Next.js dan dashboard Backstage." },
            { title: "Backend API", desc: "REST API Hono + Bun." },
            { title: "Aplikasi Mobile", desc: "Aplikasi Expo / React Native untuk pelanggan dan staff." },
        ],
        open: "Lihat repository",
    },
    closing: {
        heading: "Penutup",
        body: "Wavy merupakan hasil kolaborasi pengembangan aplikasi full-stack yang mencakup web, mobile, backend, database, integrasi pembayaran, dan validasi tiket, semuanya bekerja bersama sebagai satu platform.",
        quote: "Wavy — One platform for every concert ticket, from the box office to the gate.",
    },
};

export const WAVY_CONTENT: Record<WavyLocale, WavyContent> = { en, id };

export const WAVY_TEAM = ["Anindita Amantaruna Putri Roswanto", "Jeffrey Kalsah Al Kautsar"];

export const WAVY_REPOS = [
    "https://github.com/jieglee/wavy-next",
    "https://github.com/jieffrey/wavy-backend",
    "https://github.com/jieffrey/wavy-mobile",
];
