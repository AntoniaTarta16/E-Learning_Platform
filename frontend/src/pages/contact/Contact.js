import React from 'react';
import './Contact.css';

const Contact = () => {
    return (
        <div className="contact-container">
            <h1 className="contact-title">CONTACT US!</h1>

            <div className="contact-content">
                <img src="/operator1.png" alt="Support Agent" className="contact-image" />

                <div className="contact-details">
                    <div className="contact-item">
                        <img src="/mail.png" alt="Email" className="icon" />
                        <span>contact@knowawave.com</span>
                    </div>
                    <div className="contact-item">
                        <img src="/phone.png" alt="Phone" className="icon" />
                        <span>+44 7401356055</span>
                    </div>
                </div>

                <img src="/operator2.png" alt="Support Agentt" className="contact-image" />
            </div>
        </div>
    );
};

export default Contact;
