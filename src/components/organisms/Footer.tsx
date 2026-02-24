import React from 'react';
import { Heart } from 'lucide-react';
import Text from '../atoms/Text';
import useScrollReveal from '../../hooks/useScrollReveal';
import './Footer.css';

const Footer: React.FC = () => {
    useScrollReveal();

    return (
        <footer className="footer">
            <div className="footer-divider"></div>
            <div className="container footer-content reveal">
                <Text variant="p" color="muted" className="footer-copy">
                    &copy; {new Date().getFullYear()} Saravanapavan Kanujan. Made with{' '}
                    <Heart size={14} className="footer-heart" /> All rights reserved.
                </Text>
            </div>
        </footer>
    );
};

export default Footer;
