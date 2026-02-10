import { motion } from 'framer-motion';
import { FaCode, FaServer, FaMobileAlt } from 'react-icons/fa';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    About <span>Me</span>
                </motion.h2>

                <div className="about-content">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="about-text"
                    >
                        <p>
                            Innovative developer with a strong focus on Artificial Intelligence, Machine Learning, and IoT solutions.
                            My work spans from software-based neural networks to hardware-integrated systems, solving real-world problems through code.
                        </p>
                        <p>
                            You can find my open-source contributions and code repositories on GitHub at <a href="https://github.com/yashsinghal14" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-color)' }}>yashsinghal14</a>.
                        </p>

                        <div className="stats-container">
                            <div className="stat-item">
                                <h3>3+</h3>
                                <p>Domains (AI/Web/IoT)</p>
                            </div>
                            <div className="stat-item">
                                <h3>4+</h3>
                                <p>Featured Projects</p>
                            </div>
                            <div className="stat-item">
                                <h3>100%</h3>
                                <p>Commitment</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="about-cards"
                    >
                        <div className="feature-card">
                            <FaCode className="feature-icon" />
                            <h3>AI & ML</h3>
                            <p>Developing neural networks and computer vision systems.</p>
                        </div>
                        <div className="feature-card">
                            <FaServer className="feature-icon" />
                            <h3>Web Dev</h3>
                            <p>Building interactive apps with React and Streamlit.</p>
                        </div>
                        <div className="feature-card">
                            <FaMobileAlt className="feature-icon" />
                            <h3>IoT & Hardware</h3>
                            <p>Integrating sensors and embedded systems like ESP32.</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
