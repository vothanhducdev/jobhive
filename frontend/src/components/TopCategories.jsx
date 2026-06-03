import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChartLine, faBullhorn, faHeadset, faUsers, faCode, faUniversity, faBuilding, faCalculator, faQuestionCircle, faPenRuler, faTruck, faUtensils, faStethoscope, faHardHat, faIndustry, faGavel, faShoppingCart, faStore, faFileContract, faBriefcase, faPalette, faMusic, faPlane, faFilm, faGraduationCap, faCar, faGasPump, faWrench, faFlask, faGlobe, faSeedling } from '@fortawesome/free-solid-svg-icons';


import '../assets/css/TopCategories.css';
import axiosClient from '../utils/axiosClient';
import LoadingSpinner from './LoadingSpinner';

// NOTE: Please install react-countup and react-intersection-observer for the number animation to work.
// You can install them by running: npm install react-countup react-intersection-observer

// Map category names to their corresponding icons
const getCategoryIcon = (categoryName) => {
    const lowerCaseCategoryName = categoryName.toLowerCase();

    // Map of keywords to icons for flexible matching
    const keywordIconMap = [
        { keywords: ['business', 'sales', 'commerce'], icon: faChartLine },
        { keywords: ['marketing', 'pr', 'advertising', 'communications'], icon: faBullhorn },
        { keywords: ['customer service', 'customer care', 'consulting'], icon: faHeadset },
        { keywords: ['human resources', 'hr', 'administration'], icon: faUsers },
        { keywords: ['it', 'information technology', 'software', 'programming', 'developer', 'technology'], icon: faCode },
        { keywords: ['finance', 'banking', 'insurance', 'securities', 'investment'], icon: faUniversity },
        { keywords: ['real estate'], icon: faBuilding },
        { keywords: ['accounting', 'auditing', 'tax'], icon: faCalculator },
        { keywords: ['design', 'creative', 'art'], icon: faPenRuler },
        { keywords: ['transportation', 'logistics', 'supply chain', 'delivery'], icon: faTruck },
        { keywords: ['restaurant', 'hotel', 'tourism', 'hospitality'], icon: faUtensils },
        { keywords: ['education', 'training', 'teaching'], icon: faGraduationCap },
        { keywords: ['healthcare', 'medical', 'pharmaceutical', 'doctor', 'nurse'], icon: faStethoscope },
        { keywords: ['construction', 'architecture'], icon: faHardHat },
        { keywords: ['manufacturing', 'production', 'industrial'], icon: faIndustry },
        { keywords: ['legal', 'law', 'lawyer'], icon: faGavel },
        { keywords: ['e-commerce', 'online retail'], icon: faShoppingCart },
        { keywords: ['retail'], icon: faStore },
        { keywords: ['contract', 'part-time', 'freelance'], icon: faFileContract },
        { keywords: ['job', 'career'], icon: faBriefcase },
        { keywords: ['fine arts'], icon: faPalette },
        { keywords: ['music'], icon: faMusic },
        { keywords: ['travel'], icon: faPlane },
        { keywords: ['entertainment'], icon: faFilm },
        { keywords: ['automotive'], icon: faCar },
        { keywords: ['oil & gas'], icon: faGasPump },
        { keywords: ['mechanical'], icon: faWrench },
        { keywords: ['chemical'], icon: faFlask },
        { keywords: ['import & export'], icon: faGlobe },
        { keywords: ['agriculture'], icon: faSeedling }
    ];

    for (const entry of keywordIconMap) {
        for (const keyword of entry.keywords) {
            if (lowerCaseCategoryName.includes(keyword)) {
                return entry.icon;
            }
        }
    }

    return faQuestionCircle; // Default icon if no match is found
};

const TopCategories = () => {
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCategories = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await axiosClient.get('categories');
                setCategories(response.data);
            } catch (err) {
                console.error("Error fetching categories:", err);
                if (err.response) {
                    setError(`Failed to fetch categories: ${err.response.status} - ${err.response.statusText || JSON.stringify(err.response.data)}`);
                } else if (err.request) {
                    setError("Failed to fetch categories: No response from server. Please ensure backend is running.");
                } else {
                    setError(`Failed to fetch categories: ${err.message}`);
                }
            } finally {
                setLoading(false);
            }
        };
        fetchCategories();
    }, []);

    if (loading) {
        return <div className="text-center"><LoadingSpinner /></div>;
    }

    if (error) {
        return <p className="text-center text-danger">{error}</p>;
    }

    return (
        <Container as="section" className="top-categories-container py-5">
            <div className="top-categories-header">
                <h2>Top Featured Categories</h2>
                <p>Looking for a new job? See the job list <a href="/jobs">here</a></p>
            </div>
            <Row className="g-4">
                {categories
                    .filter(category => category.name !== 'Government & Public Sector')
                    .map((category) => (
                    <Col key={category.id} xs={12} sm={6} md={4} lg={3}>
                        <div className="category-card h-100">
                            <div className="category-icon">
                                <FontAwesomeIcon icon={getCategoryIcon(category.name)} />
                            </div>
                            <h4>{category.name}</h4>
                        </div>
                    </Col>
                ))}
            </Row>
        </Container>
    );
};

export default TopCategories;