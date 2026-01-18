import React from 'react';
import { X, Users, TrendingUp, Calendar, MapPin } from 'lucide-react';

const DistrictDetailModal = ({ district, onClose }) => {
    if (!district) return null;

    const formatNumber = (num) => {
        return num?.toLocaleString() || '0';
    };

    const getAgeGroupPercentage = (ageGroup) => {
        const total = (district.ageGroups?.['0-5'] || 0) +
            (district.ageGroups?.['5-17'] || 0) +
            (district.ageGroups?.['18+'] || 0);
        return total > 0 ? ((district.ageGroups[ageGroup] / total) * 100).toFixed(1) : 0;
    };

    return (
        <>
            {/* Overlay */}
            <div className="modal-overlay" onClick={onClose} />

            {/* Modal */}
            <div className="modal-container">
                <div className="glass-panel modal-content premium-modal">
                    {/* Header */}
                    <div className="modal-header">
                        <div className="modal-header-left">
                            <div className="modal-icon-box premium-icon">
                                <MapPin size={28} />
                            </div>
                            <div>
                                <h2 className="modal-title premium-title">{district.name}</h2>
                                <div className="modal-subtitle-badge">GEOSPATIAL ANALYTICS UNIT</div>
                            </div>
                        </div>
                        <button onClick={onClose} className="modal-close-btn-premium">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="modal-body custom-scrollbar">
                        {/* Multi-Modal Stats Grid */}
                        <div className="modal-top-grid">
                            <div className="modal-stat-card-premium">
                                <div className="modal-stat-header">
                                    <Users size={18} className="text-cyan" />
                                    <span>ENROLLMENTS</span>
                                </div>
                                <div className="modal-stat-primary-value">
                                    {formatNumber(district.totalEnrollment)}
                                </div>
                            </div>

                            <div className="modal-stat-card-premium">
                                <div className="modal-stat-header">
                                    <TrendingUp size={18} className="text-gold" />
                                    <span>BIO UPDATES</span>
                                </div>
                                <div className="modal-stat-primary-value">
                                    {formatNumber(district.totalBiometric)}
                                </div>
                            </div>

                            <div className="modal-stat-card-premium">
                                <div className="modal-stat-header">
                                    <Activity size={18} className="text-purple" />
                                    <span>DEMO UPDATES</span>
                                </div>
                                <div className="modal-stat-primary-value">
                                    {formatNumber(district.totalDemographic)}
                                </div>
                            </div>
                        </div>

                        {/* Age Group Breakdown */}
                        <div className="modal-section-glass">
                            <h3 className="modal-section-title-premium">
                                AGE DISTRIBUTION MESH
                            </h3>
                            <div className="modal-age-grid-premium">
                                {['0-5', '5-17', '18+'].map(ageGroup => (
                                    <div key={ageGroup} className="modal-age-card-premium">
                                        <div className="modal-age-header">
                                            <span className="modal-age-label">{ageGroup} YRS</span>
                                            <span className="modal-age-percent">{getAgeGroupPercentage(ageGroup)}%</span>
                                        </div>
                                        <div className="modal-age-value">{formatNumber(district.ageGroups?.[ageGroup] || 0)}</div>
                                        <div className="modal-progress-track">
                                            <div
                                                className={`modal-progress-fill-glow modal-progress-${ageGroup.replace('+', 'plus')}`}
                                                style={{ width: `${getAgeGroupPercentage(ageGroup)}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Additional Info */}
                        <div className="modal-info-terminal">
                            <div className="terminal-header">
                                <div className="terminal-dot"></div>
                                <div className="terminal-dot"></div>
                                <div className="terminal-dot"></div>
                                <span className="terminal-title">DISTRICT_METADATA.json</span>
                            </div>
                            <div className="terminal-content">
                                <div className="terminal-row">
                                    <span className="terminal-label">ENROLLMENT_TOTAL:</span>
                                    <span className="terminal-value highlight-cyan">{district.totalEnrollment?.toLocaleString()}</span>
                                </div>
                                <div className="terminal-row">
                                    <span className="terminal-label">BIOMETRIC_UPSERT:</span>
                                    <span className="terminal-value highlight-gold">{district.totalBiometric?.toLocaleString()}</span>
                                </div>
                                <div className="terminal-row">
                                    <span className="terminal-label">DEMOGRAPHIC_SYNC:</span>
                                    <span className="terminal-value text-purple">{district.totalDemographic?.toLocaleString()}</span>
                                </div>
                                <div className="terminal-row">
                                    <span className="terminal-label">COORD_LATITUDE:</span>
                                    <span className="terminal-value">{district.lat?.toFixed(6)}</span>
                                </div>
                                <div className="terminal-row">
                                    <span className="terminal-label">COORD_LONGITUDE:</span>
                                    <span className="terminal-value">{district.lng?.toFixed(6)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="modal-footer-premium">
                        <button onClick={onClose} className="modal-btn-close-premium">
                            CLOSE DASHBOARD
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default DistrictDetailModal;
