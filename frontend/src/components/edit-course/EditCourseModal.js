import React, { useState, useEffect } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useCourses } from '../../context/CoursesContext';
import {toast} from "react-toastify";
import './EditCourseModal.css';

const EditCourseModal = ({ course, onClose }) => {
    const [title, setTitle] = useState('');
    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [sessions, setSessions] = useState('');
    const [slots, setSlots] = useState('');
    const [price, setPrice] = useState('');
    const [languages, setLanguages] = useState('');
    const [newPrice, setNewPrice] = useState('');
    const [discountValidUntil, setDiscountValidUntil] = useState(null);
    const [errors, setErrors] = useState({});

    const { refreshCourses } = useCourses();

    useEffect(() => {
        if (course) {
            setTitle(course.name || '');
            setStartDate(new Date(course.startDate));
            setEndDate(new Date(course.endDate));
            setSessions(course.sessions);
            setSlots(course.openSlots);
            setPrice(course.price);
            setLanguages(course.languages?.join(', ') || '');
            setNewPrice(course.newPrice || '');
            setDiscountValidUntil(course.discountValidUntil ? new Date(course.discountValidUntil) : null);
        }
    }, [course]);

    const validate = () => {
        const newErrors = {};
        if (!title.trim()) newErrors.title = 'Name is required';
        if (!startDate) newErrors.startDate = 'Start date is required';
        if (!endDate) newErrors.endDate = 'End date is required';
        if (startDate && endDate && startDate >= endDate) newErrors.dateOrder = 'Start must be before end date';
        if (!sessions || sessions <= 0) newErrors.sessions = 'Sessions must be positive';
        if (!slots || slots <= 0) newErrors.slots = 'Open slots must be positive';
        if (!languages.trim()) newErrors.languages = 'Languages are required';
        if ((newPrice && !discountValidUntil) || (!newPrice && discountValidUntil)) {
            newErrors.discount = 'Both discount price and valid date must be provided';
        }
        if (newPrice && parseInt(newPrice) >= parseInt(price)) {
            newErrors.discount = 'Discount price must be less than original price';
        }
        if (discountValidUntil) {
            if (discountValidUntil > startDate) {
                newErrors.discount = 'Discount end date must be before course start date';
            }
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSave = async () => {
        if (!validate()) return;

        const token = localStorage.getItem('token');

        const updatedCourse = {
            name: title,
            startDate,
            endDate,
            sessions: parseInt(sessions),
            openSlots: parseInt(slots),
            price: parseInt(price),
            newPrice: parseInt(newPrice),
            discountValidUntil,
            languages: languages.split(',').map(lang => lang.trim()),
        };

        try {
            const res = await fetch(`http://localhost:5000/api/courses/${course._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(updatedCourse)
            });

            if (!res.ok) {
                throw new Error('Failed to update course');
            }

            toast.success('Course updated successfully!');
            refreshCourses();
            onClose();
        } catch (err) {
            toast.error('Error updating course');
            console.error(err);
        }
    };

    if (!course) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="edit-course-modal" onClick={e => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>×</button>
                <h2>EDIT COURSE</h2>

                <label>Name:</label>
                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)}/>
                {errors.title && <p className="error">{errors.title}</p>}

                <div className="date-pickers">
                    <div>
                        <label>Start Date:</label>
                        <DatePicker selected={startDate} onChange={setStartDate} className="date-picker"/>
                        {errors.startDate && <p className="error">{errors.startDate}</p>}
                    </div>
                    <div>
                        <label>End Date:</label>
                        <DatePicker selected={endDate} onChange={setEndDate} className="date-picker"/>
                        {errors.endDate && <p className="error">{errors.endDate}</p>}
                    </div>
                </div>
                {errors.dateOrder && <p className="error">{errors.dateOrder}</p>}

                <label>Sessions:</label>
                <input type="number" value={sessions} onChange={(e) => setSessions(e.target.value)}/>
                {errors.sessions && <p className="error">{errors.sessions}</p>}

                <label>Open Slots:</label>
                <input type="number" value={slots} onChange={(e) => setSlots(e.target.value)}/>
                {errors.slots && <p className="error">{errors.slots}</p>}

                <label>Price:</label>
                <input type="number" value={price} onChange={(e) => setPrice(e.target.value)}/>
                {errors.price && <p className="error">{errors.price}</p>}

                <label>Languages:</label>
                <input type="text" value={languages} onChange={(e) => setLanguages(e.target.value)}/>
                {errors.languages && <p className="error">{errors.languages}</p>}

                <label>New Price:</label>
                <input type="number" placeholder="New Price" value={newPrice} onChange={e => setNewPrice(e.target.value)}/>

                <div>
                    <label>Discount Valid Until:</label>
                    <DatePicker
                        selected={discountValidUntil}
                        onChange={(date) => setDiscountValidUntil(date)}
                        placeholderText="Discount valid until"
                        className="date-picker"
                    />
                    {errors.discount && <p className="error">{errors.discount}</p>}
                </div>

                <button className="edit-btn" onClick={handleSave}>EDIT</button>
            </div>
        </div>
    );
};

export default EditCourseModal;
