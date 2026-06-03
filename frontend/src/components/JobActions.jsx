import React from 'react';
import '../assets/css/JobActions.css';

const JobActions = ({ job, onSave, onApply, isSaved }) => {
    const handleSaveClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        onSave(job);
    };

    const handleApplyClick = (e) => {
        e.preventDefault();
        e.stopPropagation();
        onApply(job);
    };

    return (
        <div className="job-actions">
            <button onClick={handleSaveClick} className={`save-button ${isSaved ? 'saved' : ''}`}>
                <i className={`fa ${isSaved ? 'fa-solid' : 'fa-regular'} fa-heart`}></i>
            </button>
            <button onClick={handleApplyClick} className="apply-button">
                Apply
            </button>
        </div>
    );
};

export default JobActions;
