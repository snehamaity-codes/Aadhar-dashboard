import { useState, useEffect, useMemo } from 'react';
import MapSection from './components/MapSection';
import StatsPanel from './components/StatsPanel';
import SidePanel from './components/SidePanel';
import DistrictDetailModal from './components/DistrictDetailModal';
import { loadDashboardData, filterDistrictData } from './utils/dataLoader';
import { Activity } from 'lucide-react';

function App() {
  const [rawData, setRawData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeFeature, setActiveFeature] = useState({ name: 'India', isState: true });
  const [selectedDistrict, setSelectedDistrict] = useState(null);

  // Filter state
  const [filters, setFilters] = useState({
    ageGroups: ['0-5', '5-17', '18+'], // All selected by default
    dateRange: { start: null, end: null }
  });

  useEffect(() => {
    loadDashboardData().then(result => {
      setRawData(result);
      setLoading(false);
    });
  }, []);

  // Calculate filtered data
  const filteredData = useMemo(() => {
    if (!rawData.length) return [];
    return filterDistrictData(rawData, filters);
  }, [rawData, filters]);

  // Aggregate state-level totals
  const stateTotals = useMemo(() => {
    if (!filteredData.length) return null;
    return {
      totalEnrollment: filteredData.reduce((sum, d) => sum + d.totalEnrollment, 0),
      totalBiometric: filteredData.reduce((sum, d) => sum + d.totalBiometric, 0),
      totalDemographic: filteredData.reduce((sum, d) => sum + d.totalDemographic, 0),
      ageGroups: filteredData.reduce((acc, d) => {
        acc['0-5'] += d.ageGroups?.['0-5'] || 0;
        acc['5-17'] += d.ageGroups?.['5-17'] || 0;
        acc['18+'] += d.ageGroups?.['18+'] || 0;
        return acc;
      }, { '0-5': 0, '5-17': 0, '18+': 0 })
    };
  }, [filteredData]);

  // Enhance activeFeature with country-level data
  const displayFeature = useMemo(() => {
    if (!activeFeature) return null;

    const name = activeFeature.properties?.NAME_1 || activeFeature.properties?.name || activeFeature.name;
    // Show aggregate data for India or when no specific district hovered
    if ((name?.toUpperCase() === 'INDIA' || activeFeature.isState) && stateTotals) {
      return {
        ...activeFeature,
        name: 'India',
        ...stateTotals,
        isState: true
      };
    }
    return activeFeature;
  }, [activeFeature, stateTotals]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleResetFilters = () => {
    setFilters({
      ageGroups: ['0-5', '5-17', '18+'],
      dateRange: { start: null, end: null }
    });
  };

  const handleDistrictClick = (district) => {
    setSelectedDistrict(district);
  };

  return (
    <div className="full-screen">

      {/* Absolute Map Layer */}
      <div className="map-layer">
        {!loading && (
          <MapSection
            data={filteredData}
            onHover={setActiveFeature}
            onDistrictClick={handleDistrictClick}
          />
        )}
      </div>

      {/* Glassmorphism Header Overlay */}
      <div className="app-header">
        <div className="glass-panel header-content animate-fade-in">
          <div className="logo-box">
            <Activity className="logo-icon" />
          </div>
          <div>
            <h1 className="title-text">
              UIDAI Enrollment Analysis
            </h1>
            <p className="subtitle-text">
              India Geospatial Heatmap
            </p>
          </div>
        </div>
      </div>

      {/* Collapsible Side Panel - Consolidates Insights and Filters */}
      {!loading && (
        <SidePanel
          data={filteredData}
          filters={filters}
          onFilterChange={handleFilterChange}
          onReset={handleResetFilters}
        />
      )}

      {/* Floating Legend - Bottom Right */}
      <div className="app-legend">
        <div className="glass-panel animate-fade-in">
          <h3 className="legend-title">Enrollment Density</h3>

          <div className="gradient-labels">
            <span>Low</span>
            <span>High</span>
          </div>

          {/* Gradient Bar */}
          <div className="gradient-bar" />

          <div className="stat-rows">
            <div className="stat-row">
              <span className="stat-label">Total Districts</span>
              <span className="stat-value">{filteredData.length}</span>
            </div>
            <div className="stat-row">
              <span className="stat-label">Dataset</span>
              <span className="stat-value highlight">2024-2025</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dynamic Stats Panel - Top Right */}
      <StatsPanel activeFeature={displayFeature} />

      {/* District Detail Modal */}
      {selectedDistrict && (
        <DistrictDetailModal
          district={selectedDistrict}
          onClose={() => setSelectedDistrict(null)}
        />
      )}

      {/* Loading Overlay */}
      {loading && (
        <div className="loading-screen">
          <div className="spinner"></div>
          <div className="loading-text">LOADING DATA MESH</div>
        </div>
      )}

    </div>
  )
}

export default App
