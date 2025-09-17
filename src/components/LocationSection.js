import React, { useEffect, useState } from 'react';
import LocationData from './LocationData';
import { fetchLocationData } from '../lib/locationService';

const LocationSection = () => {
    const [location, setLocation] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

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
            <section id="location-data-section" className="section-block section-block--expandable">
                <div className="section-block__title">
                    <h2 className="text-base font-semibold leading-6 text-aux-black">Dados de localidade</h2>
                </div>
                <div className="section-block__content section-block__content--location-data">
                    <LocationData location={location} />
                </div>
            </section>
        </div>
    );
};

export default LocationSection;