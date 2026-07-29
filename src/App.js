import './App.css';
import Main from './components/MainComponent';
import { BrowserRouter } from 'react-router-dom'
import RouteChangeTracker from './RouteChangeTracker';
import ReactGA from 'react-ga4';
import React, { useEffect } from 'react';

const TRACKING_ID = process.env.REACT_APP_GA_ID || 'G-77YRBG4TT5';
if (TRACKING_ID) {
    ReactGA.initialize(TRACKING_ID);
}

function App() {
    useEffect(() => {
        if (TRACKING_ID) {
            ReactGA.send({ hitType: 'pageview', page: window.location.pathname + window.location.search });
        }
    }, [])
    return (
        <BrowserRouter>
            <Main />
            <RouteChangeTracker />
        </BrowserRouter>
    );
}

export default App;
