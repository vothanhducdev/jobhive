import { useState, useEffect, useRef } from 'react';
import '../assets/css/FeaturedBrands.css';
import axiosClient from '../utils/axiosClient';
import LoadingSpinner from './LoadingSpinner';

// Add the cover images to the `src/assets/img/` 
import fptCover from '../assets/img/fpt.png';
import tikiCover from '../assets/img/tiki.png';
import kmsCover from '../assets/img/kms.png';
import vngCover from '../assets/img/vng.png';
import techcombankCover from '../assets/img/tech.png';


// --- JOB DETAIL POPUP COMPONENT ---
const JobDetailPopup = ({ company, position, occupations, loading, onMouseLeave, onMouseEnter }) => {
    if (!company || !position.visible) return null;

    return (
      <div
        className="featured-job-detail-popup"
        style={{ top: position.top, left: position.left }}
        onMouseLeave={onMouseLeave}
        onMouseEnter={onMouseEnter}
      >
        <div className="popup-header">
            <div
                className="d-flex align-items-center justify-content-center rounded popup-logo"
                style={{ backgroundColor: company.logo_color }}
            >
                <span className="fw-bold text-white">
                    {company.name.substring(0, 1)}
                </span>
            </div>
            <div>
                <h5 className="popup-company-name">{company.name}</h5>
                <p className="popup-company-industry">{company.industry || 'N/A'}</p>
            </div>
        </div>
        <div className="popup-content">
          <p className="popup-description">{company.description}</p>
          <h6 className="popup-jobs-title">Available Jobs</h6>
          {loading ? (
            <div className="text-center p-3"><LoadingSpinner /></div>
          ) : (
            <ul className="popup-jobs-list">
                {occupations.length > 0 ? (
                    occupations.map(job => (
                        <li key={job.id}>
                            <a href={`/jobs/${job.id}`}>{job.title}</a>
                            <span>{job.location?.name || 'N/A'}</span>
                        </li>
                    ))
                ) : (
                    <li><p className="text-muted small">No open positions at the moment.</p></li>
                )}
            </ul>
          )}
        </div>
        <div className="popup-footer">
            <a href="#" className="view-all-jobs-btn">View all {company.occupations_count}+ jobs</a>
        </div>
      </div>
    );
};

// 
const generateColorFromName = (name) => {
    if (!name) return `hsl(0, 70%, 80%)`;
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
        hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    const h = hash % 360;
    return `hsl(${h}, 70%, 80%)`;
};

// 
const companyCoverImages = {
    'fpt': fptCover,
    'tiki': tikiCover,
    'kms': kmsCover,
    'vng': vngCover,
    'techcombank': techcombankCover
};


