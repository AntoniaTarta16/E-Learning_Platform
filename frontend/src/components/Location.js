import { useEffect } from 'react';

const Location = () => {
    useEffect(() => {
        if (!sessionStorage.getItem('location')) {
            if ('geolocation' in navigator) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const coords = {
                            latitude: position.coords.latitude,
                            longitude: position.coords.longitude,
                        };
                        sessionStorage.setItem('location', JSON.stringify(coords));
                    },
                    (error) => {
                        console.error('Failed to get location:', error.message);
                    }
                );
            } else {
                console.warn('Geolocation not supported');
            }
        }
    }, []);

    return null;
};

export default Location;
