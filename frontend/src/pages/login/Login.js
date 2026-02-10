import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCourses } from '../../context/CoursesContext';
import './Login.css';


const Login = () => {
    const navigate = useNavigate();
    const { refreshCourses } = useCourses();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            setError('Both email and password are required');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            if (!response.ok) {
                throw new Error('Login failed');
            }

            const data = await response.json();
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify({ role: data.role, id: data.id }));

            setError('');
            refreshCourses?.();
            navigate('/courses');
        } catch (err) {
            console.error('Login error:', err);
            setError('Invalid email or password');
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h1>WELCOME!</h1>
                <form onSubmit={handleLogin}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    {error && <p className="error">{error}</p>}

                    <button className="login-btn" type="submit">Login</button>
                </form>

                <p className="signup-text">
                    Don’t have an account?{" "}
                    <span className="signup-link" onClick={() => navigate('/register')}>
                        Sign Up
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Login;
