import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import './Courses.css';
import { useCourses } from '../../context/CoursesContext';
import AddCourseModal from '../../components/add-course/AddCourseModal';
import EditCourseModal from '../../components/edit-course/EditCourseModal';
import EnrollModal from "../../components/enroll-modal/EnrollModal";
import {toast} from "react-toastify";

const Courses = () => {
    const location = useLocation();
    const searchResults = location.state?.searchResults || null;

    const { courses } = useCourses();
    const user = JSON.parse(localStorage.getItem('user'));
    const role = user?.role;

    const [startDate, setStartDate] = useState(null);
    const [endDate, setEndDate] = useState(null);
    const [selectedDomains, setSelectedDomains] = useState([]);
    const [selectedLanguage, setSelectedLanguage] = useState('');

    const domains = [...new Set(
        courses.map(c => c.category.trim().toUpperCase())
    )];

    const languages = [...new Set(
        courses.flatMap(c => c.languages.map(lang => lang.trim().toUpperCase()))
    )];


    const handleDomainChange = (e) => {
        const { value, checked } = e.target;
        setSelectedDomains((prev) =>
            checked ? [...prev, value] : prev.filter((d) => d !== value)
        );
    };

    const userLang = navigator.language.slice(0, 2);

    const applyFilters = (data) => {
        return data
            .filter(course => {
                const courseStart = new Date(course.startDate);
                const courseEnd = new Date(course.endDate);

                if (startDate && courseStart < startDate) return false;
                if (endDate && courseEnd > endDate) return false;
                if (
                    selectedDomains.length &&
                    !selectedDomains.some(
                        domain => domain.toLowerCase() === course.category.toLowerCase()
                    )
                ) {
                    return false;
                }
                if (
                    selectedLanguage &&
                    !course.languages.some(
                        lang => lang.toLowerCase() === selectedLanguage.toLowerCase()
                    )
                ) {
                    return false;
                }

                return true;

            })
            .sort((a, b) => {
                const aHasLang = a.languages.includes(userLang);
                const bHasLang = b.languages.includes(userLang);
                return bHasLang - aHasLang;
            });
    };

    const filteredCourses = searchResults
        ? applyFilters(searchResults)
        : applyFilters(courses);

    const discounted = filteredCourses.filter(c =>
        c.newPrice &&
        c.discountValidUntil &&
        new Date(c.discountValidUntil) >= new Date()
    );

    const normal = filteredCourses.filter(c =>
        !c.newPrice || !c.discountValidUntil || new Date(c.discountValidUntil) < new Date()
    );

    const [showAddModal, setShowAddModal] = useState(false);

    return (
        <div className="courses-wrapper">
            <div className="sidebar">
                {role === 'professor' && (
                    <button
                        className="add-course-btn"
                        onClick={() => setShowAddModal(true)}
                    >
                        Add Course
                    </button>
                )}
                <div className="calendar-section">
                    <p>Start date</p>
                    <DatePicker
                        selected={startDate}
                        onChange={(date) => setStartDate(date)}
                        placeholderText="Select start date"
                        className="date-picker"
                    />
                    <p>End date</p>
                    <DatePicker
                        selected={endDate}
                        onChange={(date) => setEndDate(date)}
                        placeholderText="Select end date"
                        className="date-picker"
                    />
                </div>

                <div className="domains">
                    <p>Domains</p>
                    {domains.map((d) => (
                        <div key={d}>
                            <input
                                type="checkbox"
                                id={`domain-${d}`}
                                value={d}
                                onChange={handleDomainChange}
                            />
                            <label htmlFor={`domain-${d}`}>{d}</label>
                        </div>
                    ))}
                </div>

                <select
                    className="language-select"
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                >
                    <option value="" disabled hidden>Select language</option>
                    {languages.map((lang) => (
                        <option key={lang} value={lang}>{lang}</option>
                    ))}
                </select>
            </div>

            <div className="content">
                {discounted.length > 0 && (
                    <>
                        <h2>Courses on Offer</h2>
                        <div className="courses-grid">
                            {discounted.map(course => (
                                <CourseCard key={course._id} course={course} />
                            ))}
                        </div>
                    </>
                )}

                <h2 style={{ marginTop: '3rem' }}>Other Courses</h2>
                <div className="courses-grid">
                    {normal.map(course => (
                        <CourseCard key={course._id} course={course} />
                    ))}
                </div>
            </div>

            {showAddModal && (
                <AddCourseModal onClose={() => setShowAddModal(false)} />
            )}
        </div>
    );
};

