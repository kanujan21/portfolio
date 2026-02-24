import { useEffect } from 'react';

const useScrollReveal = () => {
    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px',
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');

                    // Trigger staggered children animation
                    const staggerChildren = entry.target.querySelectorAll('.stagger-child');
                    staggerChildren.forEach((child, index) => {
                        (child as HTMLElement).style.transitionDelay = `${index * 0.1}s`;
                        child.classList.add('active');
                    });
                }
            });
        }, observerOptions);

        const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-rotate');
        elements.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);
};

export default useScrollReveal;
