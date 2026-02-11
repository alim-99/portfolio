import { clsx, type ClassValue } from "clsx"
import { Code2, Database, Layers, Server, Zap } from "lucide-react";
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const skillCategories = [
  {
    icon: Code2,
    title: 'Frontend Development',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Shadcn', 'HTML/CSS']
  },
  {
    icon: Server,
    title: 'Backend Development',
    skills: ['Node.js', 'Express', 'Python', 'REST APIs', 'Microservices']
  },
  {
    icon: Database,
    title: 'Database & Storage',
    skills: ['PostgreSQL', 'MongoDB', 'Supabase', 'Firebase', 'Prisma']
  },
  {
    icon: Layers,
    title: 'DevOps & Tools',
    skills: ['Docker', 'Git', 'CI/CD', 'Netlify', 'Vercel', 'Linux']
  },
  {
    icon: Zap,
    title: 'Other Skills',
    skills: ['System Design', 'Performance Optimization', 'Security Best Practices', 'SEO']
  }
];

export const projects = [
  {
    title: 'Nex Note',
    description:
      'An AI-powered note‑taking platform that helps you capture ideas, summarize content, and organize knowledge with smart search, tagging, and a clean, responsive UI.',
    technologies: ['React', 'Next.js', 'Node.js', 'Supabase', 'Typescript', 'Svelte.js'],
    image: '/nex-note.png',
    github: 'https://github.com/alim-99/NexNote',
    demo: 'https://nex-note-nu.vercel.app/'
  },
  {
    title: 'Movies Recommendation App',
    description:
      'A personalized movie and TV recommendation app that lets you discover new titles based on your preferences, complete with search, filtering, and rich metadata.',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'APIs'],
    image: '/download.png',
    github: 'https://github.com/alim-99/Movies-Recommndation',
    demo: 'https://movies-recommndation-boi9.vercel.app/'
  },
  {
    title: 'Cure Pulse',
    description:
      'A healthcare management dashboard where patients can book appointments, track upcoming visits, and manage their medical information in an intuitive interface.',
    technologies: ['React', 'Next.js', 'MongoDB', 'Tailwind CSS', 'Shadcn'],
    image: '/cure.png',
    github: 'https://github.com/alim-99/cure-pulse',
    demo: 'https://cure-pulse-drab.vercel.app/'
  },
  {
    title: 'Horizon Banking App',
    description:
      'A modern digital banking experience that lets users connect multiple accounts, monitor real‑time balances, review transactions, and manage finances securely.',
    technologies: ['React', 'Next.js', 'Node.js', 'Finance', 'Appwrite', 'Plaid'],
    image: '/horizon.png',
    github: 'https://github.com/alim-99/horizion-banking-app',
    demo: 'https://horizion-banking-app.vercel.app/sign-in'
  },
];