const FeaturedBrands = () => {
    const [allCompanies, setAllCompanies] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeFilter, setActiveFilter] = useState('All');
    const [filteredCompanies, setFilteredCompanies] = useState([]);
    const [featuredCompany, setFeaturedCompany] = useState(null);
    const [otherCompanies, setOtherCompanies] = useState([]);
    const intervalRef = useRef(null); // Ref to hold the interval ID

    // --- POPUP STATE ---
    const [hoveredCompany, setHoveredCompany] = useState(null);
    const [popupPosition, setPopupPosition] = useState({ top: 0, left: 0, visible: false });
    const [popupOccupations, setPopupOccupations] = useState([]);
    const [popupLoading, setPopupLoading] = useState(false);
    const hoverTimeoutRef = useRef(null);
    const containerRef = useRef(null);

    // --- HELPER to set featured company ---
    const selectFeaturedCompany = (company, companiesList) => {
        setFeaturedCompany(company);
        setOtherCompanies(companiesList.filter(c => c.id !== company.id));
    };

    // --- Stop interval when component unmounts ---
    useEffect(() => {
        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const [companiesResponse, categoriesResponse] = await Promise.all([
                    axiosClient.get('companies'),
                    axiosClient.get('categories')
                ]);

                const hiringCompanies = companiesResponse.data.filter(c => c.occupations_count > 0);

                const companiesWithExtras = hiringCompanies.map(company => {
                    const lowerCaseName = company.name.toLowerCase();
                    const matchedKey = Object.keys(companyCoverImages).find(key => lowerCaseName.includes(key));
                    const coverImage = matchedKey ? companyCoverImages[matchedKey] : null;

                    return {
                        ...company,
                        cover: coverImage || company.cover,
                        logo_color: company.logo_color || generateColorFromName(company.name)
                    };
                });

                setAllCompanies(companiesWithExtras);
                setCategories(categoriesResponse.data);

            } catch (err) {
                console.error("Error fetching data:", err);
                let errorMessage = "Failed to fetch data.";
                if (err.response) {
                    errorMessage = `Failed to fetch data: ${err.response.status} - ${err.response.statusText}`;
                } else if (err.request) {
                    errorMessage = "Failed to fetch data: No response from server. Please ensure backend is running.";
                }
                setError(errorMessage);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    useEffect(() => {
        const companies = activeFilter === 'All'
            ? allCompanies
            : allCompanies.filter(company =>
                company.occupations?.some(occupation =>
                    occupation.category?.name === activeFilter
                )
            );

        setFilteredCompanies(companies);

        // --- CYCLING LOGIC ---
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }

        if (companies.length > 0) {
            selectFeaturedCompany(companies[0], companies); // Set initial company

            if (companies.length > 1) {
                intervalRef.current = setInterval(() => {
                    setFeaturedCompany(currentFeatured => {
                        const currentIndex = companies.findIndex(c => c.id === currentFeatured.id);
                        const nextIndex = (currentIndex + 1) % companies.length;
                        const nextCompany = companies[nextIndex];
                        setOtherCompanies(companies.filter(c => c.id !== nextCompany.id));
                        return nextCompany;
                    });
                }, 5000); // Change company every 5 seconds
            }
        } else {
            setFeaturedCompany(null);
            setOtherCompanies([]);
        }

    }, [activeFilter, allCompanies]);

    // --- Click handler to select a company ---
    const handleCompanyClick = (company) => {
        if (intervalRef.current) {
            clearInterval(intervalRef.current); // Stop auto-cycling
        }
        selectFeaturedCompany(company, filteredCompanies);
    };

    // --- POPUP LOGIC ---
    const fetchOccupations = async (companyName) => {
        setPopupLoading(true);
        try {
            const response = await axiosClient.get(`/occupations?company=${companyName}`);
            setPopupOccupations(response.data.data); // Assuming pagination response
        } catch (err) {
            console.error(`Error fetching occupations for ${companyName}:`, err);
            setPopupOccupations([]); // Clear occupations on error
        } finally {
            setPopupLoading(false);
        }
    };

    const handleCardMouseEnter = (company, event) => {
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
        }
        if (!containerRef.current || !event.currentTarget) return;

        const cardRect = event.currentTarget.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();

        const isRightColumn = event.currentTarget.closest('.other-companies-list');

        let leftPosition;
        if (isRightColumn) {
            leftPosition = cardRect.left - containerRect.left - 365;
        } else {
            leftPosition = cardRect.right - containerRect.left + 15;
        }

        setPopupPosition({
            top: cardRect.top - containerRect.top,
            left: leftPosition,
            visible: true,
        });

        setHoveredCompany(company);
        fetchOccupations(company.name);
    };

    const handleMouseLeave = () => {
        hoverTimeoutRef.current = setTimeout(() => {
            setPopupPosition({ ...popupPosition, visible: false });
            setHoveredCompany(null);
        }, 200);
    };

    const handlePopupMouseEnter = () => {
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
        }
    }


    if (loading) {
        return <div className="text-center"><LoadingSpinner /></div>;
    }

    if (error) {
        return <p className="text-center text-danger">{error}</p>;
    }

  return (
    <div 
      className="featured-brands-container" 
      ref={containerRef} 
      onMouseLeave={handleMouseLeave}
      style={{ backgroundColor: '#236842ff', padding: '40px 20px', color: 'white', borderRadius: '12px' }}
    >
      <div className="featured-brands-header">
        <div className="header-content">
          <h2 style={{ color: 'white' }}>Featured Top Brands</h2>
          <p style={{ color: '#e0e0e0' }}>Hundreds of leading brands are hiring on Jobhive</p>
        </div>
        <button className="pro-company-btn">Pro Company</button>
      </div>

      <div className="featured-brands-tabs">
        <button
            key="All"
            className={`tab-btn ${activeFilter === 'All' ? 'active' : ''}`}
            onClick={() => setActiveFilter('All')}
        >
            All
        </button>
        {categories.map(category => (
            <button
                key={category.id}
                className={`tab-btn ${activeFilter === category.name ? 'active' : ''}`}
                onClick={() => setActiveFilter(category.name)}
            >
                {category.name}
            </button>
        ))}
      </div>

      <div className="featured-brands-body">
        {featuredCompany ? (
            <div
                className="featured-company-card-large"
                onMouseEnter={(e) => handleCardMouseEnter(featuredCompany, e)}
            >
                <div className="featured-card-background" style={{backgroundImage: `url(${featuredCompany.cover || 'https://images.unsplash.com/photo-1535732759880-bbd6c743c2c6?q=80&w=2070&auto=format&fit=crop'})`}}></div>
                <div className="featured-card-content">
                    <div
                        className="d-flex align-items-center justify-content-center rounded featured-logo"
                        style={{
                            backgroundColor: featuredCompany.logo_color,
                        }}
                    >
                        <span className="fw-bold text-white" style={{ fontSize: '2rem' }}>
                            {featuredCompany.name.substring(0, 1)}
                        </span>
                    </div>
                    <h3 className="featured-name" style={{ color: '#333' }}>{featuredCompany.name}</h3>
                    <p className="featured-job-count">{featuredCompany.occupations_count} jobs</p>
                </div>
            </div>
        ) : (
            <div className="p-5 text-center text-muted">No companies found in this category.</div>
        )}

        <div className="other-companies-list">
          {otherCompanies.map((company) => (
            <div
                className="other-company-card"
                key={company.id}
                onClick={() => handleCompanyClick(company)}
                onMouseEnter={(e) => handleCardMouseEnter(company, e)}
            >
              <div
                  className="d-flex align-items-center justify-content-center rounded other-logo"
                  style={{
                      backgroundColor: company.logo_color,
                  }}
              >
                  <span className="fw-bold text-white">
                      {company.name.substring(0, 1)}
                  </span>
              </div>
              <div className="other-company-info">
                <h4 className="other-name" style={{ color: '#333' }}>{company.name}</h4>
                <p className="other-job-count">{company.occupations_count} jobs</p>
              </div>
            </div>
          ))}
        </div>
      </div>

       {/* --- JOB DETAIL POPUP --- */}
       <JobDetailPopup
          company={hoveredCompany}
          position={popupPosition}
          occupations={popupOccupations}
          loading={popupLoading}
          onMouseLeave={handleMouseLeave}
          onMouseEnter={handlePopupMouseEnter}
        />
    </div>
  );
};

export default FeaturedBrands;
