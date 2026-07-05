import { Skill, Project, Service, Testimonial } from './types';

export const portfolioData = {
  hero: {
    name: "Aditya Raj",
    title: "Full-Stack & AI Developer",
    paragraph: "I am a passionate Full-Stack and AI Developer dedicated to transforming complex logic into seamless, user-centric software. My expertise spans building scalable web architectures, automating workflows with real-time systems, and harnessing data-driven insights. I thrive at the intersection of creative design and robust engineering, constantly seeking to tackle real-world challenges through clean, efficient code. With a proven track record of developing innovative solutions—ranging from secure QR-based automation to interactive data dashboards—I am driven by the impact of technology on real-world efficiency.",
    ctaProjects: "View Projects",
    ctaContact: "Hire Me"
  },
  
  about: {
    title: "About Me",
    bio: "I am a passionate Full-Stack and AI Developer dedicated to transforming complex logic into seamless, user-centric software. My expertise spans building scalable web architectures, automating workflows with real-time systems, and harnessing data-driven insights. I thrive at the intersection of creative design and robust engineering, constantly seeking to tackle real-world challenges through clean, efficient code."
  },
  
  skills: [
    // Languages
    { name: "Python", category: "languages", description: "Backend development, automated scripting, and data processing pipelines." },
    { name: "JavaScript", category: "languages", description: "Writing interactive client-side logic and highly concurrent Node.js servers." },
    { name: "SQL", category: "languages", description: "Designing optimal relational models, writing complex queries, and index tuning." },
    { name: "C++", category: "languages", description: "Data structures, algorithms, and high-performance system programming." },
    
    // Web Tech & Databases
    { name: "HTML5", category: "web", description: "Constructing accessible, highly semantic page structures." },
    { name: "CSS3", category: "web", description: "Applying modern layout techniques (Flexbox, Grid) and styling effects." },
    { name: "Node.js", category: "web", description: "Developing fast, scalable server-side environments and RESTful web services." },
    { name: "Express.js", category: "web", description: "Designing modular REST API endpoints and session verification middleware." },
    { name: "MySQL", category: "database", description: "Building robust database schemas, constraints, and relational mappings." },
    
    // Tools & Analytics
    { name: "Power BI", category: "tools", description: "Creating executive dashboards, data models, and interactive visual reports." },
    { name: "Git & GitHub", category: "tools", description: "Version control, feature-branch workflows, and team collaboration." },
    { name: "VS Code", category: "tools", description: "Primary IDE optimized with custom workspace and debugging configurations." }
  ] as Skill[],
  
  projects: [
    {
      id: "smart-canteen",
      title: "Smart Canteen QR System",
      description: "A comprehensive digital ordering web application built to automate university cafeteria workflows, reduce peak-hour congestion, and secure food token verification in real-time.",
      tags: ["Node.js", "MySQL", "JavaScript", "QR-Tech"],
      githubUrl: "https://github.com/AdityaRaj6753",
      liveUrl: "https://github.com/AdityaRaj6753",
      details: [
        "Developed a custom QR-based web ordering flow to eliminate waiting queues and streamline queue handling.",
        "Built a real-time responsive Admin Scanner module to instantly verify order tickets and customer details.",
        "Engineered secure backend transaction history logs and canteen inventory logic using Node.js and MySQL."
      ]
    },
    {
      id: "college-bookstore",
      title: "College Book Store",
      description: "A peer-to-peer campus marketplace designed specifically for university students to buy, sell, and trade second-hand academic books and reference materials.",
      tags: ["Python", "MySQL", "HTML5", "CSS3"],
      githubUrl: "https://github.com/AdityaRaj6753",
      liveUrl: "https://github.com/AdityaRaj6753",
      details: [
        "Designed a centralized web platform supporting students with book listings, pricing, and buyer-seller connection.",
        "Implemented robust Python-based backend validation rules for secure item cataloging and category-based filtering.",
        "Engineered an optimized MySQL schema to preserve student credentials, active postings, and book details safely."
      ]
    },
    {
      id: "real-time-weather",
      title: "Real-time Weather Application",
      description: "A dynamic frontend tool that fetches, parses, and displays instantaneous live climate metrics (temperature, humidity, wind speed) for cities worldwide.",
      tags: ["JavaScript", "HTML5", "CSS3", "API-Integration"],
      githubUrl: "https://github.com/AdityaRaj6753",
      liveUrl: "https://github.com/AdityaRaj6753",
      details: [
        "Integrated the OpenWeatherMap API to parse JSON responses asynchronously and deliver immediate layout updates.",
        "Created an intuitive and eye-catching visual interface showcasing dynamic meteorological state changes.",
        "Optimized client-side API requests to prevent unnecessary polling and handle slow network responses gracefully."
      ]
    },
    {
      id: "campus-to-career",
      title: "Campus to Career Platform",
      description: "Won 1st Rank at the Jamshedpur IDS Showcase Yi-Hackathon 2026. This system automates placement coordinates and bridges student accomplishments with active recruiters.",
      tags: ["Full-Stack", "Node.js", "MySQL", "Hackathon-Winner"],
      githubUrl: "https://github.com/AdityaRaj6753",
      liveUrl: "https://github.com/AdityaRaj6753",
      details: [
        "Designed a functional solution for real-world placement coordination challenges.",
        "Created custom administrative panels detailing student resumes, hackathon wins, and active job matchings.",
        "Presented the working platform demo to corporate executives, securing the top rank in the showcase."
      ]
    },
    {
      id: "event-management",
      title: "Automated Event Management System",
      description: "Developed during the Hack Horizon 2.0 National Hackathon—a 24-hour coding challenge. Enables smooth, paperless coordinating of university events.",
      tags: ["React", "Express", "MySQL", "Hackathon-Project"],
      githubUrl: "https://github.com/AdityaRaj6753",
      liveUrl: "https://github.com/AdityaRaj6753",
      details: [
        "Collaborated in a high-intensity, round-the-clock sprint to deliver a fully functional event catalog and registration form.",
        "Engineered reliable Express backend endpoints to handle sudden spikes in registration requests.",
        "Integrated interactive visual indicators showing remaining slot capacity and timing countdowns."
      ]
    }
  ] as Project[],
  
  services: [
    {
      id: "fullstack",
      title: "Full-Stack Development",
      description: "Developing robust server environments in Node.js paired with clean, accessible, and fast responsive user interfaces."
    },
    {
      id: "db",
      title: "Database Architecture",
      description: "Structuring fast, highly-normalized relational models using MySQL, with optimized key constraints and indices."
    },
    {
      id: "analytics",
      title: "Data Visualization & ETL",
      description: "Formulating reliable Power BI reports and streamlining complex data processing via Power Query / ETL workflows."
    },
    {
      id: "automation",
      title: "Workflow Automation",
      description: "Writing lightweight Python scripts to automate catalog filtering, verification triggers, and transactional logic."
    }
  ] as Service[],
  
  testimonials: [
    {
      id: "t1",
      name: "Feedback from Research Partnership",
      role: "NIT Jamshedpur",
      text: "Aditya demonstrated exceptional technical acumen during his research project. His work on load balancing and integrating PyTorch/Diffusers for Text-to-3D generators was outstanding. He is brilliant at translating core research into software solutions.",
      stars: 5,
      date: "May 2026"
    },
    {
      id: "t2",
      name: "Yi-Hackathon 2026",
      role: "Jamshedpur IDS Showcase Jury",
      text: "Aditya's 'Campus to Career' platform stood out for its clear utility, modular code architecture, and high readiness level, earning him the prestigious 1st Rank in the Initial Round.",
      stars: 5,
      date: "January 2026"
    },
    {
      id: "t3",
      name: "Flandez Software Solution",
      role: "Industrial Internship Evaluation",
      text: "During his 30-day internship, Aditya successfully harnessed Power BI and DAX equations to build highly visual data intelligence boards, displaying a strong capability in analytical problem solving.",
      stars: 5,
      date: "June 2025"
    }
  ] as Testimonial[],
  
  contact: {
    info: "Always open for discussions about software internships, full-stack development contracts, or open-source hackathon teams. Drop a transmission below!",
    location: "East Champaran, Bihar, India",
    email: "adityasrivastva789@gmail.com",
    linkedin: "https://www.linkedin.com/in/aditya-raj-bb2030290",
    github: "https://github.com/AdityaRaj6753"
  }
};

