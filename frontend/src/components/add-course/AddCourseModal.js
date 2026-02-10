import React, { useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useCourses } from '../../context/CoursesContext';
import { toast } from 'react-toastify';
import './AddCourseModal.css';

const AddCourseModal = ({ onClose }) => {
    const { refreshCourses } = useCourses();

    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('');
    const [sessions, setSessions] = useState('');
    const [slots, setSlots] = useState('');
    const [languages, setLanguages] = useState('');
    const [price, setPrice] = useState('');
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};

        if (!title.trim()) {
            newErrors.title = 'Title is required';
        }

        if (!category.trim()) {
            newErrors.category = 'Category is required';
        }


        if (!startDate) {
            newErrors.startDate = 'Start date is required';
        }

        if (!endDate) {
            newErrors.endDate = 'End date is required';
        }

        if (startDate && endDate && startDate >= endDate) {
            newErrors.dateOrder = 'Start date must be before end date';
        }

        if (!sessions) {
            newErrors.sessions = 'Number of sessions is required';
        } else if (parseInt(sessions) <= 0) {
            newErrors.sessions = 'Must be a positive number';
        }

        if (!slots) {
            newErrors.slots = 'Open slots are required';
        } else if (parseInt(slots) <= 0) {
            newErrors.slots = 'Must be a positive number';
        }

        if (!price) {
            newErrors.price = 'Price is required';
        } else if (parseInt(price) <= 0) {
            newErrors.price = 'Must be a positive number';
        }

        if (!languages.trim()) {
            newErrors.languages = 'Languages are required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validate()) {
            return;
        }

        const token = localStorage.getItem('token');

        const newCourse = {
            name: title,
            category,
            startDate,
            endDate,
            sessions: parseInt(sessions),
            openSlots: parseInt(slots),
            languages: languages.split(',').map(lang => lang.trim()),
            price: parseFloat(price)
        };

        console.log("Token being sent:", token);

        try {
            const res = await fetch('http://localhost:5000/api/courses', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(newCourse)
            });

            if (!res.ok) {
                throw new Error('Failed to add course');
            }

            toast.success('Course added successfully!');
            await refreshCourses();
            onClose();
        } catch (err) {
            toast.error('Error adding course');
            console.error(err);
        }
    };

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="add-course-modal" onClick={e => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>×</button>
                <h2>ADD COURSE</h2>

                <input
                    type="text"
                    placeholder="Title"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                />
                {errors.title && <p className="error">{errors.title}</p>}

                <input
                    placeholder="Category"
                    value={category}
                    onChange={e => setCategory(e.target.value)}
                />
                {errors.category && <p className="error">{errors.category}</p>}


                <div className="date-pickers">
                    <div>
                        <p>Start Date:</p>
                        <DatePicker
                            selected={startDate}
                            onChange={(date) => setStartDate(date)}
                            placeholderText="Start Date"
                            className="date-picker"
                        />
                        {errors.startDate && <p className="error">{errors.startDate}</p>}
                    </div>
                    <div>
                        <p>End Date:</p>
                        <DatePicker
                            selected={endDate}
                            onChange={(date) => setEndDate(date)}
                            placeholderText="End Date"
                            className="date-picker"
                        />
                        {errors.endDate && <p className="error">{errors.endDate}</p>}
                    </div>
                </div>
                {errors.dateOrder && <p className="error">{errors.dateOrder}</p>}

                <input
                    type="number"
                    placeholder="Sessions"
                    value={sessions}
                    onChange={e => setSessions(e.target.value)}
                />
                {errors.sessions && <p className="error">{errors.sessions}</p>}

                <input
                    type="number"
                    placeholder="Open Slots"
                    value={slots}
                    onChange={e => setSlots(e.target.value)}
                />
                {errors.slots && <p className="error">{errors.slots}</p>}

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                />
                {errors.price && <p className="error">{errors.price}</p>}


                <input
                    type="text"
                    placeholder="Languages"
                    value={languages}
                    onChange={e => setLanguages(e.target.value)}
                />
                {errors.languages && <p className="error">{errors.languages}</p>}

                <button className="add-btn" onClick={handleSubmit}>ADD</button>
            </div>
        </div>
    );
};

export default AddCourseModal;
