import React, { useMemo, useState, useEffect } from 'react';
import { MapContainer, TileLayer, useMapEvents, GeoJSON, Pane } from 'react-leaflet';
import HeatmapLayer from './HeatmapLayer';
import 'leaflet/dist/leaflet.css';

// Helper to track zoom and trigger 3D mode
const ZoomHandler = ({ onZoomChange }) => {
    useMapEvents({
        zoom: (e) => {
            onZoomChange(e.target.getZoom());
        }
    });
    return null;
};

// Color scale for choropleth (low to high enrollment)
const getEnrollmentColor = (value, min, max) => {
    if (!value || value === 0) return '#1a1a2e';
    const normalized = Math.min(1, Math.max(0, (value - min) / (max - min)));
    // Gradient: dark blue -> cyan -> yellow -> orange
    if (normalized < 0.25) {
        return `rgb(${Math.round(26 + normalized * 4 * 40)}, ${Math.round(26 + normalized * 4 * 80)}, ${Math.round(46 + normalized * 4 * 120)})`;
    } else if (normalized < 0.5) {
        const t = (normalized - 0.25) * 4;
        return `rgb(${Math.round(66 + t * 40)}, ${Math.round(106 + t * 100)}, ${Math.round(166 - t * 40)})`;
    } else if (normalized < 0.75) {
        const t = (normalized - 0.5) * 4;
        return `rgb(${Math.round(106 + t * 100)}, ${Math.round(206 - t * 20)}, ${Math.round(126 - t * 80)})`;
    } else {
        const t = (normalized - 0.75) * 4;
        return `rgb(${Math.round(206 + t * 49)}, ${Math.round(186 - t * 100)}, ${Math.round(46 - t * 20)})`;
    }
};

