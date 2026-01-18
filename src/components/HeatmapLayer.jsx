import { useEffect } from 'react';
import { useMap } from 'react-leaflet';
import L from 'leaflet';
import heatLayer from '../vendor/LeafletHeat'; // Import local version

const HeatmapLayer = ({ points }) => {
    const map = useMap();

    useEffect(() => {
        if (!points || points.length === 0) return;

        // Normalizing intensity: Find max enrollment to scale intensity to 0-1
        const maxVal = Math.max(...points.map(p => p[2]));
        // Scale points: [lat, lng, normalized_intensity]
        const heatPoints = points.map(p => [p[0], p[1], p[2] / maxVal]);

        // Remove existing heat layers to prevent stacking on re-renders
        map.eachLayer(layer => {
            if (layer._heat) {
                map.removeLayer(layer);
            }
        });

        // "Ultra-modern GIS heatmap" Configuration
        try {
            if (typeof heatLayer !== 'function') {
                console.error("LeafletHeat failed to load: heatLayer is not a function", heatLayer);
                return;
            }

            const heat = heatLayer(heatPoints, {
                radius: 40,       // Larger radius for smoother coverage
                blur: 30,         // High blur for "glowing" effect
                maxZoom: 7,       // Adjust to keep intensity consistent at zoom
                minOpacity: 0.1,  // Subtle base
                zIndex: 400,      // Ensure it's below the states pane (450)
                gradient: {
                    // Strict Color Ramp: Deep Blue -> Cyan -> Yellow -> Red
                    0.0: '#000033', // Very Deep Blue (almost black/transparent)
                    0.2: '#0000ff', // Deep Blue
                    0.4: '#00ffff', // Cyan
                    0.6: '#ffff00', // Yellow
                    0.8: '#ff8000', // Orange
                    1.0: '#ff0000'  // Bright Red
                }
            }).addTo(map);

            // Ensure heatmap doesn't block interactions
            if (heat._canvas) {
                heat._canvas.style.pointerEvents = 'none';
            }

            return () => {
                if (map && heat) map.removeLayer(heat);
            };
        } catch (err) {
            console.error("Error initializing HeatmapLayer:", err);
        }
    }, [map, points]);

    return null;
};

export default HeatmapLayer;
