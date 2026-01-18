/**
 * Load all-India district data from GeoJSON
 * Previously loaded UP-only CSV data, now loads all districts from GeoJSON
 */
export const loadDashboardData = async () => {
    try {
        console.log("Loading India districts GeoJSON data...");

        const response = await fetch('/data/india_districts.geojson');
        const geojson = await response.json();

        console.log("Loaded GeoJSON with", geojson.features.length, "districts");

        // Transform GeoJSON features into district data format
        const districts = geojson.features.map(feature => {
            const props = feature.properties;
            const stateName = props.stname || 'Unknown';
            // Use property name but fix generic names
            const rawName = props.dtname || props.district_fixed || 'Unknown';
            const districtName = normalizeDistrictName(rawName, stateName);

            // Calculate enrollment totals from properties
            const age0_5 = props.age_0_5 || 0;
            const age5_17 = props.age_5_17 || 0;
            const age18_plus = props.age_18_greater || 0;
            const totalEnrollment = age0_5 + age5_17 + age18_plus;

            // Calculate biometric totals
            const bio5_17 = props.bio_age_5_17 || 0;
            const bio18_plus = props.bio_age_17_ || 0;
            const totalBiometric = bio5_17 + bio18_plus;

            // Calculate demographic totals
            const demo5_17 = props.demo_age_5_17 || 0;
            const demo18_plus = props.demo_age_17_ || 0;
            const totalDemographic = demo5_17 + demo18_plus;

            // Calculate centroid from geometry if available
            let lat = null, lng = null;
            if (feature.geometry && feature.geometry.coordinates) {
                const coords = feature.geometry.coordinates;
                // Get approximate center - for polygon, use first ring's average
                if (feature.geometry.type === 'Polygon' && coords[0]) {
                    const ring = coords[0];
                    const avgLng = ring.reduce((sum, c) => sum + c[0], 0) / ring.length;
                    const avgLat = ring.reduce((sum, c) => sum + c[1], 0) / ring.length;
                    lng = avgLng;
                    lat = avgLat;
                } else if (feature.geometry.type === 'MultiPolygon' && coords[0] && coords[0][0]) {
                    const ring = coords[0][0];
                    const avgLng = ring.reduce((sum, c) => sum + c[0], 0) / ring.length;
                    const avgLat = ring.reduce((sum, c) => sum + c[1], 0) / ring.length;
                    lng = avgLng;
                    lat = avgLat;
                }
            }

            return {
                name: districtName,
                state: stateName,
                totalEnrollment,
                totalBiometric,
                totalDemographic,
                lat,
                lng,
                ageGroups: {
                    '0-5': age0_5,
                    '5-17': age5_17,
                    '18+': age18_plus
                },
                // Include raw values for filtering
                rawData: {
                    bio5_17,
                    bio18_plus,
                    demo5_17,
                    demo18_plus
                },
                records: [] // Empty for now, would need time-series data
            };
        });

        console.log("Processed", districts.length, "districts for dashboard");
        return districts;

    } catch (error) {
        console.error("Failed to load data", error);
        return [];
    }
};


/**
 * Helper to fix generic district names
 */
const normalizeDistrictName = (district, state) => {
    // Sikkim
    if (state === 'Sikkim') {
        if (district === 'East') return 'East Sikkim';
        if (district === 'West') return 'West Sikkim';
        if (district === 'North') return 'North Sikkim';
        if (district === 'South') return 'South Sikkim';
    }

    // Delhi
    if (state === 'Delhi' || state === 'NCT of Delhi') {
        if (['East', 'West', 'North', 'South'].includes(district)) return `${district} Delhi`;
        if (district === 'Central') return 'Central Delhi';
    }

    // Jharkhand
    if (state === 'Jharkhand') {
        if (district === 'West') return 'West Singhbhum';
        if (district === 'East') return 'East Singhbhum';
    }

    // West Bengal
    if (state === 'West Bengal') {
        if (district === 'North') return 'North 24 Parganas';
        if (district === 'South') return 'South 24 Parganas';
    }

    // Tripura
    if (state === 'Tripura') {
        if (['West', 'North', 'South', 'East'].includes(district)) return `${district} Tripura`;
    }

    return district;
};


/**
 * Filter districts by age groups
 * Since GeoJSON data doesn't have date-based records, filtering only applies to age groups
 */
export const filterDistrictData = (districts, filters) => {
    const { ageGroups } = filters;

    return districts.map(district => {
        let totalEnrollment = 0;
        let totalBiometric = 0;
        let totalDemographic = 0;
        const ageGroupTotals = { '0-5': 0, '5-17': 0, '18+': 0 };

        // Calculate enrollment based on selected age groups
        if (ageGroups.includes('0-5')) {
            ageGroupTotals['0-5'] = district.ageGroups?.['0-5'] || 0;
            totalEnrollment += ageGroupTotals['0-5'];
        }
        if (ageGroups.includes('5-17')) {
            ageGroupTotals['5-17'] = district.ageGroups?.['5-17'] || 0;
            totalEnrollment += ageGroupTotals['5-17'];
        }
        if (ageGroups.includes('18+')) {
            ageGroupTotals['18+'] = district.ageGroups?.['18+'] || 0;
            totalEnrollment += ageGroupTotals['18+'];
        }

        // Calculate biometric based on selected age groups (no 0-5 for biometric)
        const rawData = district.rawData || {};
        if (ageGroups.includes('5-17')) {
            totalBiometric += rawData.bio5_17 || 0;
        }
        if (ageGroups.includes('18+')) {
            totalBiometric += rawData.bio18_plus || 0;
        }

        // Calculate demographic based on selected age groups (no 0-5 for demographic)
        if (ageGroups.includes('5-17')) {
            totalDemographic += rawData.demo5_17 || 0;
        }
        if (ageGroups.includes('18+')) {
            totalDemographic += rawData.demo18_plus || 0;
        }

        return {
            ...district,
            totalEnrollment,
            totalBiometric,
            totalDemographic,
            ageGroups: ageGroupTotals
        };
    });
};