const MapSection = ({ data, onHover, onDistrictClick }) => {
    const indiaCenter = [22.0, 82.0]; // Centered on India
    const [zoomLevel, setZoomLevel] = useState(5);
    const [indiaBoundary, setIndiaBoundary] = useState(null);
    const [indiaStates, setIndiaStates] = useState(null);
    const [indiaDistricts, setIndiaDistricts] = useState(null);
    const [hoveredDistrict, setHoveredDistrict] = useState(null);

    // Calculate dynamic opacity for smooth fading of the main boundary
    const boundaryOpacity = Math.max(0, Math.min(1, 1 - (zoomLevel - 5) / 2.5));
    const is3D = zoomLevel > 7;

    // Calculate min/max enrollment for color scale from GeoJSON data
    const enrollmentRange = useMemo(() => {
        if (!indiaDistricts) return { min: 0, max: 100000 };
        const enrollments = indiaDistricts.features.map(f => {
            const props = f.properties;
            return (props?.age_0_5 || 0) + (props?.age_5_17 || 0) + (props?.age_18_greater || 0);
        }).filter(e => e > 0);
        if (enrollments.length === 0) return { min: 0, max: 100000 };
        return {
            min: Math.min(...enrollments),
            max: Math.max(...enrollments)
        };
    }, [indiaDistricts]);

    // Create a lookup map for district data by name
    const dataByDistrict = useMemo(() => {
        const map = {};
        data.forEach(d => {
            const key = d.name.trim().toUpperCase()
                .replace(' *', '')
                .replace('SANT RAVIDAS NAGAR BHADOHI', 'BHADOHI')
                .replace('SANT RAVIDAS NAGAR', 'BHADOHI');
            map[key] = d;
        });
        return map;
    }, [data]);

    useEffect(() => {
        // Load Country Boundary
        fetch('/data/india_boundary.geojson')
            .then(res => res.json())
            .then(data => setIndiaBoundary(data))
            .catch(err => console.error("Failed to load India Boundary", err));

        // Load State Boundaries
        fetch('/data/india_states.geojson')
            .then(res => res.json())
            .then(data => setIndiaStates(data))
            .catch(err => console.error("Failed to load India States", err));

        // Load All India District Boundaries
        fetch('/data/india_districts.geojson')
            .then(res => res.json())
            .then(data => {
                console.log("Loaded India Districts:", data.features.length);
                setIndiaDistricts(data);
            })
            .catch(err => console.error("Failed to load India Districts", err));
    }, []);

    // Style for the main India Boundary (3D / Glow)
    const boundaryStyle = () => ({
        color: '#06b6d4',
        weight: 2 * boundaryOpacity,
        opacity: boundaryOpacity,
        fillColor: 'transparent',
        fillOpacity: 0,
        className: 'india-highlight'
    });

    // Style function for individual States (subtle when districts visible)
    const stateStyle = (feature) => {
        return {
            color: '#06b6d4',
            weight: 0.3,
            opacity: 0.3,
            fillColor: 'transparent',
            fillOpacity: 0
        };
    };

    // Style function for UP Districts (choropleth)
    const districtStyle = (feature) => {
        const districtName = (feature.properties?.dtname || feature.properties?.district_fixed || '').toUpperCase();
        const isHovered = hoveredDistrict === districtName;

        // Get enrollment data from props data or fallback to geojson properties
        const districtData = dataByDistrict[districtName];
        const enrollment = districtData?.totalEnrollment ||
            ((feature.properties?.age_0_5 || 0) + (feature.properties?.age_5_17 || 0) + (feature.properties?.age_18_greater || 0));

        const fillColor = getEnrollmentColor(enrollment, enrollmentRange.min, enrollmentRange.max);

        return {
            color: isHovered ? '#22d3ee' : '#06b6d4',
            weight: isHovered ? 3 : 1,
            opacity: isHovered ? 1 : 0.6,
            fillColor: fillColor,
            fillOpacity: isHovered ? 0.9 : 0.7
        };
    };

    // Event handlers for Districts
    const onEachDistrict = (feature, layer) => {
        const districtName = feature.properties?.dtname || feature.properties?.district_fixed || 'Unknown';
        const stateName = feature.properties?.stname || 'Unknown';
        const districtKey = districtName.toUpperCase();
        const districtData = dataByDistrict[districtKey];

        // Calculate totals from geojson properties or data
        const enrollment = districtData?.totalEnrollment ||
            ((feature.properties?.age_0_5 || 0) + (feature.properties?.age_5_17 || 0) + (feature.properties?.age_18_greater || 0));
        const biometric = districtData?.totalBiometric ||
            ((feature.properties?.bio_age_5_17 || 0) + (feature.properties?.bio_age_17_ || 0));
        const demographic = districtData?.totalDemographic ||
            ((feature.properties?.demo_age_5_17 || 0) + (feature.properties?.demo_age_17_ || 0));

        // Create tooltip content with state name
        const tooltipContent = `
            <div class="district-tooltip">
                <strong>${districtName}</strong><br/>
                <span style="color: #22d3ee; font-size: 0.85em;">${stateName}</span><br/>
                Enrollment: ${enrollment.toLocaleString()}<br/>
                Biometric: ${biometric.toLocaleString()}<br/>
                Demographic: ${demographic.toLocaleString()}
            </div>
        `;

        layer.bindTooltip(tooltipContent, {
            sticky: true,
            className: 'custom-tooltip district-tooltip-container',
            direction: 'top'
        });

        layer.on({
            mouseover: (e) => {
                setHoveredDistrict(districtKey);
                const hoverData = {
                    name: districtName,
                    state: stateName,
                    totalEnrollment: enrollment,
                    totalBiometric: biometric,
                    totalDemographic: demographic,
                    ageGroups: districtData?.ageGroups || {
                        '0-5': feature.properties?.age_0_5 || 0,
                        '5-17': feature.properties?.age_5_17 || 0,
                        '18+': feature.properties?.age_18_greater || 0
                    },
                    isDistrict: true
                };
                onHover(hoverData);
                layer.bringToFront();
                if (layer._path) {
                    layer._path.classList.add('district-hover-highlight');
                }
            },
            mouseout: (e) => {
                setHoveredDistrict(null);
                onHover(null);
                if (layer._path) {
                    layer._path.classList.remove('district-hover-highlight');
                }
            },
            click: (e) => {
                // Build click data
                const clickData = districtData || {
                    name: districtName,
                    totalEnrollment: enrollment,
                    totalBiometric: biometric,
                    totalDemographic: demographic,
                    ageGroups: {
                        '0-5': feature.properties?.age_0_5 || 0,
                        '5-17': feature.properties?.age_5_17 || 0,
                        '18+': feature.properties?.age_18_greater || 0
                    },
                    records: []
                };
                if (onDistrictClick) {
                    onDistrictClick(clickData);
                }
            }
        });
    };

    // Prepare points for heatmap: [lat, lng, intensity]
    const heatmapPoints = useMemo(() => {
        return data
            .filter(d => d.lat && d.lng)
            .map(d => [d.lat, d.lng, d.totalEnrollment]);
    }, [data]);

    return (
        <div className="h-full w-full relative z-0 overflow-hidden">
            <MapContainer
                center={indiaCenter}
                zoom={5}
                scrollWheelZoom={true}
                zoomControl={false}
                className={`map-container ${is3D ? 'perspective-view' : ''}`}
                style={{ height: '100vh', width: '100vw', background: '#06080f' }}
            >
                <ZoomHandler onZoomChange={setZoomLevel} />

                {/* Base Layer - Dark Matter */}
                <TileLayer
                    attribution='&copy; CARTO'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                {/* India Highlight Layers */}
                <Pane name="india-highlight-pane" style={{ zIndex: 450 }}>
                    {indiaBoundary && (
                        <GeoJSON
                            data={indiaBoundary}
                            style={boundaryStyle}
                        />
                    )}
                    {indiaStates && (
                        <GeoJSON
                            data={indiaStates}
                            style={stateStyle}
                        />
                    )}
                </Pane>

                {/* All India Districts Choropleth Layer */}
                <Pane name="india-districts-pane" style={{ zIndex: 460 }}>
                    {indiaDistricts && (
                        <GeoJSON
                            key={JSON.stringify(enrollmentRange)} // Force re-render when data changes
                            data={indiaDistricts}
                            style={districtStyle}
                            onEachFeature={onEachDistrict}
                        />
                    )}
                </Pane>

                {/* Heatmap Layer sits on top */}
                <HeatmapLayer points={heatmapPoints} />
            </MapContainer>
        </div>
    );
};

export default MapSection;
