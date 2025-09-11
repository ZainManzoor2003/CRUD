import React, { useEffect, useState } from 'react'
import './AllUsers.css'
import axios from '../../config/axiosConfig'
import { useFormik } from 'formik';
import { userSchema } from '../../schemas/userSchema';

export default function AllUsers({ users, onDeleteSuccess,setLoading }) {

    const [showEditModal, setShowEditModal] = useState(false);
    const initialValues = {
        _id: '',
        email: '',
        name: '',
        number: '',
        gender: ''
    };

    const { values, errors, touched, handleBlur, handleChange, handleSubmit, setValues } = useFormik({
        initialValues,
        validationSchema: userSchema,
        onSubmit: async (values, action) => {
            setLoading(true)
            try {
                await axios.put(`/editUser/${values._id}`, values);
                setShowEditModal(false);
                if (onDeleteSuccess) onDeleteSuccess() // Refresh users
                action.resetForm()
            } catch (error) {
                alert('Error adding user:', error.message);
            }
            setLoading(false)
        }
    })
    console.log(errors)



    const handleEdit = (user) => {
        setValues(user);
        setShowEditModal(true);
    };

    const handleDelete = async (id) => {
        setLoading(true)
        try {
            const response = await axios.post(`/deleteUser/${id}`);

            if (response.status === 201 || response.status === 200) {
                alert(response.data.mes);
                if (onDeleteSuccess) onDeleteSuccess();
            } else {
                alert('Something went wrong!');
            }
        } catch (error) {
            console.error('Error deleting user:', error);
            alert('Failed to delete user');
        }
        setLoading(false)
    }

    return (
        <>
            <div className="user-grid-container">
                {users.map((user) => (
                    <div className="user-card" key={user._id}>
                        <h3>{user.name}</h3>
                        <p><strong>Email:</strong> {user.email}</p>
                        <p><strong>Number:</strong> {user.number}</p>
                        <p><strong>Gender:</strong> {user.gender}</p>
                        <div className="card-actions">
                            <button className="edit-btn" onClick={() => handleEdit(user)}>Edit</button>
                            <button className="delete-btn" onClick={() => handleDelete(user._id)}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
            {showEditModal && (
                <div className="modal-overlay">
                    <div className="modal-form">
                        <h2>Edit User</h2>
                        <form onSubmit={handleSubmit}>
                            <label>Name</label>
                            <input
                                type="text"
                                name="name"
                                value={values.name}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                required
                            />
                            {errors.name && touched.name ? <span>{errors.name}</span> : null}

                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={values.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                disabled
                            />

                            <label>Number</label>
                            <input
                                type="text"
                                name="number"
                                value={values.number}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                required
                            />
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

                            <div className="modal-buttons">
                                <button type="submit" className="edit-btn">Update</button>
                                <button type="button" className="delete-btn" onClick={() => setShowEditModal(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}
