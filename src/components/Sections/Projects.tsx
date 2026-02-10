import { motion } from 'framer-motion';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: "GITA-GPT",
            description: "AI-powered Q&A web app using RAG to answer questions based on the Bhagavad Gita. Implements semantic search with Sentence Transformers, ChromaDB for vector retrieval, and a FastAPI backend with Groq LLM.",
            image: "https://placehold.co/600x400/0a0a0a/f59e0b?text=GITA-GPT",
            tags: ["FastAPI", "ChromaDB", "Groq LLM", "RAG"],
            github: "https://github.com/yashsinghal14",
        },
        {
            title: "Paste App",
            description: "A fast and efficient web-based Paste App built with React and Vite. Features a clean UI with Tailwind CSS, Redux for state management, and React Router for seamless navigation.",
            image: "https://placehold.co/600x400/0a0a0a/3b82f6?text=Paste+App",
            tags: ["React", "Vite", "Redux", "Tailwind CSS"],
            github: "https://github.com/yashsinghal14",
        },
        {
            title: "Curve Project",
            description: "A multi-component project featuring a GenAI-powered backend (Node.js/Express), a React frontend, and a standalone Tic-Tac-Toe game. Designed with a modular architecture.",
            image: "https://placehold.co/600x400/0a0a0a/10b981?text=Curve+Project",
            tags: ["Node.js", "React", "GenAI", "Modular"],
            github: "https://github.com/yashsinghal14",
        },
        {
            title: "IoT-based Fault Detection System",
            description: "Real-time electrical fault detection using ESP32 and sensors. Features Firebase synchronization, a companion Android app for alerts, and achieves >95% cloud sync accuracy.",
            image: "https://placehold.co/600x400/0a0a0a/ef4444?text=IoT+Fault+Detection",
            tags: ["ESP32", "Firebase", "Android", "IoT"],
            github: "https://github.com/yashsinghal14",
        },

    ];

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    Featured <span>Projects</span>
                </motion.h2>

                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="project-card"
                        >
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                                <div className="project-overlay">
                                    <div className="project-links">
                                        <a href={project.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Code">
                                            <FaGithub /> View Code
                                        </a>
                                    </div>
                                </div>
                            </div>

                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.map((tag, idx) => (
                                        <span key={idx}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