const CourseCard = ({ course }) => {
    const { refreshCourses } = useCourses();

    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));
    const role = user?.role;
    const [showEditModal, setShowEditModal] = useState(false);
    const [showEnrollModal, setShowEnrollModal] = useState(false);
    const [status, setStatus] = useState({ isEnrolled: false, hasSlots: true });

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token || !course._id) return;

        fetch(`http://localhost:5000/api/enrollments/${course._id}/status`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => res.json())
            .then(data => setStatus(data))
            .catch(err => console.error('Status check error:', err));
    }, [course._id]);

    const handleDelete = async () => {
        const token = localStorage.getItem('token');
        try {
            const res = await fetch(`http://localhost:5000/api/courses/${course._id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (!res.ok) {
                throw new Error("Delete failed");
            }

            toast.success("Course deleted successfully");
            refreshCourses();
        } catch (err) {
            console.error("Error deleting course:", err);
            toast.error("Error deleting course");
        }
    };

    const handleClick = () => {
        if (role === 'professor' && user?.id?.toString() === course.idProfessor?.toString()) {
            navigate(`/report/${course._id}`);
        }
    };

    return (
        <div className="course-card" >
            {role === 'professor' && user?.id?.toString() === course.idProfessor?.toString() && (
                <div className="course-actions">
                    <img src="/bin.png" alt="Delete" className="icon-button"
                         onClick={handleDelete} />
                    <img
                        src="/pen.png"
                        alt="Edit"
                        className="icon-button"
                        onClick={() => setShowEditModal(true)}
                    />
                </div>
            )}

            <div onClick={handleClick}><h3>{course.name}</h3></div>
            <p><strong>Domain:</strong> {course.category}</p>
            <p>Start Date: {new Date(course.startDate).toLocaleDateString()}</p>
            <p>End Date: {new Date(course.endDate).toLocaleDateString()}</p>
            <p>Sessions: {course.sessions}</p>
            <p>Open Slots: {course.openSlots}</p>
            <p>Languages: {course.languages.join(', ')}</p>

            <div className="price">
                {course.newPrice && course.discountValidUntil && (
                    new Date(course.discountValidUntil) >= new Date()
                ) ? (
                    <>
                        <span className="discount">{course.newPrice.toFixed(0)} $</span>
                        <span className="original">{course.price} $</span>
                        <p className="valid">(valid
                            until {new Date(course.discountValidUntil).toLocaleDateString()})</p>
                    </>
                ) : (
                    <span className="normal">{course.price} $</span>
                )}
            </div>

            {role === 'student' && (
                <>
                    {status.isEnrolled ? (
                        <button className="enroll-btn" disabled>Enrolled</button>
                    ) : status.hasSlots ? (
                        <>
                            <button className="enroll-btn" onClick={() => setShowEnrollModal(true)}>Enroll</button>
                            {showEnrollModal && (
                                <EnrollModal course={course} onClose={() => setShowEnrollModal(false)} />
                            )}
                        </>
                    ) : (
                        <button className="enroll-btn" disabled>No available seats</button>
                    )}
                </>
            )}

            {showEditModal && (
                <EditCourseModal
                    course={course}
                    onClose={() => setShowEditModal(false)}
                />
            )}
        </div>
    );
};

export default Courses;
