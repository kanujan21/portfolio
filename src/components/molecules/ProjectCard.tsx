import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import './ProjectCard.css';

interface ProjectCardProps {
    title: string;
    technologies: string[];
    githubUrl: string;
    liveUrl: string;
    description?: string;
    index?: number;
    images?: string[];
}

const ProjectCard: React.FC<ProjectCardProps> = ({
    title,
    technologies,
    githubUrl,
    liveUrl,
    index = 0,
    images = [],
}) => {
    const [currentImageIndex, setCurrentImageIndex] = React.useState(0);

    React.useEffect(() => {
        if (images.length <= 1) return;

        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % images.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [images]);

    const gradients = [
        'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
        'linear-gradient(135deg, #0f3460 0%, #1a1a2e 100%)',
        'linear-gradient(135deg, #1b2838 0%, #0f2027 100%)',
        'linear-gradient(135deg, #141e30 0%, #243b55 100%)',
        'linear-gradient(135deg, #0c1821 0%, #1b2838 100%)',
        'linear-gradient(135deg, #1a1a2e 0%, #0f3460 100%)',
        'linear-gradient(135deg, #0f2027 0%, #203a43 100%)',
        'linear-gradient(135deg, #1b2838 0%, #141e30 100%)',
        'linear-gradient(135deg, #16213e 0%, #1a1a2e 100%)',
    ];

    return (
        <div className="portfolio-card">
            <div
                className="card-image"
                style={{ background: gradients[index % gradients.length] }}
            >
                {images.length > 0 ? (
                    images.map((img, i) => (
                        <div
                            key={i}
                            className={`project-image-slide ${i === currentImageIndex ? 'active' : ''}`}
                            style={{ backgroundImage: `url(${img})` }}
                        />
                    ))
                ) : (
                    <div className="card-pattern">
                        <div className="pattern-line"></div>
                        <div className="pattern-line"></div>
                        <div className="pattern-line"></div>
                    </div>
                )}
            </div>
            <div className="card-overlay">
                <div className="overlay-content">
                    <h3 className="card-title">{title}</h3>
                    <div className="card-tags">
                        {technologies.map(tag => <span key={tag}>{tag}</span>)}
                    </div>
                    <div className="card-actions">
                        <a href={githubUrl} className="card-action-btn">
                            <Github size={18} />
                        </a>
                        <a href={liveUrl} className="card-action-btn">
                            <ExternalLink size={18} />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProjectCard;
