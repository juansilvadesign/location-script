import React, { useEffect, useState } from 'react';
import { fetchLocationData } from '../lib/locationService';

const LocationData = () => {
    const [location, setLocation] = useState({ country: '', region: '', city: '' });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const getLocation = async () => {
            try {
                const data = await fetchLocationData();
                setLocation(data);
            } catch (err) {
                setError('Unable to fetch location data');
            } finally {
                setLoading(false);
            }
        };

        getLocation();
    }, []);

    if (loading) {
        return <p>Loading location data...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <div>
            <h3>My Location</h3>
            <p>{location.city}, {location.region}, {location.country}</p>
        </div>
    );
};

export default LocationData;