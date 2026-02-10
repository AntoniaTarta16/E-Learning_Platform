import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';
import SearchBar from '../search-bar/SearchBar';

const Navbar = () => {
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));
    const isProfessor = user?.role === 'professor';

    return (
        <nav className="navbar">
            <div className="navbar-left">
                <img
                    src="/logo.png"
                    alt="Logo"
                    className="logo-image"
                    onClick={() => navigate('/')}
                />
                <div className="navbar-links">
                    <span onClick={() => navigate('/')}>Home</span>
                    <span onClick={() => navigate('/courses')}>Courses</span>
                    <span onClick={() => navigate('/contact')}>Contact</span>
                </div>
                <SearchBar />
            </div>

            {!user ? (
                <button className="button" onClick={() => navigate('/login')}>
                    Log In
                </button>
            ) : (
                <div className="navbar-right">
                    <img
                        src="/chat.png"
                        alt="Chat bot"
                        className="chat-icon"
                        onClick={() => navigate('/chat')}
                    />
                    <button className="button" onClick={() => {
                        localStorage.removeItem('token');
                        localStorage.removeItem('user');
                        navigate('/login');
                    }}>
                        Logout
                    </button>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
