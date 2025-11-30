import React, { useEffect, useState } from 'react';

const Details = ({ info }) => {
    const [details, setDetails] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (info.id) {
            const fetchDetails = async () => {
                setLoading(true);
                const response = await fetch('https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/${info.id}.json');
                const data = await response.json();
                setDetails(data);
                setLoading(false);
            };

            fetchDetails();
        }
    }, [info.id]);

    if (loading) return <div>Loading...</div>;
    
    if (!details) return <div>Select a user to see details</div>;

    return (
        <div>
            <img src={details.avatar} alt={details.name} />
            <h2>{details.name}</h2>
            <p>City: {details.city}</p>
            <p>Company: {details.company.name}</p>
            <p>Position: {details.position}</p>
        </div>
    );
};

export default Details;
