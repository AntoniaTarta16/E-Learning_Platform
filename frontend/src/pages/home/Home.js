import React from 'react';
import './Home.css';

const Home = () => {
    return (
        <div className="home-container">
            <img src="/homepage.jpg" alt="E-learning" className="home-image" />
            <div className="home-text">
                Learn New Skills. Anytime, Anywhere!
            </div>
        </div>
    );
};

export default Home;
