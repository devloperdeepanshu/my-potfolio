/**
 * ============================================================
 * EDITABLE SITE CONFIGURATION
 * Update your name, contact details, location, availability,
 * and social links here — every section updates automatically.
 * ============================================================
 */

const siteConfig = {
  // Replace with your full name or studio handle
  name: 'Deepanshu',
  shortMark: 'D.',
  initials: 'D',
  role: 'Independent Full-Stack Developer',
  positioningLine:
    'Independent Full-Stack Developer  |  Web Applications  |  SaaS Products  |  Custom Business Software',

  // Profile photograph (placed in public/images/profile.jpg)
  profileImage: '/images/profile.jpg',
  profileAlt: 'Deepanshu — Independent Full-Stack Developer working on a laptop',

  // Availability badge (toggle `available` to false when booked)
  availability: {
    available: true,
    label: 'Available for Freelance Projects',
    note: 'Open for international remote projects & custom builds',
  },

  // Contact placeholders — replace with your real details
  email: 'deepanshudevloper@gmail.com',
  whatsappNumber: '+91 8708878008', // Include country code, digits + '+'
  whatsappDisplay: '+91 87088 78008 ',
  whatsappMessage:
    "Hi! I came across your portfolio and would like to discuss a software project.",
  location: 'India · Working Worldwide',
  timezone: 'IST (UTC+5:30)',

  // Social links — set url to '' to hide a link until ready
  socials: [
    {
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/your-profile',
      handle: '/in/your-profile',
      placeholder: true,
    },
    {
      label: 'X / Twitter',
      url: 'https://x.com/your-handle',
      handle: '@your-handle',
      placeholder: true,
    },
    {
      label: 'Instagram',
      url: 'https://instagram.com/your-handle',
      handle: '@your-handle',
      placeholder: true,
    },
  ],

  // Hero copy
  hero: {
    headline: 'I Build Digital Products That Move Businesses Forward.',
    subheadline:
      'Independent Full-Stack Developer crafting high-performance websites, intelligent business software, and scalable digital experiences.',
    primaryCta: "Let's Work Together",
    secondaryCta: 'Explore My Work',
  },

  // Navigation items
  navLinks: [
    { label: 'Work', href: '#projects' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Approach', href: '#approach' },
  ],
};

export default siteConfig;
