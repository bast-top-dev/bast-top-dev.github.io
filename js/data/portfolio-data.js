/**
 * Portfolio Data
 * Extracted from central README.md
 */

export const projects = [
    {
        id: 'easycom',
        title: 'EasyCom',
        category: 'web',
        description: 'A feature-rich, full-stack e-commerce solution bridging B2C and wholesaler needs. Built with Next.js 15 App Router, Sanity CMS, Clerk Auth, and Stripe.',
        tech: ['Next.js 15', 'TypeScript', 'Sanity', 'Stripe', 'Clerk', 'Tailwind CSS'],
        github: 'https://github.com/bast-top-dev',
        demo: null,
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=400&fit=crop', // E-commerce shopping cart
        features: [
            'Next.js 15 App Router & Server Actions',
            'Sanity.io for real-time content management',
            'Secure Clerk authentication',
            'Stripe payment processing',
            'Admin dashboard for inventory'
        ]
    },
    {
        id: 'antigravity-jules',
        title: 'Antigravity Jules',
        category: 'ai',
        description: 'VS Code extension for Jules AI agent integration. Standardized feature documentation and critical safety fixes.',
        tech: ['TypeScript', 'VS Code API', 'AI'],
        github: 'https://github.com/bast-top-dev',
        demo: null,
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=400&fit=crop',
        features: [
            'VS Code Extension',
            'AI Agent Integration',
            'Robust API Quota Management'
        ]
    },
    {
        id: 'winUi3',
        title: 'App concept',
        category: 'desktop',
        description: 'A powerful desktop e-commerce solution built with modern .NET technologies. Features comprehensive product management, order processing, and customer relationship management for wholesale and retail operations.',
        tech: ['.NET', 'C#', 'XAML', 'WinUI 3'],
        github: 'https://github.com/bast-top-dev/app-concept',
        demo: null,
        image: 'images/App.png',
        features: [
            'WinUI 3',
            '.NET',
            'C#',
            'XAML'
        ]
    },
    {
        id: 'aamago-app',
        title: 'Aamago Super App',
        category: 'mobile',
        description: 'A modular super app built with Expo and React Native, featuring E-commerce and Digital Services modules.',
        tech: ['React Native', 'Expo', 'TypeScript', 'Redux Toolkit', 'NativeWind'],
        github: 'https://github.com/bast-top-dev/amago-ui',
        demo: null,
        image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=400&fit=crop',
        features: [
            'E-commerce Module',
            'Digital Services Marketplace',
            'Nested Navigation',
            'Redux State Management'
        ]
    },
    {
        id: 'gridmaster-pro',
        title: 'GridMaster Pro EA',
        category: 'trading',
        description: 'MetaTrader 5 Expert Advisor implementing automated grid trading strategy. 35+ Stars on GitHub.',
        tech: ['MQL5', 'Algorithmic Trading'],
        github: 'https://github.com/bast-top-dev',
        demo: null,
        image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&h=400&fit=crop',
        features: [
            'Automated grid trading',
            'Server error retry mechanism',
            'Customizable risk management'
        ]
    },
    {
        id: 'whatsapp-bot',
        title: 'WhatsApp Bot',
        category: 'automation',
        description: 'Node.js-based WhatsApp automation bot with API webhook support. Multi-client support and REST API.',
        tech: ['Node.js', 'Express', 'WhatsApp Web.js', 'Puppeteer'],
        github: 'https://github.com/bast-top-dev/whatsaapp-Xploria-AI-chatbot',
        demo: null,
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
        features: [
            'Auto-reply via API',
            'Multi-session support',
            'RESTful API for chat management'
        ]
    },
    {
        id: 'inspecthealth',
        title: 'InspectHealth',
        category: 'web',
        description: 'A modern health care website built for patient-doctor interaction. Migrated to React 18 and Vite.',
        tech: ['React 18', 'Vite', 'Bootstrap 5', 'Firebase'],
        github: 'https://github.com/bast-top-dev',
        demo: null,
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=400&fit=crop',
        features: [
            'Firebase Authentication',
            'Responsive UI',
            'Fast Vite Build'
        ]
    },
    {
        id: 'slippage-tracker',
        title: 'Slippage Tracker',
        category: 'trading',
        description: 'Dashboard for tracking slippage across MT4/MT5 trading accounts in real-time.',
        tech: ['Next.js', 'TypeScript', 'Recharts'],
        github: 'https://github.com/bast-top-dev',
        demo: null,
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
        features: [
            'Real-time monitoring',
            'Interactive data visualization',
            'Account management'
        ]
    },
    {
        id: 'prompt-vault',
        title: 'Prompt Vault',
        category: 'ai',
        description: 'Curated collection of reusable LLM prompts for developers and researchers.',
        tech: ['Markdown', 'Prompt Engineering'],
        github: 'https://github.com/bast-top-dev',
        demo: null,
        image: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&h=400&fit=crop',
        features: [
            'Structured prompt library',
            'Reusable templates'
        ]
    },
    {
        id: 'pingpong-calc',
        title: 'PingPong Calculator',
        category: 'web',
        description: 'Glassmorphism calculator with sound effects and a unique UI.',
        tech: ['JavaScript', 'CSS Glassmorphism'],
        github: 'https://github.com/bast-top-dev',
        demo: null,
        image: 'https://images.unsplash.com/photo-1599420186946-7b6fb4e297f0?w=800&h=400&fit=crop',
        features: [
            'Glassmorphism UI',
            'Sound effects',
            'Keyboard support'
        ]
    },
    {
        id: 'shopping-calc',
        title: 'Shopping Cost Calculator',
        category: 'web',
        description: 'Interactive utility for calculating shopping costs with dynamic specifications.',
        tech: ['JavaScript', 'HTML', 'CSS'],
        github: 'https://github.com/bast-top-dev/',
        demo: null,
        image: 'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=800&h=400&fit=crop',
        features: [
            'Real-time calculation',
            'Dynamic DOM manipulation'
        ]
    },
    {
        id: 'developer-portfolio',
        title: 'Developer Portfolio',
        category: 'web',
        description: 'Zero-dependency SPA with custom router and physics engine. You are here!',
        tech: ['Vanilla JS', 'CSS Variables', 'History API'],
        github: 'https://github.com/bast-top-dev/bast-top-dev.github.io',
        demo: null,
        image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop',
        features: [
            'Custom SPA Router',
            'Physics-based animations',
            'Zero dependencies',
            'Markdown rendering'
        ]
    }
];

export const projectCategories = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Dev' },
    { id: 'mobile', name: 'Mobile' },
    { id: 'trading', name: 'Trading' },
    { id: 'ai', name: 'AI & Data' },
    { id: 'automation', name: 'Automation' },
    { id: 'desktop', name: 'Desktop' }
];
