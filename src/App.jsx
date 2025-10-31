 

import React, { useState } from 'react';
import Users from './components/Users';
import NewUser from './components/NewUser';
import { UsersContext } from './context/UsersContext';

const App = () => {
  const [users, setUsers] = useState([
    { id: 1, username: 'Rimon' },
    { id: 2, username: 'Hasan' }
  ]);

  const handleDeleteUser = (id) => {
    const filteredUsers = users.filter(user => user.id !== id);
    setUsers(filteredUsers);
  };

  const handleAddNewUser = (newUser) => {
     setUsers(prevUsers => [...prevUsers, newUser])
  }

  return (
      <UsersContext.Provider value={{users, setUsers}}>
      <div>
         <NewUser handleAddNewUser = {handleAddNewUser} />
      
         <Users handleDeleteUser={handleDeleteUser} />
      </div>
      </UsersContext.Provider>
  );
};

export default App;





 