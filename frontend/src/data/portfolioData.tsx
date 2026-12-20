import { Layout, Cpu, Database, Code2, Github } from 'lucide-react';

export const PROJECTS = [
  {
    title: "The Blueprint Squad",
    subtitle: "Real-World Client Project",
    description: "A professional web application built according to specific local client requirements. Ordered by the client and deployed to establish their online digital presence.",
    tags: ["Freelance", "Client Project", "Web App"],
    github: null,
    live: "https://www.theblueprintsquade.online/",
    icon: <Layout className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Sree Devi Collection",
    subtitle: "Real-World Client Project",
    description: "An e-commerce collection platform tailored to local client requirements. Delivered as a freelance project and successfully deployed on Vercel for the client's localized use.",
    tags: ["Freelance", "Client Project", "Vercel"],
    github: null,
    live: "https://sree-devi-collection.vercel.app/",
    icon: <Layout className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "SonicSense AI",
    subtitle: "Music Genre Classification",
    description: "A deep learning music genre classification system and interactive Streamlit web application. It classifies audio tracks across 10 genres by segmenting 30-second tracks into 3-second clips, extracting 26 acoustic features per segment with Librosa, and applying mean-probability consensus inference.",
    tags: ["TensorFlow", "Librosa", "Streamlit", "Audio AI"],
    github: "https://github.com/vipulofficial206/music-generator",
    live: null,
    icon: <Cpu className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Brain Doctor",
    subtitle: "AI MRI Classification & RAG",
    description: "A FastAPI-based backend for brain MRI tumor classification and medical information retrieval using a Keras deep learning model and a FAISS vector store powered by Google Gemini embeddings.",
    tags: ["FastAPI", "Keras", "FAISS", "Gemini AI"],
    github: "https://github.com/vipulofficial206/brain_doctor",
    live: null,
    icon: <Cpu className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Cricket Auction Simulator",
    subtitle: "Multiplayer WebSocket Auction",
    description: "A full-stack multiplayer cricket auction simulator where users create custom franchises, browse real Cricsheet IPL & Indian domestic player statistics, host private auction rooms, and compete in real-time WebSocket bidding with server-authoritative timers and post-auction team analytics.",
    tags: ["Java", "WebSockets", "Full Stack", "Real-time"],
    github: "https://github.com/vipulofficial206/cricket-auction-simulator",
    live: null,
    icon: <Layout className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Smart Virtual Classroom (Java)",
    subtitle: "Spring Boot & React LMS",
    description: "A full-stack Smart Virtual Classroom & Learning Management System built with Java 21, Spring Boot 3, Spring Security (JWT + BCrypt), Spring Data JPA, H2 / MySQL, and React + Vite + Tailwind CSS.",
    tags: ["Java 21", "Spring Boot", "React", "MySQL"],
    github: "https://github.com/vipulofficial206/virtual-classroom-using-java-backend-and-react",
    live: null,
    icon: <Database className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Sentinel VRU",
    subtitle: "Edge-AI Traffic Safety",
    description: "A Proactive Edge-AI System for Real-Time Pedestrian Safety and Traffic Collision Pre-Warning in Urban CCTV Networks.",
    tags: ["Edge AI", "Computer Vision", "Python"],
    github: "https://github.com/vipulofficial206/sentinel-vru",
    live: null,
    icon: <Cpu className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Smart Resume Screener",
    subtitle: "Zero-Shot LLM Matcher",
    description: "Smart Resume Screener is an AI-powered full-stack application that intelligently parses resumes, extracts candidate skills, and compares them against a provided job description. It utilizes a zero-shot LLM approach to generate a match score (out of 10) along with a detailed justification.",
    tags: ["Python", "LLM", "NLP", "Full Stack"],
    github: "https://github.com/vipulofficial206/Smart-Resume-Screener",
    live: null,
    icon: <Code2 className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Carbon Intelligence Platform",
    subtitle: "AI Emissions Tracker",
    description: "An advanced, AI-powered platform for tracking, predicting, and optimizing carbon emissions across organizations and supply chains. Built to empower businesses to make data-driven sustainability decisions.",
    tags: ["AI", "Analytics", "React"],
    github: "https://github.com/vipulofficial206/carbon-intelligence-platform",
    live: null,
    icon: <Database className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Dataset Intelligence Agent",
    subtitle: "Local AI Dataset Analyzer",
    description: "A powerful, fully local AI agent designed to analyze datasets across multiple formats (CSV, PDF, Image, Audio) and generate actionable insights, project ideas, and quality evaluations using open-source models.",
    tags: ["AI Agent", "Data Analysis", "Python"],
    github: "https://github.com/vipulofficial206/Dataset-Intelligence-Agent",
    live: null,
    icon: <Cpu className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Crickee",
    subtitle: "Live Cricket Auction App",
    description: "Crickee is a full-stack MERN application that brings the excitement of a live cricket auction to your fingertips. Unlike traditional fantasy leagues, Crickee features a real-time bidding system where players are exclusively owned by the highest bidder.",
    tags: ["MERN", "Socket.io", "Real-time"],
    github: "https://github.com/vipulofficial206/crickee",
    live: null,
    icon: <Layout className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "MailMind AI",
    subtitle: "Autonomous Productivity Sanctuary",
    description: "MailMind AI is not just an email client; it's an Autonomous Productivity Sanctuary. It uses advanced NLP and real-time web context to distill your inbox into a morning briefing, draft professional replies, and turn noise into actionable tasks.",
    tags: ["NLP", "AI Agent", "Productivity"],
    github: "https://github.com/vipulofficial206/mailmind",
    live: null,
    icon: <Code2 className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Plant Analysis",
    subtitle: "AI-Based Soil Intelligence",
    description: "Krishi Saathi AI is a comprehensive, AI-Based Soil Intelligence System designed to help farmers make data-driven decisions. By analyzing real-world soil test reports, local agro-climatic conditions, and environmental metrics, the system recommends the most suitable crops.",
    tags: ["AI", "Machine Learning", "Data Analysis"],
    github: "https://github.com/vipulofficial206/plant_analysis",
    live: null,
    icon: <Database className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1533460004989-cef01064af7e?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Virtual Classroom",
    subtitle: "Real-time Interaction Platform",
    description: "A comprehensive, real-time Virtual Classroom solution designed for seamless teacher-student interaction. This platform features live classes with WebRTC video, real-time attendance via QR codes, an interactive quiz system, automated analytics, and a robust notification engine.",
    tags: ["WebRTC", "React", "Node.js", "Socket.io"],
    github: "https://github.com/vipulofficial206/virtual_classroom",
    live: null,
    icon: <Layout className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Plant Doctor",
    subtitle: "AI Disease Detection & Advisory",
    description: "An AI-powered plant disease detection and advisory system that classifies plant health issues from leaf images using a TensorFlow/Keras Convolutional Neural Network (CNN). It pairs the vision model with a FAISS vector knowledge base and an interactive chatbot to deliver disease causes, treatment suggestions, and preventive care tips.",
    tags: ["Python", "TensorFlow", "CNN", "FAISS"],
    github: "https://github.com/vipulofficial206/plant-doctor",
    live: null,
    icon: <Cpu className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Plant Doctor Frontend",
    subtitle: "React UI for Plant Doctor",
    description: "Plant Doctor Frontend is a React-based user interface for the AI Plant Doctor system. It allows users to upload plant leaf images, interact with the disease detection model, and receive diagnosis and treatment suggestions.",
    tags: ["React", "UI/UX", "API Integration"],
    github: "https://github.com/vipulofficial206/plant-doctor-frontend",
    live: null,
    icon: <Layout className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Ohm’s Law Circuit Builder",
    subtitle: "3D Interactive Web Platform",
    description: "Ohm’s Law Circuit Builder is an interactive web application that allows users to construct simple electrical circuits and understand the relationship between voltage, current, and resistance. The system dynamically calculates circuit values using Ohm’s Law and provides real-time visualization.",
    tags: ["React", "Three.js", "TypeScript", "WebGL"],
    github: "https://github.com/vipulofficial206/Ohm-s-Law-Circuit-Builder",
    live: null,
    icon: <Cpu className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Food Nutritionist",
    subtitle: "AI Nutrition Analyzer",
    description: "Food Nutritionist is a deep learning–based food recognition and nutrition analysis system that identifies food items from images using a Convolutional Neural Network (CNN).",
    tags: ["Gemini AI", "React", "Node.js", "Vision"],
    github: "https://github.com/vipulofficial206/food_nutritionist",
    live: null,
    icon: <Database className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Form Canvas",
    subtitle: "MERN Stack Form Builder",
    description: "Form Canvas is a full-stack web application that replicates and extends the core features of Google Forms. It allows users to create, share, and analyze forms seamlessly through an intuitive drag-and-drop interface.",
    tags: ["MERN", "Tailwind CSS", "Recharts", "JWT"],
    github: "https://github.com/vipulofficial206/Form_canvas",
    live: null,
    icon: <Layout className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "EAT-IT Frontend",
    subtitle: "Food Delivery App",
    description: "Food Delivery App built using React provides users with a seamless interface to browse through restaurants, view menus, add items to the cart, and place orders. The app focuses on a user-friendly UI/UX with smooth navigation and responsiveness.",
    tags: ["React.js", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/vipulofficial206/EAT-IT-Frontend",
    live: null,
    icon: <Layout className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "GitHub Profile Analyzer",
    subtitle: "Stats Visualization",
    description: "A responsive React + TypeScript web app that analyzes any GitHub profile. View user stats, explore repositories, and visualize daily commits — beautifully styled with ShadCN UI and powered by GitHub’s public API.",
    tags: ["GitHub API", "React", "Recharts", "Tailwind"],
    github: "https://github.com/vipulofficial206/GitHubProfileAnalyzer",
    live: null,
    icon: <Github className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "QR Generator",
    subtitle: "Utility Tool",
    description: "A QR generator website which works on both laptop and mobile and easy to use with some cool animations and working module a download option to download the QR within seconds.",
    tags: ["React", "QR Code API", "JavaScript"],
    github: "https://github.com/vipulofficial206/QRGenerator",
    live: null,
    icon: <Code2 className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&q=80&w=800"
  }
];

export const SKILLS = [
  { category: "Frontend", items: ["React.js", "TypeScript", "JavaScript (ES6+)", "Tailwind CSS", "Vite", "HTML5/CSS3"] },
  { category: "ML & Deep Learning", items: ["Python", "TensorFlow / Keras", "PyTorch", "Scikit-learn", "Computer Vision (CNN / Edge AI)", "FAISS & RAG", "LLMs & Gemini API", "FastAPI"] },
  { category: "Backend & DB", items: ["Java 21", "Spring Boot 3", "Spring Security", "Node.js", "Express.js", "WebSockets / Socket.io", "WebRTC", "REST APIs", "MongoDB", "MySQL / SQL"] },
  { category: "Tools & Others", items: ["Three.js", "Git / GitHub", "JWT & BCrypt", "Axios", "Recharts", "DevOps Basics"] }
];

export const CERTIFICATIONS = [
  { 
    title: "Devops, Agile & Design Thinking", 
    issuer: "IBM", 
    year: "2025",
    link: "https://courses.vit.skillsnetwork.site/certificates/773243bbcbc6468297fa7bf267fcb5fb",
    icon: <Cpu className="w-5 h-5" />
  },
  { 
    title: "DevOps Fundamentals", 
    issuer: "IBM", 
    year: "2025",
    link: "https://courses.vit.skillsnetwork.site/certificates/31c1497e4c234ee48e9aeff8fe18ba3f",
    icon: <Database className="w-5 h-5" />
  },
  { 
    title: "Web Development", 
    issuer: "Smarted", 
    year: "2025",
    link: "https://drive.google.com/file/d/1SAyQtBvNY2Uzy0javlwFPAatS_qJv3Yq/view?usp=sharing",
    icon: <Layout className="w-5 h-5" />
  },
  { 
    title: "IBM-DevOps", 
    issuer: "Prolearn / Adroit Technologies", 
    year: "2025",
    link: "https://drive.google.com/file/d/1SAyQtBvNY2Uzy0javlwFPAatS_qJv3Yq/view?usp=sharing",
    icon: <Code2 className="w-5 h-5" />
  }
];

export const EDUCATION = [
  { degree: "B.Tech in Computer Science & Engineering", school: "VIT-AP University", period: "2023 – 2027", grade: "8.35 CGPA" },
  { degree: "Senior Secondary (XII), Science", school: "MPC", period: "2021 – 2023", grade: "93%" }
];

export const GITHUB_STATS = [
  { label: "Repositories", value: "20+", icon: <Database className="w-4 h-4" /> },
  { label: "Hackathons", value: "25+", icon: <Code2 className="w-4 h-4" /> },
  { label: "Practical Experience", value: "1+ Years", icon: <Cpu className="w-4 h-4" /> },
];

export const SOCIAL_LINKS = [
  { id: 'github', label: 'GitHub', url: 'https://github.com/vipulofficial206' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/thamminana-vipul-588024327' },
  { id: 'email', label: 'Email', url: 'mailto:thamminanavipul@gmail.com' }
];
