import React, { useState } from 'react'
import './Form.css'
import axios from '../../config/axiosConfig'
import { useGoogleLogin } from '@react-oauth/google'

export default function Form({ onUserAdded }) {

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        number: '',
        gender: ''
    })

    const handleChange = (e) => {
        const { name, value } = e.target

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.user != '' && formData.number != '' && formData.email != '' && formData.gender != '') {

            try {
                const response = await axios.post('/addUser', formData);

                if (response.status === 201 || response.status === 200) {
                    alert(response.data.mes);
                    if (onUserAdded) onUserAdded();
                    // Optionally reset form
                    setFormData({
                        name: '',
                        email: '',
                        number: '',
                        gender: '',
                    });

                } else {
                    alert('Something went wrong!');
                }
            } catch (error) {
                console.error('Error adding user:', error);
                alert('Failed to add user');
            }
        } else { alert('Any Field is missing') }
    };

    const responseGoogle = async (authResult) => {
        try {
            if (authResult['code']) {
                const response = await axios.get(`/googleAuth?code=${authResult['code']}`)
                if (response.status === 201 || response.status === 200) {
                    alert(response.data.mes)
                    if (onUserAdded) onUserAdded();
                }
                else {
                    alert(response.data.mes)
                }
            }
        } catch (error) {
            console.log('Error whie requesting google code ', error.message)
        }
    }

    const handleGoogleLogin = useGoogleLogin({
        onSuccess: responseGoogle,
        onError: (err) => console.log(err),
        flow: 'auth-code'
    })
    return (
        <div className="form-container">
            <div className="form-box">
                <form>
                    <label htmlFor="name">Name</label>
                    <input type="text" name="name" id="name" onChange={handleChange} value={formData.name} />

                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="email" onChange={handleChange} value={formData.email} />

                    <label htmlFor="number">Number</label>
                    <input type="number" name="number" id="number" onChange={handleChange} value={formData.number} />

                    <label>Gender</label>
                    <div className="gender-group">
                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                checked={formData.gender === 'Male'}
                                onChange={handleChange}
                            />
                            Male
                        </label>
                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                checked={formData.gender === 'Female'}
                                onChange={handleChange}
                            />
                            Female
                        </label>
                    </div>

                    <button type="submit" onClick={handleSubmit}>Submit</button>
                    <button type="button" onClick={handleGoogleLogin}>Sign In With Google</button>
                </form>
            </div>
        </div>

    )
}
