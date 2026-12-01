/**
 * PORTFOLIO DATA
 * ------------------------------------------------------------------
 * This is the only file you need to edit to update your personal
 * information. Every section of the website reads from here.
 *
 * Tip: leave a URL as "" and the matching button is shown as disabled
 * ("Demo coming soon") instead of linking to a broken page.
 */

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaGitAlt,
  FaSitemap,
  FaPlug,
  FaFire,
  FaUtensils,
  FaTshirt,
  FaLaptopCode,
} from 'react-icons/fa';

const portfolioData = {
  name: 'Gunesh Murugesan',
  title: 'Front End Developer',
  location: 'Coimbatore, India',
  email: 'guneshgunaoffl@gmail.com',
  phone: { display: '+91 96005 61834', href: '+919600561834' },
  resumeUrl: './Gunesh_Murugesan_Resume.pdf',

  social: {
    github: 'https://github.com/Gunesh27',
    linkedin: 'https://www.linkedin.com/in/gunesh-murugesan-035b03250/',
  },

  hero: {
    status: 'Open to front end opportunities',
    // Words that are typed out after "I build ..."
    typedWords: [
      'responsive web apps',
      'clean user interfaces',
      'React.js projects',
      'modern React applications',
    ],
    intro:
      'I am a React developer who builds responsive, user-friendly web applications with React.js, JavaScript and Bootstrap. I work with component-based development and React Hooks, and I care about clean, maintainable code.',
  },

  about: {
    paragraphs: [
      'I am a front end developer from Coimbatore, India. I started my career in digital publishing as a graphics associate at TNQ Technologies, where I designed visual content for journals, websites and books, paying close attention to typography and detail. That work taught me to check every detail for accuracy and clarity before a project reaches its audience.',
      'Today I build responsive web applications with HTML5, CSS3, JavaScript (ES6+), React.js and Bootstrap 5. My work includes an e-commerce website for men\u2019s clothing, a Firebase authentication app and a growing set of smaller projects such as a restaurant app, a Snake game, a to-do app and a currency converter.',
    ],
    goal: 'My goal is to join a product team where I can build maintainable, user-friendly web solutions, learn from experienced engineers and keep growing as a React developer.',
    facts: [
      { label: 'Based in', value: 'Coimbatore, India' },
      { label: 'Education', value: 'B.Sc Information Technology' },
      { label: 'Languages', value: 'English, Tamil' },
      { label: 'Focus', value: 'React, JavaScript, responsive UI' },
    ],
    interests: [
      'Tech reviews and product launches',
      'New languages and frameworks',
      'Side projects',
      'Coding challenges',
    ],
  },

  experience: [
    {
      role: 'Graphics Associate',
      company: 'TNQ Technologies Pvt Ltd, Coimbatore',
      period: 'May 2019 - June 2026',
      highlights: [
        'Designed and enhanced visual content for journals, websites and books, with close attention to typography and detail.',
        'Analyzed project requirements to ensure content accuracy and clarity for target audiences.',
        'Ran design work through manual and automated quality checks across multiple concurrent projects.',
      ],
    },
  ],

  /**
   * Skill levels (0-100) drive the animated bars.
   * They are estimates, so adjust them to match how you see your own skills.
   * `color` tints the icon (it uses the theme's red accent).
   */
  skills: [
    { name: 'HTML5', level: 90, Icon: FaHtml5, color: 'var(--accent)' },
    { name: 'CSS3', level: 85, Icon: FaCss3Alt, color: 'var(--accent)' },
    { name: 'JavaScript (ES6+)', level: 80, Icon: FaJs, color: 'var(--accent)' },
    { name: 'React.js', level: 70, Icon: FaReact, color: 'var(--accent)' },
    { name: 'Bootstrap 5', level: 85, Icon: FaBootstrap, color: 'var(--accent)' },
    { name: 'Git and GitHub', level: 75, Icon: FaGitAlt, color: 'var(--accent)' },
    { name: 'Firebase', level: 70, Icon: FaFire, color: 'var(--accent)' },
    { name: 'DOM Manipulation', level: 80, Icon: FaSitemap, color: 'var(--accent)' },
    { name: 'REST APIs and JSON', level: 70, Icon: FaPlug, color: 'var(--accent)' },
  ],
  softSkills: ['Team player', 'Time management', 'Adaptability', 'Leadership'],

  projects: [
    {
      title: 'Cara Men\u2019s Wear: E-commerce Website',
      date: '2025',
      description:
        'A responsive e-commerce website for men\u2019s clothing with a product catalogue, a slide-out cart panel and a mobile hamburger menu. Shoppers set per-product quantities, and the cart updates line subtotals dynamically.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Git'],
      Icon: FaTshirt,
      hue: 8,
      githubUrl: 'https://github.com/Gunesh27',
      liveUrl: 'https://cara-mens-wear-in.netlify.app/',
    },
    {
      title: 'Firebase Authentication Web App',
      date: '2025',
      description:
        'Sign-up, login and password reset built with Firebase Authentication. User profiles are stored in Cloud Firestore and shown on a personalized landing page. The dark-themed interface includes loading states and error notifications.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Firebase', 'Netlify'],
      Icon: FaFire,
      hue: 20,
      githubUrl: 'https://github.com/Gunesh27',
      liveUrl: 'https://firebase-authentication-gn.netlify.app/',
    },
    {
      title: 'Spicy Feast Restaurant App',
      date: 'March 2026',
      description:
        'A responsive restaurant web application with a dynamic menu browsing experience, tuned for both mobile and desktop screens.',
      tech: ['React.js', 'Bootstrap 5', 'JavaScript'],
      Icon: FaUtensils,
      hue: 354,
      githubUrl: 'https://github.com/Gunesh27',
      liveUrl: '',
    },
    {
      title: 'Mini Projects Collection',
      date: '2025 to 2026',
      description:
        'A set of smaller apps: Snake Game, Todo Application, Digital Clock and Currency Converter. Built with HTML5, CSS3, JavaScript, React.js and Bootstrap 5.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap 5'],
      Icon: FaLaptopCode,
      hue: 354,
      githubUrl: 'https://github.com/Gunesh27',
      liveUrl: '',
    },
  ],

  education: [
    {
      period: '2016 to 2019',
      title: 'B.Sc Information Technology',
      place: 'KG College of Arts and Science, Coimbatore',
      detail: 'Undergraduate degree.',
    },
    {
      period: 'Certification',
      title: 'Front-End Development Course',
      place: 'Relevel by Unacademy',
      detail: 'Certificate in front end web development.',
    },
    {
      period: 'Certification',
      title: 'FullStack Development Course',
      place: 'Career Ladder (offline)',
      detail: 'Full stack development training.',
    },
  ],

  achievements: [
    {
      title: 'Facebook workshop',
      detail: 'Active participant in the workshop run by Developer Circle.',
    },
    {
      title: 'Applied Design and Thinking',
      detail: 'Attended the 2-day Forge Factory iStart workshop.',
    },
    {
      title: 'Kovai Digi Hack',
      detail: 'Took part in the 2-day hackathon in the web domain.',
    },
  ],
};

export default portfolioData;
