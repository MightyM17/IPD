import React, { useState, useEffect } from 'react';
import axios from 'axios';

function MapComponent({ initialQuery }) {
    const GOOGLE_MAPS_API_KEY = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

    const [map, setMap] = useState(null);
    const [scriptLoaded, setScriptLoaded] = useState(false);

    useEffect(() => {
        const geocodeUrl = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(initialQuery)}&key=${GOOGLE_MAPS_API_KEY}`;

        axios.get(geocodeUrl)
            .then(response => {
                const { results } = response.data;
                if (results.length > 0) {
                    const location = results[0].geometry.location;

                    // Check if the google.maps namespace is available
                    if (window.google && window.google.maps) {
                        // Create a new map if it doesn't exist
                        if (!map) {
                            const newMap = new window.google.maps.Map(document.getElementById('map'), {
                                center: { lat: location.lat, lng: location.lng },
                                zoom: 12,
                            });
                            setMap(newMap);
                        } else {
                            // Update the existing map center
                            map.setCenter({ lat: location.lat, lng: location.lng });
                        }
                    }
                }
            })
            .catch(error => {
                console.error('Error fetching location:', error);
            });
    }, [map]);

    useEffect(() => {
        // Load the Google Maps JavaScript API script dynamically
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_API_KEY}&libraries=geometry,drawing,places`;
        script.async = true;
        script.defer = true;
        script.onload = () => {
            console.log('Google Maps API script loaded');
            setScriptLoaded(true);
        };
        script.onerror = () => {
            console.error('Error loading Google Maps API script');
        };
        document.head.appendChild(script);

        return () => {
            // Remove the script when the component unmounts
            document.head.removeChild(script);
        };
    }, []);

    return (
        <div>
            {scriptLoaded && <div id="map" style={{ height: '500px', width: '99%' }}></div>}
        </div>
    );
}

export default MapComponent;