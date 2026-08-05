import React, { useState } from 'react';
import styled from 'styled-components';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { API_URL } from '../../Config/api';
import bg from '../../img/bg.png';

const Login = () => {
    const [formData, setFormData] = useState({
        email: '',
        password: ''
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

        try {
            console.log('Attempting login to:', `${API_URL}/login`);
            const response = await axios.post(`${API_URL}/login`, formData);
            
            // Store token and user data
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('user', JSON.stringify(response.data.user));
            
            // Redirect to dashboard
            navigate('/');
            window.location.reload();
        } catch (err) {
            console.error('Login error:', err);
            setError(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <LoginPageStyled>
            <div className="auth-container">
                <div className="auth-form">
                    <h2>Welcome Back</h2>
                    <p>Sign in to manage your expenses</p>
                    
                    {error && <div className="error-message">{error}</div>}
                    
                    <form onSubmit={handleSubmit}>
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
                                placeholder="Enter your password"
                                required
                            />
                        </div>
                        
                        <button type="submit" disabled={loading}>
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>
                    
                    <p className="auth-link">
                        Don't have an account? <Link to="/register">Sign up</Link>
                    </p>
                </div>
            </div>
        </LoginPageStyled>
    );
};

const LoginPageStyled = styled.div`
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

export default Login;
