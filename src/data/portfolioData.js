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
  FaUtensils,
  FaTshirt,
  FaLaptopCode,
} from 'react-icons/fa';

const portfolioData = {
  name: 'Gunesh Murugesan',
  title: 'Front End Developer',
  location: 'Coimbatore, India',
  email: 'guneshguna1834@gmail.com',
  phone: { display: '+91 96005 61834', href: '+919600561834' },
  resumeUrl: './Gunesh_Murugesan_Resume.pdf',

  social: {
    github: 'https://github.com/Gunesh27',
    linkedin: 'https://linkedin.com/in/Guneshmurugesan',
  },

  hero: {
    status: 'Open to front end opportunities',
    // Words that are typed out after "I build ..."
    typedWords: [
      'responsive web apps',
      'clean user interfaces',
      'React.js projects',
      'fast, friendly websites',
    ],
    intro:
      'I turn ideas into fast, responsive and user-friendly websites. With a background in digital publishing and hands-on React projects, I care about clean code and interfaces that feel effortless to use.',
  },

  about: {
    paragraphs: [
      'I am a front end developer from Coimbatore, India. I started my career in digital publishing as a graphics associate at TNQ Technologies, where I prepared web content and UI assets and checked every detail for accuracy. That work taught me how much small things, such as file size, consistency and clarity, shape the way people experience a page.',
      'Today I build responsive web applications with HTML, CSS, JavaScript, React and Bootstrap. My projects include a restaurant web app, a men\u2019s wear store and a growing set of smaller apps such as a Snake game, a to-do app and a currency converter.',
    ],
    goal: 'My goal is to join a product team where I can build scalable, user-friendly web solutions, learn from experienced engineers and keep growing as a React developer.',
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
      company: 'TNQ Technologies Pvt Ltd',
      period: '', // e.g. "2021 - 2025". Add your dates here.
      highlights: [
        'Designed and optimized web content and UI assets for digital publishing platforms.',
        'Improved image loading performance by optimizing file sizes and formats.',
        'Ran quality assurance checks to keep published content accurate and consistent.',
        'Collaborated with cross-functional teams to deliver projects on time.',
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
    { name: 'JavaScript (ES6)', level: 80, Icon: FaJs, color: 'var(--accent)' },
    { name: 'React.js', level: 70, Icon: FaReact, color: 'var(--accent)' },
    { name: 'Bootstrap 5', level: 85, Icon: FaBootstrap, color: 'var(--accent)' },
    { name: 'Git and GitHub', level: 75, Icon: FaGitAlt, color: 'var(--accent)' },
    { name: 'DOM Manipulation', level: 80, Icon: FaSitemap, color: 'var(--accent)' },
    { name: 'REST APIs and JSON', level: 70, Icon: FaPlug, color: 'var(--accent)' },
  ],
  softSkills: ['Team player', 'Time management', 'Adaptability', 'Leadership'],

  projects: [
    {
      title: 'Spicy Feast Restaurant App',
      date: 'March 2026',
      description:
        'A responsive restaurant web application with a dynamic menu browsing experience. The layout is tuned for both mobile and desktop screens.',
      tech: ['HTML5', 'CSS3', 'Bootstrap', 'JavaScript'],
      Icon: FaUtensils,
      hue: 354,
      githubUrl: 'https://github.com/Gunesh27',
      liveUrl: '',
    },
    {
      title: 'Trendy Men\u2019s Wear App',
      date: 'April 2026',
      description:
        'A user-friendly store that showcases men\u2019s clothing collections. Customers can choose items and order them in different sizes and quantities.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5'],
      Icon: FaTshirt,
      hue: 8,
      githubUrl: 'https://github.com/Gunesh27',
      liveUrl: '',
    },
    {
      title: 'Mini Projects Collection',
      date: 'April 2026 to present',
      description:
        'A growing set of small apps: Snake game, to-do app, Firebase authentication, parallax website, digital clock, currency converter, calculator and more.',
      tech: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap 5'],
      Icon: FaLaptopCode,
      hue: 20,
      githubUrl: 'https://github.com/Gunesh27',
      liveUrl: '',
    },
  ],

  education: [
    {
      period: 'Course',
      title: 'Front-end Development Course',
      place: 'Relevel by Unacademy',
      detail: 'Certificate in front end web development.',
    },
    {
      period: '2016 to 2019',
      title: 'B.Sc Information Technology',
      place: 'KG College of Arts and Science',
      detail: 'Undergraduate degree, 67.09% aggregate.',
    },
    {
      period: '2014 to 2016',
      title: 'Higher Secondary (HSC, 12th Standard)',
      place: 'P.S.G Sarva Jana Higher Secondary School',
      detail: '63.4% aggregate.',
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
