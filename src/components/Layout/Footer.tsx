import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div className="footer-logo">Port<span>folio</span></div>
                <p className="footer-text">© {new Date().getFullYear()} All rights reserved.</p>
                <div className="social-links">
                    <a href="https://github.com/yashsinghal14" target="_blank" rel="noopener noreferrer" className="social-icon"><FaGithub /></a>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon"><FaLinkedin /></a>
                    <a href="#" target="_blank" rel="noopener noreferrer" className="social-icon"><FaTwitter /></a>
                    <a href="mailto:yashdev019@gmail.com" className="social-icon"><FaEnvelope /></a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
