/**
 * Capability groups — NO fake proficiency percentages.
 * Only technologies verified in actual project codebases.
 */

const expertiseGroups = [
  {
    index: '01',
    title: 'Frontend Engineering',
    description:
      'Responsive, fast, and expressive user interfaces engineered with component discipline and purposeful motion.',
    items: [
      'React.js',
      'JavaScript (ES6+)',
      'HTML5 & Semantic Markup',
      'CSS3 & Modern Layouts',
      'Tailwind CSS v3',
      'Framer Motion',
      'Three.js / React Three Fiber',
      'Chart.js & Recharts',
    ],
  },
  {
    index: '02',
    title: 'Backend & APIs',
    description:
      'Maintainable server-side logic, real-time synchronization, secure authentication, and clean RESTful architectures.',
    items: [
      'Node.js',
      'Express.js',
      'REST API Design',
      'Socket.IO (Real-Time Sync)',
      'Server-Sent Events (SSE)',
      'JWT & bcrypt Auth',
      'Role-Based Access Control',
      'Helmet & Rate Limiting',
    ],
  },
  {
    index: '03',
    title: 'Database & Cloud Media',
    description:
      'Schema modeling for multi-tenant systems, historical records, transactional workflows, and automated file handling.',
    items: [
      'MongoDB',
      'Mongoose ODM',
      'Multi-Tenant Data Isolation',
      'Cloudinary Media Storage',
      'Multer File Uploads',
      'PDFKit & jsPDF Generation',
      'ExcelJS & XLSX Exports',
    ],
  },
  {
    index: '04',
    title: 'Product & Platform Delivery',
    description:
      'End-to-end delivery from UI architecture and interactive web dashboards through Android packaging and third-party services.',
    items: [
      'SaaS Architecture',
      'Admin Dashboards & Portals',
      'QR Ordering & Validation',
      'Responsive Web Design',
      'Third-Party API Integration',
      'Web Push Notifications',
      'Razorpay Integration Setup',
      'Capacitor (Android App Readiness)',
    ],
  },
];

export default expertiseGroups;
