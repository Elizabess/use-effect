import React, { useState } from 'react';
import List from './components/List';
import Details from './components/Details';

const App = () => {
    const [selectedUser, setSelectedUser] = useState({});

    return (
        <div style={{ display: 'flex' }}>
            <div style={{ flex: 1 }}>
                <List onSelectUser={setSelectedUser} />
            </div>
            <div style={{ flex: 1 }}>
                <Details info={selectedUser} />
            </div>
        </div>
    );
};

export default App;
