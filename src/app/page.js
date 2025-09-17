import { useEffect, useState } from 'react';
import LocationSection from '../components/LocationSection';
import { fetchLocationData } from '../lib/locationService';

export default function Home() {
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
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <main>
            <LocationSection location={location} />
        </main>
    );
}