import axios from 'axios';
import './App.css'
import AllUsers from './components/allUser/AllUsers'
import Form from './components/form/Form'
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setUsers } from './features/users/UserSlice';
import { GoogleOAuthProvider } from '@react-oauth/google';
import Spinner from './components/Spinner/Spinner';

function App() {
   const [loading, setLoading] = useState(false);
  const users = useSelector((state) => state.allUsers.value)
  const dispatch = useDispatch()
  const fetchUsers = async () => {
    setLoading(true)
    try {
      const response = await axios.get('http://localhost:3001/fetchAllUsers');
      dispatch(setUsers(response.data));
    } catch (error) {
      console.error('Failed to fetch users:', error);
    }
    setLoading(false)
  };

  // Fetch all users on component mount
  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      {loading && <Spinner />}
      <GoogleOAuthProvider clientId='189705254988-ngv0edpk8pl08h4h8m6a7ob1gi50bgq1.apps.googleusercontent.com'>
        <Form onUserAdded={fetchUsers} setLoading={setLoading}/>
      </GoogleOAuthProvider>
      <AllUsers users={users} onDeleteSuccess={fetchUsers} setLoading={setLoading}/>
    </>
  )
}

export default App
