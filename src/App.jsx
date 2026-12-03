import React, { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useConfigStore } from './store/useConfigStore';
import Home from '../src/views/Home';
import AboutPage from '../src/views/About';
import Navbar from './components/Navbar.jsx';
import GlobalBackground from './components/GlobalBackground.jsx';

const App = () => {
    const { theme } = useConfigStore();

    useEffect(() => {
        const normalizedTheme = theme === 'cyber' ? 'warm' : theme;
        document.documentElement.setAttribute('data-theme', normalizedTheme);
    }, [theme]);

    return (
        <div className="relative min-h-screen overflow-x-clip">
            <GlobalBackground />
            <Navbar />
            <div className="w-full">
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<AboutPage />} />
                </Routes>
            </div>
        </div>
    );
};

export default App;
