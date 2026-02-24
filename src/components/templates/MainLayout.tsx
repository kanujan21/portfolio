import React from 'react';
import Navbar from '../organisms/Navbar';
import Footer from '../organisms/Footer';
import CustomCursor from '../atoms/CustomCursor';
import PageTransition from '../atoms/PageTransition';
import './MainLayout.css';

interface MainLayoutProps {
    children: React.ReactNode;
}

const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
    return (
        <div className="main-layout">
            <CustomCursor />
            <Navbar />
            <main className="content">
                <PageTransition>
                    {children}
                </PageTransition>
            </main>
            <Footer />
        </div>
    );
};

export default MainLayout;
