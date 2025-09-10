import React, { useEffect, useState } from 'react'
import './AllUsers.css'
import axios from '../../config/axiosConfig'

export default function AllUsers({ users, onDeleteSuccess }) {

     const [showEditModal, setShowEditModal] = useState(false);
    const [editData, setEditData] = useState({
        _id: '',
        name: '',
        email: '',
        number: '',
        gender: ''
    });

   

    const handleEdit = (user) => {
        setEditData(user);
        setShowEditModal(true);
    };

    // Handle Input Change
    const handleEditChange = (e) => {
        const { name, value } = e.target;
        setEditData((prev) => ({ ...prev, [name]: value }));
    };

   const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`/editUser/${editData._id}`, editData);
            setShowEditModal(false);
            if (onDeleteSuccess) onDeleteSuccess() // Refresh users
        } catch (error) {
            console.error('Error updating user:', error);
        }
    };

    const handleDelete = async (id) => {
        try {
            const response = await axios.post(`/deleteUser/${id}`);

            if (response.status === 201 || response.status === 200) {
                alert(response.data.mes);
                if (onDeleteSuccess) onDeleteSuccess();
                // Optionally reset form
            } else {
                alert('Something went wrong!');
            }
        } catch (error) {
            console.error('Error deleting user:', error);
            alert('Failed to delete user');
        }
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
                        <form onSubmit={handleUpdate}>
                            <label>Name</label>
                            <input
                                type="text"
                                name="name"
                                value={editData.name}
                                onChange={handleEditChange}
                                required
                            />

                            <label>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={editData.email}
                                onChange={handleEditChange}
                                disabled
                            />

                            <label>Number</label>
                            <input
                                type="number"
                                name="number"
                                value={editData.number}
                                onChange={handleEditChange}
                                required
                            />

                            <label>Gender</label>
                            <div className="gender-group">
                                <label>
                                    <input
                                        type="radio"
                                        name="gender"
                                        value="Male"
                                        checked={editData.gender === 'Male'}
                                        onChange={handleEditChange}
                                    />
                                    Male
                                </label>
                                <label>
                                    <input
                                        type="radio"
                                        name="gender"
                                        value="Female"
                                        checked={editData.gender === 'Female'}
                                        onChange={handleEditChange}
                                    />
                                    Female
                                </label>
                            </div>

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
