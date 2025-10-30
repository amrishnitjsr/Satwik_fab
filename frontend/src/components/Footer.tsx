import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer: React.FC = () => {

    return (
        <footer className="footer">
            <div className="footer-main">
                <div className="container">
                    <div className="footer-content">
                        {/* Company Info */}
                        <div className="footer-section company-section">
                            <div className="footer-logo">
                                <div className="logo">
                                    <div className="logo-icon">
                                        <span className="color-block orange"></span>
                                        <span className="color-block blue"></span>
                                        <span className="color-block pink"></span>
                                        <span className="color-block green"></span>
                                    </div>
                                </div>
                                <span className="brand-text">Swastik Prefab Pvt. Ltd.</span>
                            </div>
                            <p className="company-description">
                                Swastik Prefab Pvt. Ltd.is a pre-engineered Buildings (PEB) manufacturing company having significant experienced and extremely qualified professionals in the industry.
                            </p>
                            <div className="social-icons">
                                <button className="social-link facebook">f</button>
                                <button className="social-link instagram">📷</button>
                            </div>
                        </div>

                        {/* Information Links */}
                        <div className="footer-section info-section">
                            <h4 className="section-title">INFORMATION</h4>
                            <ul className="footer-links">
                                <li><Link to="/" className="nav-link-footer">. Home</Link></li>
                                <li><Link to="/about" className="nav-link-footer">. About Us</Link></li>
                                <li><Link to="/services" className="nav-link-footer">. Services</Link></li>
                                <li><Link to="/projects" className="nav-link-footer">. Projects</Link></li>
                                <li><Link to="/contact" className="nav-link-footer">. Contact</Link></li>
                            </ul>
                        </div>

                        {/* Reach Us */}
                        <div className="footer-section contact-section">
                            <h4 className="section-title">REACH US</h4>
                            <div className="contact-details">
                                <p>A-44, A, Sector 19, ( Behind McDonald )</p>
                                <p>Noida-201301. District-Gautam Buddh Nagar (U.P.)</p>
                                <p>Ph.:- 0120-4750213.</p>
                                <p>Mobile : 9662548089 ,8299366974</p>
                                <p>Email Id:- support@swastikprefab.co.in</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="footer-bottom">
                <div className="container">
                    <div className="footer-bottom-content">
                        <div className="copyright">
                            <p>&copy; {new Date().getFullYear()} Swastik Prefab Pvt. Ltd. All rights reserved.</p>
                        </div>
                        <div className="powered-by">
                            <p>Powered By <a href="https://hexatechnology.in/" target="_blank" rel="noopener noreferrer" className="powered-link">Hexa Technology</a></p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;