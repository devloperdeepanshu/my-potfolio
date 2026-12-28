/**
 * ============================================================
 * SELECTED PROJECTS DATA
 * Grounded directly in actual project codebases and modules.
 * Drop real screenshots into public/images/projects/ and set
 * `image: '/images/projects/<filename>.png'` to replace the
 * interactive UI mockup preview automatically.
 * ============================================================
 */

export const PROJECT_CATEGORIES = [
  'All',
  'SaaS & Systems',
  'Ordering & Hospitality',
  'Portals & Dashboards',
];

const projects = [
  {
    slug: 'swiftdesk',
    index: '01',
    title: 'SwiftDesk',
    subtitle: 'Multi-Tenant Restaurant & Café Management SaaS',
    category: 'SaaS & Systems',
    status: 'In Active Development',
    statusTone: 'accent', // accent | neutral | muted
    role: 'Solo Full-Stack Architect & Developer',
    timeframe: 'Product Build · SaaS',
    featured: true,
    layout: 'wide',
    // Set to e.g. '/images/projects/swiftdesk.png' when screenshot is ready
    image: '',
    liveUrl: '', // Add real deployed URL when live
    previewType: 'swiftdesk',
    summary:
      'A multi-tenant restaurant management SaaS engineered to streamline billing, table workflows, QR ordering, and real-time kitchen coordination inside isolated restaurant workspaces.',
    overview:
      'SwiftDesk is a SaaS product I am actively building to bring fast, clutter-free software to independent cafés and restaurants. Rather than bloating the interface with unnecessary modules, the architecture focuses squarely on front-of-house speed, reliable order flow, kitchen visibility, staff access control, and multi-tenant subscription management.',
    problem:
      'Small and mid-sized restaurants frequently juggle disconnected tools for billing, table tracking, paper kitchen tickets, and digital menus—leading to order errors, slow peak-hour service, and limited visibility for owners.',
    solution:
      'Designed a tenant-isolated MERN + Socket.IO platform where every restaurant gets its own protected workspace, customizable menu and table configuration, signed QR ordering flow, real-time Kitchen Display System (KDS), and role-specific dashboards backed by a separate Super Admin console.',
    architectureNote:
      'Tenant isolation middleware enforces restaurant boundaries on every API request. Razorpay subscription billing is architected on the backend with safe refusal checks until live payment keys are configured.',
    implementedFeatures: [
      'Multi-tenant restaurant isolation with dedicated workspace onboarding & configuration',
      'Fast POS billing module with server-verified order calculation',
      'Live Kitchen Display System (KDS) and order tracking synced via Socket.IO',
      'Table management with QR-code menu ordering and customer order track view',
      'Role-based access control (RBAC) for Owner, Cashier, and Kitchen staff',
      'Separate Super Admin platform console for plans, restaurants, audit logs & support',
      'Image uploads via Multer & Cloudinary, plus XLSX/CSV report exports',
      'Capacitor configuration prepared for Android packaging',
    ],
    plannedFeatures: [
      'Live Razorpay subscription billing activation with production webhook keys',
      'Production cloud deployment & automated encrypted database backup schedule',
    ],
    technologies: [
      'React.js',
      'Tailwind CSS v3',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'JWT & RBAC',
      'Cloudinary',
      'Capacitor',
    ],
    highlights: [
      { label: 'Architecture', value: 'Multi-Tenant SaaS' },
      { label: 'Real-Time Layer', value: 'Socket.IO Sync' },
      { label: 'Access Control', value: '4-Role RBAC + Super Admin' },
    ],
  },
  {
    slug: 'chaap-junction',
    index: '02',
    title: 'Chaap Junction',
    subtitle: 'Multi-Brand Online Ordering & Admin Platform',
    category: 'Ordering & Hospitality',
    status: 'Full-Stack Build',
    statusTone: 'neutral',
    role: 'Full-Stack & Android Packaging Developer',
    timeframe: 'Full-Stack Platform',
    featured: true,
    layout: 'tall',
    image: '',
    liveUrl: '',
    previewType: 'chaap',
    summary:
      'A multi-brand restaurant ordering experience featuring separate menus, variant pricing, cart and checkout, live order tracking, and a companion Android-ready admin app.',
    overview:
      'Built as an end-to-end digital ordering ecosystem supporting multiple food brands under a single platform. Customers browse brand-specific menus with item variants, place orders, and follow order progress in real time, while staff manage incoming orders from a dedicated admin interface packaged with Capacitor for Android.',
    problem:
      'Multi-brand food outlets operating from a shared kitchen need a unified backend to manage separate menus, variant pricing, and incoming orders without forcing customers or staff to switch between disconnected systems.',
    solution:
      'Engineered a decoupled Node.js/Express API powering both the customer-facing React storefront and a separate React + Capacitor Admin app, unified with Socket.IO live updates, Web Push notifications, and structured order status pipelines.',
    implementedFeatures: [
      'Multi-brand storefront architecture supporting separate brand menus (Chaap & Dosa datasets)',
      'Dynamic menu items with configurable portion/price variants',
      'Shopping cart context and streamlined checkout flow',
      'Customer Order Tracking screen synced over Socket.IO',
      'Dedicated protected Admin Dashboard packaged with Capacitor for Android',
      'Backend REST API with JWT authentication, Helmet, and rate limiting',
      'Web Push notification subscription infrastructure & ExcelJS export support',
    ],
    plannedFeatures: [
      'Live payment gateway checkout activation after production merchant setup',
    ],
    technologies: [
      'React.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'Web Push',
      'Recharts',
      'ExcelJS',
      'Capacitor (Android)',
    ],
    highlights: [
      { label: 'Apps Built', value: 'Customer Web + Admin App' },
      { label: 'Mobile Target', value: 'Capacitor Android' },
      { label: 'Sync', value: 'Socket.IO + Web Push' },
    ],
  },
  {
    slug: 'nxt-gen-cafe',
    index: '03',
    title: 'NXT GEN CAFÉ',
    subtitle: 'Gaming Café POS, Live Timers & Booking Software',
    category: 'SaaS & Systems',
    status: 'Full-Stack Build',
    statusTone: 'neutral',
    role: 'Full-Stack Developer',
    timeframe: 'Custom Business Software',
    featured: true,
    layout: 'half',
    image: '',
    liveUrl: '',
    previewType: 'gaming',
    summary:
      'Custom gaming lounge management software built for PlayStation and PC stations—combining 1-second live countdown timers, session extensions, server-side billing, and self-booking.',
    overview:
      'Gaming cafés run on time-sensitive billing where a few missed minutes per station add up fast. NXT GEN CAFÉ replaces manual registers and phone timers with a purpose-built live stations dashboard, customer self-booking queue, and strict server-side pricing rules.',
    problem:
      'Tracking active PlayStation and PC sessions manually leads to billing errors, forgotten extensions, double-bookings, and poor visibility into daily lounge expenses and station utilization.',
    solution:
      'Developed a JWT-protected management POS with real-time Server-Sent Events (SSE) updates, 1-second live countdowns, one-click duration extensions (+15m to +2h or custom), audit logs for expired session reactivation, and a public booking portal that lets customers reserve slots using booking codes.',
    implementedFeatures: [
      'Live Stations Dashboard for PC & PlayStation with 1-second countdown timers & SSE sync',
      'Quick session extension buttons (+15m, +30m, +45m, +1h, +2h, custom) with server-side pricing',
      'Idempotent duplicate-submission protection and immutable session start/extension history',
      'Expired session reactivation tracking with distinct audit states',
      'Customer Self-Booking Portal with availability check & tracking code (BK-XXXXXX)',
      'Billing history, invoice details view, expense tracking & configurable rates',
      'Analytics charts (Chart.js) plus PDF (jsPDF) and Excel (XLSX) reporting',
      'Optional WhatsApp notification trigger for session extensions',
    ],
    plannedFeatures: [],
    technologies: [
      'React.js',
      'Tailwind CSS v3',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Chart.js',
      'jsPDF',
      'XLSX',
    ],
    highlights: [
      { label: 'Core Engine', value: 'Live Timer & SSE Sync' },
      { label: 'Billing', value: 'Server-Side Pricing' },
      { label: 'Exports', value: 'PDF & Excel Invoices' },
    ],
  },
  {
    slug: 'freshpress',
    index: '04',
    title: 'FreshPress',
    subtitle: 'Laundry Management & Real-Time Customer Tracking',
    category: 'SaaS & Systems',
    status: 'Full-Stack Build',
    statusTone: 'neutral',
    role: 'Full-Stack Developer',
    timeframe: 'Custom Management Software',
    featured: true,
    layout: 'half',
    image: '',
    liveUrl: '',
    previewType: 'freshpress',
    summary:
      'Full-stack laundry shop management system combining an operational admin panel with a live customer order tracking portal and Android packaging readiness.',
    overview:
      'FreshPress gives local laundry businesses a modern operational workspace to log orders, manage customer profiles, track workflow stages, and let customers check garment status online—without constant phone calls.',
    problem:
      'Customers routinely call laundry shops asking whether their clothes are ready, while staff struggle with paper slips, missing pickup history, and disorganized daily status updates.',
    solution:
      'Built a clean dual-surface MERN application: a JWT-authenticated Admin Panel for order creation, customer history, and activity logs, paired with a real-time Customer Tracking Portal searchable by Order ID or mobile number over Socket.IO.',
    implementedFeatures: [
      'Admin Panel covering orders, customers, detail pages, activity logs & shop settings',
      'Real-time Customer Tracking Portal lookup by Order ID or mobile number',
      'Live status updates pushed simultaneously to admin and customer views via Socket.IO',
      'Automatic in-memory MongoDB fallback mode for frictionless local demonstrations',
      'WhatsApp integration dependency (Baileys) and QR tooling built into the server layer',
      'Capacitor Android setup with hardware back-button support & configurable API endpoint',
    ],
    plannedFeatures: [],
    technologies: [
      'React.js',
      'Tailwind CSS v3',
      'Framer Motion',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'Capacitor',
    ],
    highlights: [
      { label: 'Portals', value: 'Admin + Customer Tracker' },
      { label: 'Real-Time', value: 'Socket.IO Status Push' },
      { label: 'Mobile', value: 'Capacitor Android Ready' },
    ],
  },
  {
    slug: 'karandeep-hotel',
    index: '05',
    title: 'Karandeep Hotel',
    subtitle: 'Digital Dining, Signed QR Tables & Billing Suite',
    category: 'Ordering & Hospitality',
    status: 'Full-Stack Build',
    statusTone: 'neutral',
    role: 'Full-Stack Developer',
    timeframe: 'Hospitality System',
    featured: true,
    layout: 'wide',
    image: '',
    liveUrl: '',
    previewType: 'karandeep',
    summary:
      'A custom restaurant ordering and table management system featuring HMAC-signed QR table validation, dine-in ordering, live tracking, printable PDF invoices, and Excel reports.',
    overview:
      'Designed specifically for full-service dine-in hospitality operations, Karandeep Hotel streamlines digital menu browsing, verified table ordering, kitchen status updates, guest order ratings, and administrative reporting inside one cohesive codebase.',
    problem:
      'Generic QR menus often allow spoofed table submissions and lack proper printable tax invoices, structured category management, or real-time order synchronization for restaurant staff.',
    solution:
      'Implemented HMAC-SHA256 signed QR table codes validated on the backend, a full customer journey (Home, Menu, Dine-In, Checkout, Live Tracking, Ratings), and an admin suite with PDFKit invoice generation, ExcelJS exports, and WhatsApp workflow integration.',
    implementedFeatures: [
      'Full customer ordering flow: Home, Menu, Dine-In, Checkout, Tracking & Order Rating',
      'Admin suite for Dashboard, Orders, Menu, Tables, Analytics, Settings & WhatsApp',
      'HMAC-SHA256 signed Table QR validation to prevent unauthorized table spoofing',
      'Real-time order and table synchronization via Socket.IO',
      'PDFKit generation for printable Table QRs, Tax Invoices & Analytics Reports',
      'ExcelJS `.xlsx` and `.csv` report exports & PWA manifest support',
    ],
    plannedFeatures: [
      'Optional external Razorpay & SMS provider keys for live automated gateway flows',
    ],
    technologies: [
      'React.js',
      'Tailwind CSS v3',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Socket.IO',
      'PDFKit',
      'ExcelJS',
    ],
    highlights: [
      { label: 'QR Security', value: 'HMAC-SHA256 Signed' },
      { label: 'Documents', value: 'PDFKit Invoices & QRs' },
      { label: 'Exports', value: 'ExcelJS & CSV' },
    ],
  },
  {
    slug: 'results-portal',
    index: '06',
    title: 'Results Portal',
    subtitle: 'Dynamic Location-Based Results & Maintenance Platform',
    category: 'Portals & Dashboards',
    status: 'Full-Stack Build',
    statusTone: 'neutral',
    role: 'Full-Stack Developer',
    timeframe: 'Dynamic Data Platform',
    featured: false,
    layout: 'half',
    image: '',
    liveUrl: '',
    previewType: 'results',
    summary:
      'A database-driven platform serving live location-based results, monthly historical records, strict API privacy rules for pending slots, and a standalone maintenance admin app.',
    overview:
      'Built to deliver reliable, structured updates across multiple locations with clean historical archiving. The platform includes a protected Admin Dashboard for daily publishing and a dedicated maintenance control interface for scheduled downtime previews.',
    problem:
      'Publishing recurring location-based updates manually creates inconsistent archives, accidental exposure of pending records, and awkward downtime handling during updates.',
    solution:
      'Engineered an Express + MongoDB REST API that strictly suppresses unpublished waiting numbers at the response level, exposes clean monthly archive endpoints, and pairs with two focused React interfaces for administration and maintenance previews.',
    implementedFeatures: [
      'Dynamic location-based results view backed by MongoDB & Express REST API',
      'API-level enforcement hiding unpublished waiting numbers from public responses',
      'Monthly historical records browser filtered by month and year',
      'Protected Admin Dashboard for managing locations, publishing results & stats',
      'Separate Maintenance Admin utility with live maintenance screen preview',
      'JWT-authenticated admin endpoints with bcrypt password hashing',
    ],
    plannedFeatures: [],
    technologies: [
      'React.js',
      'Framer Motion',
      'Recharts',
      'Node.js',
      'Express.js',
      'MongoDB',
      'JWT Auth',
    ],
    highlights: [
      { label: 'Data Layer', value: 'Dynamic MongoDB Records' },
      { label: 'History', value: 'Monthly Archive API' },
      { label: 'Control', value: 'Maintenance Preview App' },
    ],
  },
  {
    slug: 'x-axis-institute',
    index: '07',
    title: 'X-Axis Institute',
    subtitle: 'Educational Institute Website & Management Backend',
    category: 'Portals & Dashboards',
    status: 'In Development',
    statusTone: 'accent',
    role: 'Full-Stack Developer',
    timeframe: 'Web & Backend Build',
    featured: false,
    layout: 'half',
    image: '',
    liveUrl: '',
    previewType: 'xaxis',
    summary:
      'An educational institute web platform pairing a modern animated frontend with a Node.js backend for notices, faculty uploads via Cloudinary, students, and test schemas.',
    overview:
      'X-Axis Institute demonstrates the foundation for a complete coaching/institute management portal—separating public brand presentation from structured backend APIs for notices, teacher profiles, student registration, and academic progress models.',
    problem:
      'Institutes need an accessible web presence combined with simple backend workflows to post notices, showcase faculty photos reliably, and organize student test data.',
    solution:
      'Built an Express + MongoDB backend supporting JWT auth, notice CRUD endpoints, student registration routes, teacher photo uploads integrated with Multer & Cloudinary, and MongoDB schemas for tests, test attempts, and student progress tracking.',
    implementedFeatures: [
      'Responsive animated React frontend with Tailwind CSS & Framer Motion',
      'Node.js + Express backend with JWT & bcrypt authentication foundation',
      'Notice board management API (list, create, delete notices)',
      'Teacher profile management with Multer + Cloudinary image upload integration',
      'Student registration endpoint & structured test/progress MongoDB models',
    ],
    plannedFeatures: [
      'Full interactive student test-taking UI connected to the test-attempt models',
    ],
    technologies: [
      'React.js',
      'Tailwind CSS',
      'Framer Motion',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Cloudinary',
      'Multer',
    ],
    highlights: [
      { label: 'Media', value: 'Cloudinary + Multer' },
      { label: 'Models', value: 'Notices, Tests, Progress' },
      { label: 'Auth', value: 'JWT + bcrypt' },
    ],
  },
  {
    slug: 'rk-intelserve',
    index: '08',
    title: 'RK Intellserve',
    subtitle: '3D Corporate Website & Multi-Department Analytics Suite',
    category: 'Portals & Dashboards',
    status: 'Frontend & Dashboard Build',
    statusTone: 'neutral',
    role: 'Frontend & Full-Stack Developer',
    timeframe: 'Corporate Web + Dashboard',
    featured: false,
    layout: 'half',
    image: '',
    liveUrl: '',
    previewType: 'rk',
    summary:
      'A visually expressive 3D corporate website built with React Three Fiber alongside a multi-department analytics dashboard covering CEO, Sales, HR, Finance, and Marketing views.',
    overview:
      'RK Intellserve combines bold visual storytelling with structured executive reporting. On the front end, interactive 3D visuals and globe scenes frame services and brand positioning; behind it sits a dedicated MERN analytics dashboard suite organized by business department.',
    problem:
      'Service companies often have a disconnect between their public brand identity and the internal dashboards leadership uses to inspect KPIs across departments.',
    solution:
      'Developed two cohesive React applications: a marketing website powered by Three.js / React Three Fiber and Framer Motion, and an authenticated multi-view dashboard application visualizing departmental KPIs with Chart.js and Recharts.',
    implementedFeatures: [
      'Corporate website with Home, About, Services, Contact & Dashboard showcase pages',
      'Interactive 3D elements built with Three.js, React Three Fiber & globe visualization',
      'Multi-department dashboard views (CEO, Sales, HR, Financial, Marketing, E-Commerce, Web Analytics)',
      'Reusable KPI boxes, sidebar layout, and bar/line/doughnut/pie chart components',
      'Node.js, Express, and MongoDB backend supporting auth and dashboard data models',
    ],
    plannedFeatures: [],
    technologies: [
      'React.js',
      'Three.js',
      'React Three Fiber',
      'Framer Motion',
      'Chart.js',
      'Recharts',
      'Node.js',
      'MongoDB',
    ],
    highlights: [
      { label: 'Visual Tech', value: 'Three.js / R3F 3D Web' },
      { label: 'Dashboards', value: '7+ Department Views' },
      { label: 'Charts', value: 'Chart.js & Recharts' },
    ],
  },
];

export const creativePrototypes = [
  {
    title: 'Café Websites & Pre-Order Experiences',
    tag: 'Frontend & UI Craft',
    description:
      'Custom hospitality websites featuring interactive menus, pre-order flows, galleries, offer modals, and scroll-triggered Framer Motion animations.',
    stack: ['React.js', 'Tailwind CSS v3', 'Framer Motion'],
  },
  {
    title: 'Interactive MCU / Character Showcase',
    tag: 'Creative Motion Prototype',
    description:
      'An exploratory 3D-inspired React interface experimenting with GSAP timelines, parallax tilt cards, dynamic detail pages, and rich character galleries.',
    stack: ['React.js', 'GSAP', 'Three.js', 'Tailwind CSS'],
  },
  {
    title: 'Institute Link & QR Hub',
    tag: 'Utility Web App',
    description:
      'A sleek themeable digital link hub with instant clipboard actions, downloadable/printable QR code generation, and easy JSON configuration.',
    stack: ['React.js', 'Tailwind CSS', 'Framer Motion'],
  },
];

export default projects;
