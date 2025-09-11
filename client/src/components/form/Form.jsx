import React, { useState } from 'react'
import './Form.css'
import axios from '../../config/axiosConfig'
import { useGoogleLogin } from '@react-oauth/google'
import { useFormik } from 'formik'
import { userSchema } from '../../schemas/userSchema'

export default function Form({ onUserAdded, setLoading }) {



    const initialValues = {
        name: '',
        email: '',
        number: '',
        gender: ''
    }

    const { values, errors, touched, handleBlur, handleChange, handleSubmit } = useFormik({
        initialValues,
        validationSchema: userSchema,
        onSubmit: async (values, action) => {
            setLoading(true)
            try {
                const response = await axios.post('/addUser', values);

                if (response.status === 201 || response.status === 200) {
                    alert(response.data.mes);
                    if (onUserAdded) onUserAdded();

                } else {
                    alert('Something went wrong!');
                }
                action.resetForm()
            } catch (error) {
                alert('Error adding user:', error.message);
            }
            setLoading(false)

        }
    })
    console.log(errors)

    const responseGoogle = async (authResult) => {
        setLoading(true)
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
        setLoading(false)
    }

    const handleGoogleLogin = useGoogleLogin({
        onSuccess: responseGoogle,
        onError: (err) => console.log(err),
        flow: 'auth-code'
    })
    return (
        <div className="form-container">
            <div className="form-box">
                <form onSubmit={handleSubmit}>
                    <label htmlFor="name">Name</label>
                    <input type="text" name="name" id="name"
                        onChange={handleChange} value={values.name} onBlur={handleBlur} />
                    {errors.name && touched.name ? <span>{errors.name}</span> : null}

                    <label htmlFor="email">Email</label>
                    <input type="email" name="email" id="email"
                        onChange={handleChange} value={values.email} onBlur={handleBlur} />
                    {errors.email && touched.email ? <span>{errors.email}</span> : null}

                    <label htmlFor="number">Number</label>
                    <input type="text" name="number" id="number"
                        onChange={handleChange} value={values.number} onBlur={handleBlur} />
                    {errors.number && touched.number ? <span>{errors.number}</span> : null}

                    <label>Gender</label>
                    <div className="gender-group">
                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                checked={values.gender === 'Male'}
                                onChange={handleChange}
                            />
                            Male
                        </label>
                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                checked={values.gender === 'Female'}
                                onChange={handleChange}
                            />
                            Female
                        </label>
                    </div>
                    {errors.gender && touched.gender ? <span>{errors.gender}</span> : null}

                    <button type="submit">Submit</button>
                    <button type="button" onClick={handleGoogleLogin}>Sign In With Google</button>
                </form>
            </div>
        </div>

    )
}
