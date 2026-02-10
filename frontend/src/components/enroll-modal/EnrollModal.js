import React, { useState } from 'react';
import {toast} from "react-toastify";
import './EnrollModal.css';

const EnrollModal = ({ course, onClose }) => {
    const [firstName, setFirstName] = useState('');
    const [secondName, setSecondName] = useState('');
    const [phone, setPhone] = useState('');

    const [errors, setErrors] = useState({});
    const validate = () => {
        const newErrors = {};
        if (!firstName.trim()) newErrors.firstName = "First name is required";
        if (!secondName.trim()) newErrors.secondName = "Second name is required";
        if (!phone.trim()) newErrors.phone = "Phone number is required";
        else if (!/^\d{10,15}$/.test(phone)) newErrors.phone = "Enter a valid phone number";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) {
            return;
        }

        const token = localStorage.getItem('token');

        try {
            const res = await fetch('http://localhost:5000/api/enrollments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    idCourse: course._id,
                    firstName,
                    secondName,
                    phone
                })
            });

            if (!res.ok) {
                const err = await res.json();
                throw new Error(err.message || 'Enrollment failed');
            }

            toast.success('Enrolled successfully!');
            window.location.reload();
            onClose();
        } catch (err) {
            toast.error(err.message);
            console.error(err);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="enroll-modal" onClick={(e) => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>×</button>
                <h2>{course.name}</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="First Name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className={errors.firstName ? 'input-error' : ''}
                    />
                    {errors.firstName && <span className="error">{errors.firstName}</span>}

                    <input
                        type="text"
                        placeholder="Second Name"
                        value={secondName}
                        onChange={(e) => setSecondName(e.target.value)}
                        className={errors.secondName ? 'input-error' : ''}
                    />
                    {errors.secondName && <span className="error">{errors.secondName}</span>}

                    <input
                        type="tel"
                        placeholder="Phone Number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className={errors.phone ? 'input-error' : ''}
                    />
                    {errors.phone && <span className="error">{errors.phone}</span>}

                    <button type="submit" className="enroll-btn">Enroll</button>
                </form>
            </div>
        </div>
    );
};

export default EnrollModal;
