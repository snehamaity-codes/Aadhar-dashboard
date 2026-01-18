/**
 * District Centroids for Uttar Pradesh
 * Contains actual latitude and longitude coordinates for the geographic center of each district
 * Source: ICRISAT District Level Data and Indian Census Geographic Data
 */

export const UP_DISTRICT_CENTROIDS = {
    // Northern UP Districts
    'SAHARANPUR': { lat: 29.90, lng: 77.90 },
    'MUZAFFARNAGAR': { lat: 29.50, lng: 77.70 },
    'SHAMLI': { lat: 29.45, lng: 77.31 },
    'MEERUT': { lat: 29.00, lng: 77.70 },
    'BAGHPAT': { lat: 28.95, lng: 77.22 },
    'BAGPAT': { lat: 28.95, lng: 77.22 }, // Alternate spelling
    'GHAZIABAD': { lat: 28.67, lng: 77.42 },
    'GAUTAM BUDDHA NAGAR': { lat: 28.35, lng: 77.50 },
    'HAPUR': { lat: 28.73, lng: 77.78 },
    'BULANDSHAHR': { lat: 28.41, lng: 77.85 },
    'BULANDSHAHAR': { lat: 28.41, lng: 77.85 }, // Alternate spelling
    'AMROHA': { lat: 28.90, lng: 78.47 },
    'JYOTIBA PHULE NAGAR': { lat: 28.90, lng: 78.47 }, // Former name for Amroha
    'BIJNOR': { lat: 29.37, lng: 78.13 },
    'MORADABAD': { lat: 28.84, lng: 78.78 },
    'RAMPUR': { lat: 28.81, lng: 79.03 },
    'SAMBHAL': { lat: 28.59, lng: 78.57 },

    // Western UP Districts
    'ALIGARH': { lat: 27.88, lng: 78.08 },
    'HATHRAS': { lat: 27.60, lng: 78.05 },
    'MATHURA': { lat: 27.50, lng: 77.67 },
    'AGRA': { lat: 27.18, lng: 78.02 },
    'FIROZABAD': { lat: 27.15, lng: 78.40 },
    'MAINPURI': { lat: 27.23, lng: 79.03 },
    'ETAH': { lat: 27.63, lng: 78.67 },
    'KASGANJ': { lat: 27.81, lng: 78.65 },
    'AURAIYA': { lat: 26.47, lng: 79.52 },
    'ETAWAH': { lat: 26.78, lng: 79.02 },
    'FARRUKHABAD': { lat: 27.39, lng: 79.58 },
    'KANNAUJ': { lat: 27.05, lng: 79.92 },

    // Central UP Districts
    'KANPUR NAGAR': { lat: 26.45, lng: 80.35 },
    'KANPUR DEHAT': { lat: 26.47, lng: 79.92 },
    'UNNAO': { lat: 26.55, lng: 80.50 },
    'LUCKNOW': { lat: 26.84, lng: 80.92 },
    'RAE BARELI': { lat: 26.23, lng: 81.25 },
    'RAEBARELI': { lat: 26.23, lng: 81.25 }, // Alternate spelling
    'SITAPUR': { lat: 27.57, lng: 80.68 },
    'HARDOI': { lat: 27.40, lng: 80.13 },
    'LAKHIMPUR KHERI': { lat: 27.95, lng: 80.78 },
    'KHERI': { lat: 27.95, lng: 80.78 }, // Alternate name
    'SHAHJAHANPUR': { lat: 27.88, lng: 79.91 },
    'BUDAUN': { lat: 28.03, lng: 79.12 },
    'BAREILLY': { lat: 28.36, lng: 79.42 },
    'PILIBHIT': { lat: 28.63, lng: 79.80 },

    // Eastern UP Districts
    'BARABANKI': { lat: 26.92, lng: 81.20 },
    'BARA BANKI': { lat: 26.92, lng: 81.20 }, // Alternate spelling
    'FAIZABAD': { lat: 26.78, lng: 82.15 },
    'AYODHYA': { lat: 26.78, lng: 82.15 }, // New name for Faizabad
    'AMBEDKAR NAGAR': { lat: 26.40, lng: 82.70 },
    'SULTANPUR': { lat: 26.27, lng: 82.07 },
    'AMETHI': { lat: 26.15, lng: 81.80 },
    'PRATAPGARH': { lat: 25.90, lng: 81.95 },
    'KAUSHAMBI': { lat: 25.53, lng: 81.38 },
    'ALLAHABAD': { lat: 25.45, lng: 81.85 },
    'PRAYAGRAJ': { lat: 25.45, lng: 81.85 }, // New name for Allahabad
    'FATEHPUR': { lat: 25.93, lng: 80.82 },
    'BANDA': { lat: 25.48, lng: 80.33 },
    'CHITRAKOOT': { lat: 25.20, lng: 80.90 },
    'HAMIRPUR': { lat: 25.95, lng: 80.15 },
    'MAHOBA': { lat: 25.30, lng: 79.87 },
    'JHANSI': { lat: 25.45, lng: 78.57 },
    'LALITPUR': { lat: 24.69, lng: 78.41 },
    'JALAUN': { lat: 26.15, lng: 79.35 },

    // North-Eastern UP Districts
    'BAHRAICH': { lat: 27.57, lng: 81.60 },
    'SHRAVASTI': { lat: 27.51, lng: 82.05 },
    'SHRAWASTI': { lat: 27.51, lng: 82.05 }, // Alternate spelling
    'BALRAMPUR': { lat: 27.43, lng: 82.42 },
    'GONDA': { lat: 27.13, lng: 81.97 },
    'SIDDHARTHNAGAR': { lat: 27.25, lng: 83.08 },
    'SIDDHARTH NAGAR': { lat: 27.25, lng: 83.08 }, // Alternate spelling
    'BASTI': { lat: 26.80, lng: 82.73 },
    'SANT KABIR NAGAR': { lat: 26.77, lng: 83.03 },
    'MAHARAJGANJ': { lat: 27.14, lng: 83.56 },
    'MAHRAJGANJ': { lat: 27.14, lng: 83.56 }, // Alternate spelling
    'GORAKHPUR': { lat: 26.76, lng: 83.37 },
    'KUSHINAGAR': { lat: 26.74, lng: 83.89 },
    'KUSHI NAGAR': { lat: 26.74, lng: 83.89 }, // Alternate spelling
    'DEORIA': { lat: 26.50, lng: 83.78 },
    'AZAMGARH': { lat: 26.07, lng: 83.18 },
    'MAU': { lat: 25.94, lng: 83.56 },
    'BALLIA': { lat: 25.76, lng: 84.15 },

    // Southern UP Districts
    'JAUNPUR': { lat: 25.75, lng: 82.68 },
    'GHAZIPUR': { lat: 25.58, lng: 83.58 },
    'CHANDAULI': { lat: 25.27, lng: 83.27 },
    'VARANASI': { lat: 25.32, lng: 82.97 },
    'SANT RAVIDAS NAGAR': { lat: 25.38, lng: 82.60 },
    'BHADOHI': { lat: 25.40, lng: 82.57 },
    'MIRZAPUR': { lat: 25.15, lng: 82.57 },
    'SONBHADRA': { lat: 24.70, lng: 83.07 }
};

