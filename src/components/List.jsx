import React, { useEffect, useState } from 'react';

const List = ({ onSelectUser }) => {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchUsers = async () => {
            const response = await fetch(`https://raw.githubusercontent.com/netology-code/ra16-homeworks/master/hooks-context/use-effect/data/users.json`);
            const data = await response.json();
            setUsers(data);
        };

        fetchUsers();
    }, []);

    return (
        <ul>
            {users.map(user => (
                <li key={user.id} onClick={() => onSelectUser(user)}>
                    {user.name}
                </li>
            ))}
        </ul>
    );
};

export default List;
