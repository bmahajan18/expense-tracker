import styled from "styled-components";
import bg from "./img/bg.png";
import { MainLayout } from "./Styles/layout";
import Orb from "./Components/Orb/orb";
import Navigation from "./Components/Navigation/navigation";
import React, { useMemo, useState, useEffect } from "react";
import Dashboard from "./Components/Dashboard/dashboard";
import Expenses from "./Components/Expenses/expenses";
import Incomes from "./Components/Incomes/incomes";
import History from "./Components/History/history";
import Login from "./Components/Login/login";
import Register from "./Components/Register/register";
import axios from 'axios';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Check if user is authenticated
const isAuthenticated = () => {
    const token = localStorage.getItem('token');
    return !!token;
};

// Protected Route component
const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated()) {
        return <Navigate to="/login" replace />;
    }
    return children;
};

// Auth Route component (redirect if already logged in)
const AuthRoute = ({ children }) => {
    if (isAuthenticated()) {
        return <Navigate to="/" replace />;
    }
    return children;
};

function App() {
    const [active, setActive] = useState(1);
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Check for existing user on mount
        const userData = localStorage.getItem('user');
        if (userData) {
            setUser(JSON.parse(userData));
        }
    }, []);

    const orbMemo = useMemo(() => {
        return <Orb />;
    }, []);

    const displayData = () => {
        switch (active) {
            case 1:
                return <Dashboard />;
            case 2:
                return <History />;
            case 3:
                return <Incomes />;
            case 4:
                return <Expenses />;
            default:
                return <Dashboard />;
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        window.location.href = '/login';
    };

    return (
        <Router>
            <AppStyled className="App">
                {orbMemo}
                <MainLayout>
                    <Navigation 
                        active={active} 
                        setActive={setActive} 
                        user={user}
                        onLogout={handleLogout}
                    />
                    <main>
                        <Routes>
                            <Route path="/login" element={
                                <AuthRoute>
                                    <Login setUser={setUser} />
                                </AuthRoute>
                            } />
                            <Route path="/register" element={
                                <AuthRoute>
                                    <Register setUser={setUser} />
                                </AuthRoute>
                            } />
                            <Route path="/" element={
                                <ProtectedRoute>
                                    {displayData()}
                                </ProtectedRoute>
                            } />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </main>
                </MainLayout>
            </AppStyled>
        </Router>
    );
}

const AppStyled = styled.div`
    height: 100vh;
    background-image: url(${bg});
    position: relative;
    main {
        flex: 1;
        background: rgba(252, 246, 249, 0.78);
        border: 3px solid #FFFFFF;
        backdrop-filter: blur(4.5px);
        border-radius: 32px;
        overflow-x: hidden;
        &::-webkit-scrollbar {
            width: 0;
        }
    }
`;

export default App;