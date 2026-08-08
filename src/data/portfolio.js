import { Code2, Database, Globe2, Layers3, Rocket, Sparkles, Wrench } from 'lucide-react'
import { FigmaIcon } from '../icons/BrandIcons'

export const socialLinks = {
  github: 'https://github.com/ismail99182',
  linkedin: 'https://www.linkedin.com/in/muhammad-ismail-899b7637b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
  whatsapp: 'https://wa.me/923312283462',
  email: 'mailto:shaheensdevelopers@gmail.com',
}

export const education = [
  {
    period: '2022 — 2026',
    title: 'Bachelor in Computer Science',
    description: 'Studied core software engineering principles, data structures, algorithms, and modern web application development. Building robust frontend architectures and responsive systems.',
  },
  {
    period: 'Specialization',
    title: 'Advanced React & UI Development',
    description: 'Focused heavily on professional frontend frameworks including React, Vite, Tailwind CSS v4, and modern state management tools to craft high-end user experiences.',
  },
]

export const skillGroups = [
  { title: 'Frontend & Core', icon: Code2, skills: [['React.js & Vite', 95], ['JavaScript (ES6+)', 90], ['HTML5 & CSS3', 95]] },
  { title: 'Styling & UI', icon: FigmaIcon, skills: [['Tailwind CSS (v3 / v4)', 95], ['Responsive Web Design', 90], ['Custom Animations & Icons', 85]] },
  { title: 'Backend & Services', icon: Database, skills: [['Supabase (Auth & DB)', 88], ['Firebase Integration', 85], ['REST APIs & Data Handling', 85]] },
  { title: 'Tools & Deployment', icon: Wrench, skills: [['Git & GitHub', 90], ['Vercel & Netlify', 95], ['Performance Optimization', 90]] },
]

export const projects = [
  { title: 'MaintainIQ', status: 'Live', description: 'A high-performance web application designed for tracking and managing maintenance systems efficiently with modern UI architecture.', tags: ['React', 'Dashboard', 'UI Architecture'], href: 'https://github.com/ismail99182/MaintainIQ', featured: true, tone: 'blue' },
  { title: 'Supabase Pro', status: 'Live', description: 'Integrated database management system featuring secure user authentication, session routing, and real-time dashboard operations.', tags: ['Supabase', 'Authentication', 'Realtime'], href: 'https://github.com/ismail99182/supabase-pro', tone: 'violet' },
  { title: 'Mini Gemini Bot', status: 'Live', description: 'An interactive AI chatbot application built with modern frontend tools to deliver smart conversational responses and user-friendly chat UI.', tags: ['AI', 'Chat UI', 'React'], href: 'https://github.com/ismail99182/mini-gemini-bot', tone: 'cyan' },
  { title: 'Ismail Care Group', status: 'Coming Soon', description: 'A community healthcare or welfare platform currently in development phase with modern UI standards.', tags: ['Healthcare', 'Community', 'In development'], tone: 'amber' },
  { title: 'Shaheen Quran Academy', status: 'Coming Soon', description: 'An online educational web portal structured for Quran learning with clean navigation and courses layout.', tags: ['Education', 'Courses', 'Planning'], tone: 'emerald' },
  { title: 'Chat App', status: 'Project', description: 'A real-time messaging platform built to deliver focused, responsive conversations.', tags: ['React', 'Firebase', 'Realtime'], tone: 'rose' },
]

export const services = [
  { title: 'Frontend Engineering', description: 'Responsive React interfaces with scalable component architecture and precise implementation.', icon: Layers3 },
  { title: 'Product UI Development', description: 'High-fidelity interfaces shaped around clarity, usability, and strong visual hierarchy.', icon: Sparkles },
  { title: 'Web App Integration', description: 'Authentication, databases, APIs, and real-time product flows connected into cohesive experiences.', icon: Globe2 },
  { title: 'Performance & Deployment', description: 'Fast-loading builds, responsive assets, and reliable deployment workflows for production.', icon: Rocket },
]
