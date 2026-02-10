import { motion } from 'framer-motion';
import {
    FaReact, FaBrain, FaMicrochip, FaRobot, FaDatabase, FaCode, FaNodeJs
} from 'react-icons/fa';
import {
    SiPandas, SiScikitlearn, SiStreamlit, SiOpencv, SiTensorflow,
    SiFastapi, SiRedux, SiTailwindcss, SiFirebase,
    SiMongodb, SiJavascript, SiTypescript
} from 'react-icons/si';
import './Skills.css';

const Skills = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    const skillsData = [
        {
            category: "AI & Machine Learning",
            skills: [
                { name: "Deep Learning", icon: <FaBrain /> },
                { name: "Generative AI (RAG)", icon: <FaRobot /> },
                { name: "Computer Vision", icon: <SiOpencv /> },
                { name: "TensorFlow", icon: <SiTensorflow /> },
                { name: "Scikit-learn", icon: <SiScikitlearn /> },
                { name: "Pandas", icon: <SiPandas /> },
            ]
        },
        {
            category: "Web Development",
            skills: [
                { name: "React", icon: <FaReact /> },
                { name: "Node.js", icon: <FaNodeJs /> },
                { name: "JavaScript", icon: <SiJavascript /> },
                { name: "TypeScript", icon: <SiTypescript /> },
                { name: "MongoDB", icon: <SiMongodb /> },
                { name: "Backend Integration", icon: <FaDatabase /> },
                { name: "FastAPI", icon: <SiFastapi /> },
                { name: "Streamlit", icon: <SiStreamlit /> },
                { name: "Tailwind CSS", icon: <SiTailwindcss /> },
                { name: "Redux", icon: <SiRedux /> },
            ]
        },
        {
            category: "IoT & Hardware",
            skills: [
                { name: "ESP32", icon: <FaMicrochip /> },
                { name: "Embedded Systems", icon: <FaCode /> },
                { name: "Firebase IoT", icon: <SiFirebase /> },
                { name: "Sensors", icon: <FaMicrochip /> },
            ]
        }
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    Technical <span>Skills</span>
                </motion.h2>

                <div className="skills-grid">
                    {skillsData.map((category, index) => (
                        <motion.div
                            key={index}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={containerVariants}
                            className="skill-category"
                        >
                            <h3>{category.category}</h3>
                            <div className="skills-list">
                                {category.skills.map((skill, idx) => (
                                    <motion.div
                                        key={idx}
                                        variants={itemVariants}
                                        className="skill-item"
                                    >
                                        <div className="skill-icon">{skill.icon}</div>
                                        <span className="skill-name">{skill.name}</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
