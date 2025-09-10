import axios from 'axios';
import './App.css'
import AllUsers from './components/allUser/AllUsers'
import Form from './components/form/Form'
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setUsers } from './features/users/UserSlice';

function App() {
  const users = useSelector((state) => state.allUsers.value)
  const dispatch = useDispatch()
  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:3001/fetchAllUsers');
      dispatch(setUsers(response.data));
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
  };

  // Fetch all users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <Form onUserAdded={fetchUsers} />
      <AllUsers users={users} onDeleteSuccess={fetchUsers} />
    </>
  )
}

export default App
