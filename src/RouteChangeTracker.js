import React from 'react'
import { withRouter } from 'react-router-dom';
import ReactGA from 'react-ga4';

const TRACKING_ID = process.env.REACT_APP_GA_ID || 'G-77YRBG4TT5';

const RouteChangeTracker = ({ history }) => {

    history.listen((location) => {
        if (TRACKING_ID) {
            ReactGA.send({ hitType: 'pageview', page: location.pathname });
        }
    });

    return <div></div>;
};

export default withRouter(RouteChangeTracker);