/**
 * Get centroid coordinates for a district
 * @param {string} districtName - Name of the district
 * @returns {Object|null} - {lat, lng} or null if not found
 */
export const getDistrictCentroid = (districtName) => {
    if (!districtName) return null;

    // Normalize district name: trim, uppercase, remove special characters
    const normalized = districtName.trim().toUpperCase();

    // Direct lookup
    if (UP_DISTRICT_CENTROIDS[normalized]) {
        return UP_DISTRICT_CENTROIDS[normalized];
    }

    // Try partial matching for common variations
    const partialMatch = Object.keys(UP_DISTRICT_CENTROIDS).find(key =>
        key.includes(normalized) || normalized.includes(key)
    );

    if (partialMatch) {
        return UP_DISTRICT_CENTROIDS[partialMatch];
    }

    return null;
};

/**
 * Get all district names
 * @returns {Array<string>} - Array of district names
 */
export const getAllDistrictNames = () => {
    return Object.keys(UP_DISTRICT_CENTROIDS);
};

/**
 * Check if coordinates are within UP bounds
 * @param {number} lat - Latitude
 * @param {number} lng - Longitude
 * @returns {boolean} - True if within UP bounds
 */
export const isWithinUPBounds = (lat, lng) => {
    // UP bounds: Lat 23.52°N to 31.28°N, Lng 77.03°E to 84.39°E
    return lat >= 23.52 && lat <= 31.28 && lng >= 77.03 && lng <= 84.39;
};
