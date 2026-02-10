import { motion } from 'framer-motion';
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const name = formData.get('name');
        const email = formData.get('email');
        const message = formData.get('message');

        const subject = `Portfolio Contact from ${name}`;
        const body = `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`;

        window.location.href = `mailto:yashdev019@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    };

    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="section-title"
                >
                    Get In <span>Touch</span>
                </motion.h2>

                <div className="contact-content">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="contact-info"
                    >
                        <h3>Let's Talk</h3>
                        <p>
                            I'm currently open to new opportunities and collaborations.
                            Whether you have a question or just want to say hi, I'll try my best to get back to you!
                        </p>

                        <div className="info-item">
                            <div className="icon-box">
                                <FaEnvelope />
                            </div>
                            <div className="info-text">
                                <h4>Email</h4>
                                <a href="mailto:yashdev019@gmail.com" style={{ color: 'inherit', textDecoration: 'none' }}>
                                    <p>yashdev019@gmail.com</p>
                                </a>
                            </div>
                        </div>

                        <div className="info-item">
                            <div className="icon-box">
                                <FaMapMarkerAlt />
                            </div>
                            <div className="info-text">
                                <h4>Location</h4>
                                <p>Uttar Pradesh,India</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.form
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="contact-form"
                        onSubmit={handleSubmit}
                    >
                        <div className="form-group">
                            <input type="text" name="name" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <input type="email" name="email" placeholder="Your Email" required />
                        </div>
                        <div className="form-group">
                            <textarea name="message" placeholder="Your Message" rows={5} required></textarea>
                        </div>
                        <button type="submit" className="submit-btn">
                            Send Message <FaPaperPlane />
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
