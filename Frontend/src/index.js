import React from 'react';
import ReactDom from 'react-dom/client';
import App from './App';
import {GlobalStyles} from "./Styles/GloabalStyle";
import {GlobalProvider} from "./Context/globalContext";

// Configure axios to use backend directly
import axios from 'axios';
axios.defaults.baseURL = 'http://localhost:5001';

const root=ReactDom.createRoot(document.getElementById('root'));
root.render(
    <React.StrictMode>
        <GlobalStyles/>
        <GlobalProvider>
            <App/>
        </GlobalProvider>
    </React.StrictMode>
);
