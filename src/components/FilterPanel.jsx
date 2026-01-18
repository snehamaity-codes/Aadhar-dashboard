import React, { useState } from 'react';
import { Filter, X, RotateCcw } from 'lucide-react';

const FilterPanel = ({ filters, onFilterChange, onReset }) => {
    const [isExpanded, setIsExpanded] = useState(true);

    const handleAgeGroupToggle = (ageGroup) => {
        const newAgeGroups = filters.ageGroups.includes(ageGroup)
            ? filters.ageGroups.filter(ag => ag !== ageGroup)
            : [...filters.ageGroups, ageGroup];

        // Ensure at least one age group is selected
        if (newAgeGroups.length > 0) {
            onFilterChange({ ...filters, ageGroups: newAgeGroups });
        }
    };

    const handleDateChange = (field, value) => {
        onFilterChange({
            ...filters,
            dateRange: {
                ...filters.dateRange,
                [field]: value
            }
        });
    };

    const hasActiveFilters = () => {
        return filters.ageGroups.length < 3 ||
            filters.dateRange.start ||
            filters.dateRange.end;
    };

    return (
        <div className="filter-panel-container">
            <div className="glass-panel filter-panel">
                {/* Header */}
                <div className="filter-header" onClick={() => setIsExpanded(!isExpanded)}>
                    <div className="filter-header-left">
                        <Filter size={18} className="filter-icon" />
                        <h3 className="filter-title">Filters</h3>
                        {hasActiveFilters() && (
                            <span className="filter-active-badge">{
                                (3 - filters.ageGroups.length) +
                                (filters.dateRange.start ? 1 : 0) +
                                (filters.dateRange.end ? 1 : 0)
                            }</span>
                        )}
                    </div>
                    <button
                        className="filter-toggle-btn"
                        aria-label={isExpanded ? "Collapse" : "Expand"}
                    >
                        {isExpanded ? <X size={16} /> : <Filter size={16} />}
                    </button>
                </div>

                {/* Filter Content */}
                {isExpanded && (
                    <div className="filter-content">
                        {/* Age Group Filters */}
                        <div className="filter-section">
                            <label className="filter-section-label">Age Groups</label>
                            <div className="filter-checkboxes">
                                {['0-5', '5-17', '18+'].map(ageGroup => (
                                    <label key={ageGroup} className="filter-checkbox-label">
                                        <input
                                            type="checkbox"
                                            checked={filters.ageGroups.includes(ageGroup)}
                                            onChange={() => handleAgeGroupToggle(ageGroup)}
                                            className="filter-checkbox"
                                        />
                                        <span className="filter-checkbox-text">{ageGroup} years</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Date Range Filters */}
                        <div className="filter-section">
                            <label className="filter-section-label">Date Range</label>
                            <div className="filter-date-inputs">
                                <div className="filter-date-field">
                                    <label className="filter-date-label">From</label>
                                    <input
                                        type="date"
                                        value={filters.dateRange.start || ''}
                                        onChange={(e) => handleDateChange('start', e.target.value)}
                                        className="filter-date-input"
                                    />
                                </div>
                                <div className="filter-date-field">
                                    <label className="filter-date-label">To</label>
                                    <input
                                        type="date"
                                        value={filters.dateRange.end || ''}
                                        onChange={(e) => handleDateChange('end', e.target.value)}
                                        className="filter-date-input"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Reset Button */}
                        {hasActiveFilters() && (
                            <button
                                onClick={onReset}
                                className="filter-reset-btn"
                            >
                                <RotateCcw size={14} />
                                <span>Reset Filters</span>
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default FilterPanel;
