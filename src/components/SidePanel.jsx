import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, BarChart3, Filter as FilterIcon } from 'lucide-react';
import InsightsPanel from './InsightsPanel';
import FilterPanel from './FilterPanel';

const SidePanel = ({ data, filters, onFilterChange, onReset }) => {
    const [isExpanded, setIsExpanded] = useState(true);
    const [activeTab, setActiveTab] = useState('insights'); // 'insights' or 'filters'

    const togglePanel = () => setIsExpanded(!isExpanded);

    return (
        <div className={`side-panel-wrapper ${isExpanded ? 'expanded' : 'collapsed'}`}>
            <button
                className="side-panel-toggle"
                onClick={togglePanel}
                title={isExpanded ? "Collapse Panel" : "Expand Panel"}
            >
                {isExpanded ? <ChevronLeft size={20} /> : <ChevronRight size={20} />}
            </button>

            <div className="side-panel-content glass-panel">
                <div className="side-panel-tabs">
                    <button
                        className={`side-panel-tab ${activeTab === 'insights' ? 'active' : ''}`}
                        onClick={() => setActiveTab('insights')}
                    >
                        <BarChart3 size={18} />
                        <span>Insights</span>
                    </button>
                    <button
                        className={`side-panel-tab ${activeTab === 'filters' ? 'active' : ''}`}
                        onClick={() => setActiveTab('filters')}
                    >
                        <FilterIcon size={18} />
                        <span>Filters</span>
                    </button>
                </div>

                <div className="side-panel-body custom-scrollbar">
                    {activeTab === 'insights' ? (
                        <InsightsPanel data={data} filters={filters} />
                    ) : (
                        <FilterPanel
                            filters={filters}
                            onFilterChange={onFilterChange}
                            onReset={onReset}
                        />
                    )}
                </div>
            </div>
        </div>
    );
};

export default SidePanel;
