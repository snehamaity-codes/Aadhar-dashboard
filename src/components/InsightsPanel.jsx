import React, { useMemo } from 'react';
import { TrendingUp, Users, Award, BarChart3, Activity } from 'lucide-react';

const InsightsPanel = ({ data, filters }) => {
    const [activeTab, setActiveTab] = React.useState('districts');

    const insights = useMemo(() => {
        if (!data || data.length === 0) return null;

        // Calculate top 10 districts by enrollment
        const topDistricts = [...data]
            .sort((a, b) => b.totalEnrollment - a.totalEnrollment)
            .slice(0, 10);

        // Calculate top 10 states by enrollment
        const stateMap = {};
        data.forEach(d => {
            const stateName = d.state || 'Unknown';
            if (!stateMap[stateName]) {
                stateMap[stateName] = { name: stateName, totalEnrollment: 0 };
            }
            stateMap[stateName].totalEnrollment += d.totalEnrollment;
        });

        const topStates = Object.values(stateMap)
            .sort((a, b) => b.totalEnrollment - a.totalEnrollment)
            .slice(0, 10);

        // Calculate total enrollment
        const totalEnrollment = data.reduce((sum, d) => sum + d.totalEnrollment, 0);
        const totalBiometric = data.reduce((sum, d) => sum + d.totalBiometric, 0);
        const totalDemographic = data.reduce((sum, d) => sum + d.totalDemographic, 0);

        // Calculate age group totals
        const ageGroupTotals = data.reduce((acc, d) => {
            acc['0-5'] += d.ageGroups['0-5'] || 0;
            acc['5-17'] += d.ageGroups['5-17'] || 0;
            acc['18+'] += d.ageGroups['18+'] || 0;
            return acc;
        }, { '0-5': 0, '5-17': 0, '18+': 0 });

        // Calculate average enrollment
        const avgEnrollment = Math.round(totalEnrollment / data.length);

        // Find max enrollment for bar chart scaling
        const maxDistrictEnrollment = topDistricts[0]?.totalEnrollment || 1;
        const maxStateEnrollment = topStates[0]?.totalEnrollment || 1;

        return {
            topDistricts,
            topStates,
            totalEnrollment,
            totalBiometric,
            totalDemographic,
            ageGroupTotals,
            avgEnrollment,
            maxDistrictEnrollment,
            maxStateEnrollment,
            districtCount: data.length
        };
    }, [data]);

    if (!insights) return null;

    const formatNumber = (num) => {
        if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
        if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
        return num.toLocaleString();
    };

    const getAgeGroupPercentage = (ageGroup) => {
        const total = insights.ageGroupTotals['0-5'] +
            insights.ageGroupTotals['5-17'] +
            insights.ageGroupTotals['18+'];
        return total > 0 ? ((insights.ageGroupTotals[ageGroup] / total) * 100).toFixed(1) : 0;
    };

    return (
        <div className="insights-panel-container">
            <div className="glass-panel insights-panel">
                {/* Header */}
                <div className="insights-header">
                    <BarChart3 className="insights-icon" size={20} />
                    <h3 className="insights-title">Data Insights</h3>
                </div>

                {/* Key Metrics */}
                <div className="insights-metrics">
                    <div className="insight-card">
                        <div className="card-icon-box cyan">
                            <Users size={20} />
                        </div>
                        <div className="card-info">
                            <span className="card-label">Total Enrollment</span>
                            <span className="card-value">{formatNumber(insights.totalEnrollment)}</span>
                        </div>
                    </div>

                    <div className="insight-card">
                        <div className="card-icon-box gold">
                            <TrendingUp size={20} />
                        </div>
                        <div className="card-info">
                            <span className="card-label">Biometric Updates</span>
                            <span className="card-value">{formatNumber(insights.totalBiometric)}</span>
                        </div>
                    </div>

                    <div className="insight-card">
                        <div className="card-icon-box purple">
                            <Activity size={20} />
                        </div>
                        <div className="card-info">
                            <span className="card-label">Demographic Sync</span>
                            <span className="card-value">{formatNumber(insights.totalDemographic)}</span>
                        </div>
                    </div>
                </div>

                {/* Age Distribution */}
                <div className="insights-section">
                    <h4 className="insights-section-title">Age Distribution</h4>
                    <div className="age-distribution">
                        {Object.entries(insights.ageGroupTotals).map(([ageGroup, count]) => (
                            <div key={ageGroup} className="age-bar-container">
                                <div className="age-bar-header">
                                    <span className="age-bar-label">{ageGroup} years</span>
                                    <span className="age-bar-value">{getAgeGroupPercentage(ageGroup)}%</span>
                                </div>
                                <div className="age-bar-track">
                                    <div
                                        className={`age-bar-fill age-bar-${ageGroup.replace('+', 'plus')}`}
                                        style={{ width: `${getAgeGroupPercentage(ageGroup)}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Listings Switcher */}
                <div className="insights-section">
                    <div className="section-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                        <h4 className="insights-section-title" style={{ margin: 0 }}>Top 10 Leaders</h4>
                        <div className="toggle-switch">
                            <button
                                className={`toggle-btn ${activeTab === 'states' ? 'active' : ''}`}
                                onClick={() => setActiveTab('states')}
                            >
                                States
                            </button>
                            <button
                                className={`toggle-btn ${activeTab === 'districts' ? 'active' : ''}`}
                                onClick={() => setActiveTab('districts')}
                            >
                                Districts
                            </button>
                        </div>
                    </div>

                    <div className="top-districts-list">
                        {activeTab === 'districts' ? (
                            insights.topDistricts.map((district, index) => (
                                <div key={`${district.name}-${district.state}`} className="top-district-item">
                                    <div className="top-district-rank">#{index + 1}</div>
                                    <div className="top-district-info">
                                        <div className="top-district-name">
                                            {district.name}{district.state ? `, ${district.state}` : ''}
                                        </div>
                                        <div className="top-district-bar-track">
                                            <div
                                                className="top-district-bar-fill"
                                                style={{
                                                    width: `${(district.totalEnrollment / insights.maxDistrictEnrollment) * 100}%`
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div className="top-district-value">
                                        {formatNumber(district.totalEnrollment)}
                                    </div>
                                </div>
                            ))
                        ) : (
                            insights.topStates.map((state, index) => (
                                <div key={state.name} className="top-district-item">
                                    <div className="top-district-rank">#{index + 1}</div>
                                    <div className="top-district-info">
                                        <div className="top-district-name">{state.name}</div>
                                        <div className="top-district-bar-track">
                                            <div
                                                className="top-district-bar-fill"
                                                style={{
                                                    width: `${(state.totalEnrollment / insights.maxStateEnrollment) * 100}%`
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div className="top-district-value">
                                        {formatNumber(state.totalEnrollment)}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InsightsPanel;
