import { TrendingUp, Users, MapPin, Activity } from 'lucide-react';

const StatsPanel = ({ activeFeature }) => {
    if (!activeFeature) return null;

    // Extract name and stats
    const name = activeFeature.properties?.NAME_1 || activeFeature.properties?.name || activeFeature.name || "Select an area";

    // Check if it's a district or state with data
    const isDistrict = !!activeFeature.totalEnrollment && !activeFeature.isState;
    const isState = !!activeFeature.isState;
    const enrollment = activeFeature.totalEnrollment ? activeFeature.totalEnrollment.toLocaleString() : "---";

    // Age group data
    const ageGroups = activeFeature.ageGroups || { '0-5': 0, '5-17': 0, '18+': 0 };
    const hasAgeData = (isDistrict || isState) && (ageGroups['0-5'] > 0 || ageGroups['5-17'] > 0 || ageGroups['18+'] > 0);

    return (
        <div className="stats-panel-container animate-slide-up">
            <div className="glass-panel stats-content">
                <div className="stats-header">
                    <div className="stats-icon-box">
                        <MapPin className="stats-icon" size={24} />
                    </div>
                    <div>
                        <h2 className="stats-area-name">{name}</h2>
                        <div className="stats-area-type-badge">
                            {isDistrict ? 'DISTRICT DATA' : 'STATE OVERVIEW'}
                        </div>
                    </div>
                </div>

                <div className="stats-grid">
                    <div className="stat-card">
                        <div className="stat-card-header">
                            <Users size={14} className="stat-card-icon" />
                            <span>ENROLLMENTS</span>
                        </div>
                        <div className="stat-card-value highlight-cyan">{enrollment}</div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-card-header">
                            <TrendingUp size={14} className="stat-card-icon" />
                            <span>BIO UPDATES</span>
                        </div>
                        <div className="stat-card-value highlight-gold">
                            {activeFeature.totalBiometric?.toLocaleString() || "---"}
                        </div>
                    </div>

                    <div className="stat-card">
                        <div className="stat-card-header">
                            <Activity size={14} className="stat-card-icon" />
                            <span>DEMO UPDATES</span>
                        </div>
                        <div className="stat-card-value text-purple">
                            {activeFeature.totalDemographic?.toLocaleString() || "---"}
                        </div>
                    </div>
                </div>

                {/* Age Group Breakdown */}
                {hasAgeData && (
                    <div className="stats-age-section">
                        <h3 className="stats-age-title">AGE BREAKDOWN</h3>
                        <div className="stats-age-groups">
                            {Object.entries(ageGroups).map(([ageGroup, count]) => (
                                <div key={ageGroup} className="stats-age-item">
                                    <div className="stats-age-label">{ageGroup} YRS</div>
                                    <div className="stats-age-value">{count.toLocaleString()}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                <div className="stats-footer">
                    <div className="pulse-dot active"></div>
                    <span className="live-status">SECURE DATA MESH ACTIVE</span>
                </div>
            </div>
        </div>
    );
};

export default StatsPanel;
