import { Skill, Project, Service, Testimonial } from './types';

export const portfolioData = {
  hero: {
    name: "Aditya Raj",
    title: "4th-Year Computer Science Engineering Student | Full-Stack & AI Developer",
    paragraph: "I build scalable full-stack web applications and innovative AI-driven solutions. Passionate about solving real-world challenges through clean code and efficient, user-centric design.",
    ctaProjects: "View Projects",
    ctaContact: "Let's Collaborate ↗"
  },
  
  about: {
    title: "About Me",
    bio: "I am a 4th-year Computer Science Engineering student at ARKA JAIN University, Jamshedpur. My journey is defined by a passion for building software that impacts lives. I have successfully developed campus-utility projects like the 'Smart Canteen' QR system and the 'College Book Store' for second-hand academic exchange. My professional experience spans an internship at Flandez Software Solutions (Data Analytics & Power BI) and my current role at NIT Jamshedpur, where I am developing a 'Text-to-3D' AI model using Python, PyTorch, and Diffusers. I am a dedicated team player who thrives in collaborative environments, constantly bridging the gap between high-level AI research and practical frontend execution."
  },
  
  skills: [
    // Frontend
    { name: "React", category: "frontend", description: "Building fast, interactive, and component-based UIs with clean state management." },
    { name: "HTML5", category: "frontend", description: "Creating clean, well-structured page layouts with semantic markup for better accessibility." },
    { name: "CSS3", category: "frontend", description: "Designing responsive, modern layouts with high-performance styling and effects." },
    { name: "JavaScript (ES6+)", category: "frontend", description: "Writing efficient, clean, and optimized code for interactive frontend execution." },
    { name: "Tailwind CSS", category: "frontend", description: "Creating responsive, gorgeous, utility-first UI elements with modern spacing." },
    
    // Backend & Databases
    { name: "Node.js", category: "backend", description: "Developing highly scalable, event-driven, and high-performance server applications." },
    { name: "Express.js", category: "backend", description: "Designing secure, modular REST APIs and middleware solutions." },
    { name: "MySQL", category: "backend", description: "Building reliable, optimized relational database schemas and complex queries." },
    
    // AI & 3D Technology
    { name: "Python", category: "ai", description: "Core language for AI scripting, algorithm implementation, and mathematical modeling." },
    { name: "PyTorch", category: "ai", description: "Building and optimization of custom deep learning models and neural networks." },
    { name: "Diffusers", category: "ai", description: "Integrating text-to-image and generative latent diffusion models." },
    { name: "OpenAI API", category: "ai", description: "Leveraging state-of-the-art LLMs for smart prompt processing and NLP tasks." },
    { name: "3D Generation", category: "ai", description: "Processing latent coordinates to construct accurate 3D spatial geometry." },
    
    // Collaboration & Tools
    { name: "Git/GitHub", category: "tools", description: "Managing source files, parallel branching strategies, and interactive pull requests." },
    { name: "Agile Project Management", category: "tools", description: "Coordinating sprints, tasks, and continuous integration flows in software." },
    { name: "Team Coordination", category: "tools", description: "Bridging technical and non-technical gaps across multi-functional development teams." },
    
    // Analytics Tools
    { name: "Microsoft Power BI", category: "analytics", description: "Synthesizing data streams into comprehensive, interactive analytics dashboards." },
    { name: "Data Visualization", category: "analytics", description: "Unlocking business and performance insights through polished graphical maps." }
  ] as Skill[],
  
  projects: [
    {
      id: "text-to-3d",
      title: "Text-to-3D Model Generator",
      description: "An advanced AI system developed during my research internship at NIT Jamshedpur that converts text prompts into fully textured 3D models. Features multi-stage pipeline acceleration and intelligent resource allocation.",
      tags: ["AI", "PyTorch", "Python", "3D"],
      githubUrl: "#",
      liveUrl: "#",
      details: [
        "Uses OpenAI models for deep semantic prompt expansion and structured query formatting.",
        "Integrates PyTorch and Diffusers library for generating rich 3D spatial wireframes and textures.",
        "Features custom GPU load balancing with a robust 4-layer asynchronous processing pipeline."
      ]
    },
    {
      id: "smart-canteen",
      title: "Smart Canteen Ordering System",
      description: "A comprehensive campus utility QR-based digital ordering platform designed to eliminate waiting lines, streamline kitchen ticketing, and secure cafeteria transactions in real-time.",
      tags: ["React", "Node.js", "MySQL", "QR-Tech"],
      githubUrl: "#",
      liveUrl: "#",
      details: [
        "Dynamically generates unique, secure QR codes for swift checkout and instant token verification.",
        "Built a secure Express and Node.js server to handle concurrency during peak campus rush hours.",
        "Optimized relational MySQL database schemas for real-time tracking of order and inventory updates."
      ]
    },
    {
      id: "college-bookstore",
      title: "College Book Store",
      description: "A dedicated campus-wide peer-to-peer web platform enabling students to buy, sell, and trade second-hand academic textbooks and study materials, fostering a circular economy.",
      tags: ["React", "Express", "MySQL"],
      githubUrl: "#",
      liveUrl: "#",
      details: [
        "Responsive, high-performance UI built with React, featuring quick category search and price filters.",
        "Secure student verification matching campus credentials for safe peer-to-peer transactions.",
        "Engineered reliable MySQL schemas to track active listings, completed trades, and user reviews."
      ]
    },
    {
      id: "collaborative-ecosystem",
      title: "Collaborative Ecosystem & Event Manager",
      description: "A secure, robust platform bridging the gap between university students, administrative events, and professional career drives. Maximizes campus engagement and event transparency.",
      tags: ["Full-Stack", "React", "Collaborative", "MySQL"],
      githubUrl: "#",
      liveUrl: "#",
      details: [
        "Provides dynamic visual event calendars with RSVP trackers and real-time push announcements.",
        "Includes a comprehensive recruiter portal for posting, managing, and tracking active job openings.",
        "Features customizable administrative dashboards to organize schedules, speakers, and attendee lists."
      ]
    }
  ] as Project[],
  
  services: [
    {
      id: "fullstack",
      title: "Full-Stack Development",
      description: "Crafting fast, highly responsive, and modern web applications with modular client UI and solid backend structures."
    },
    {
      id: "ai3d",
      title: "AI & 3D Engineering",
      description: "Developing custom pipelines for generative AI, latent diffusion models, and automated 3D reconstruction."
    },
    {
      id: "campus",
      title: "Campus Utility Solutions",
      description: "Creating practical, targeted digital platforms like canteens and bookstores that directly improve student life."
    },
    {
      id: "analytics",
      title: "Data Analytics",
      description: "Providing actionable business insights, key performance trends, and professional Power BI visualizations."
    },
    {
      id: "collab",
      title: "Collaborative Development",
      description: "Expert coordination in agile cross-functional teams, ensuring clean Git flows, pull requests, and on-time shipping."
    },
    {
      id: "db",
      title: "Database Management",
      description: "Building reliable, fast, and optimized relational database architectures, indices, and efficient queries."
    },
    {
      id: "uiux",
      title: "UI/UX Development",
      description: "Focusing on beautifully polished user interfaces, responsive grids, sleek micro-interactions, and high-performance screens."
    }
  ] as Service[],
  
  testimonials: [
    {
      id: "t1",
      name: "Dr. Amit Kumar",
      role: "Research Supervisor at NIT Jamshedpur",
      text: "Aditya demonstrated exceptional technical acumen during his research project. His work on load balancing and integrating PyTorch/Diffusers for our Text-to-3D generator was outstanding. He is brilliant at translating core research into software solutions.",
      stars: 5,
      date: "May 2026"
    },
    {
      id: "t2",
      name: "Suresh Sen",
      role: "Lead Analyst at Flandez Software Solutions",
      text: "Aditya's Power BI dashboards provided actionable, real-time insights for our data analysis workflows. He is highly proficient in parsing complex datasets and designing sleek, user-centric visualizations that simplify reporting.",
      stars: 5,
      date: "April 2026"
    },
    {
      id: "t3",
      name: "Prof. Sneha Roy",
      role: "CSE Department Coordinator, ARKA JAIN University",
      text: "The Smart Canteen QR platform Aditya developed has completely streamlined cafeteria operations on campus. He is exceptionally proactive, highly professional, and possesses great team coordination skills.",
      stars: 5,
      date: "June 2026"
    }
  ] as Testimonial[],
  
  contact: {
    info: "Always open to discussing new projects, collaborative research, or opportunities in Full-Stack/AI engineering.",
    location: "Jamshedpur, Jharkhand, India",
    email: "adityasrivastva789@gmail.com",
    linkedin: "https://linkedin.com",
    github: "https://github.com"
  }
};
