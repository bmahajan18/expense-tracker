import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../../Config/api';
import bg from '../../img/bg.png';

const Register = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Validate passwords match
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            setLoading(false);
            return;
        }

        // Validate password length
        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            setLoading(false);
            return;
        }

        try {
            console.log('Attempting registration to:', `${API_URL}/register`);
            const response = await axios.post(`${API_URL}/register`, {
                username: formData.username,
                email: formData.email,
                password: formData.password
            }, {
                timeout: 10000 // 10 second timeout
            });
            
            console.log('Registration response:', response.data);
            
            // Store token and user data
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
            
            // Redirect to dashboard
            navigate('/');
            window.location.reload();
        } catch (err) {
            console.error('Registration error:', err);
            if (err.code === 'ECONNABORTED') {
                setError('Request timed out - is the backend running?');
            } else if (err.response) {
                setError(err.response.data?.message || 'Registration failed: ' + err.response.status);
            } else if (err.request) {
                setError('Cannot connect to server - make sure backend is running on port 5001');
            } else {
                setError('Registration failed: ' + err.message);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <RegisterPageStyled>
            <div className="auth-container">
                <div className="auth-form">
                    <h2>Create Account</h2>
                    <p>Start tracking your expenses today</p>
                    
                    {error && <div className="error-message">{error}</div>}
                    
                    <form onSubmit={handleSubmit}>
                        <div className="input-group">
                            <label htmlFor="username">Username</label>
                            <input
                                type="text"
                                id="username"
                                name="username"
                                value={formData.username}
                                onChange={handleChange}
                                placeholder="Choose a username"
                                required
                                minLength={3}
                            />
                        </div>
                        
                        <div className="input-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                required
                            />
                        </div>
                        
                        <div className="input-group">
                            <label htmlFor="password">Password</label>
                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create a password"
                                required
                                minLength={6}
                            />
                        </div>
                        
                        <div className="input-group">
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm your password"
                                required
                            />
                        </div>
                        
                        <button type="submit" disabled={loading}>
                            {loading ? 'Creating Account...' : 'Create Account'}
                        </button>
                    </form>
                    
                    <p className="auth-link">
                        Already have an account? <Link to="/login">Sign in</Link>
                    </p>
                </div>
            </div>
        </RegisterPageStyled>
    );
};

const RegisterPageStyled = styled.div`
    min-height: 100vh;
    background-image: url(${bg});
    background-size: cover;
    background-position: center;
    display: flex;
    align-items: center;
    justify-content: center;
    
    .auth-container {
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        padding: 20px;
    }
    
    .auth-form {
        background: #fff;
        padding: 2.5rem;
        border-radius: 20px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        width: 100%;
        max-width: 420px;
        
        h2 {
            text-align: center;
            margin-bottom: 0.5rem;
            color: #333;
        }
        
        > p {
            text-align: center;
            color: #666;
            margin-bottom: 2rem;
        }
        
        .error-message {
            background: #fee;
            color: #c00;
            padding: 0.75rem;
            border-radius: 8px;
            margin-bottom: 1rem;
            text-align: center;
            font-size: 0.9rem;
        }
        
        form {
            display: flex;
            flex-direction: column;
            gap: 1.25rem;
            
            .input-group {
                display: flex;
                flex-direction: column;
                gap: 0.5rem;
                
                label {
                    font-weight: 500;
                    color: #444;
                    font-size: 0.9rem;
                }
                
                input {
                    padding: 0.875rem 1rem;
                    border: 2px solid #e0e0e0;
                    border-radius: 10px;
                    font-size: 1rem;
                    transition: all 0.3s ease;
                    
                    &:focus {
                        outline: none;
                        border-color: #4caf50;
                        box-shadow: 0 0 0 3px rgba(76, 175, 80, 0.1);
                    }
                    
                    &::placeholder {
                        color: #aaa;
                    }
                }
            }
            
            button {
                padding: 1rem;
                background: #4caf50;
                color: white;
                border: none;
                border-radius: 10px;
                font-size: 1rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                margin-top: 0.5rem;
                
                &:hover:not(:disabled) {
                    background: #43a047;
                    transform: translateY(-2px);
                }
                
                &:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }
            }
        }
        
        .auth-link {
            text-align: center;
            margin-top: 1.5rem;
            color: #666;
            
            a {
                color: #4caf50;
                font-weight: 600;
                text-decoration: none;
                
                &:hover {
                    text-decoration: underline;
                }
            }
        }
    }
`;

export default Register;
