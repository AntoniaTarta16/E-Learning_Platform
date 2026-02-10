import React from 'react';
import './CourseModal.css';

const CourseModal = ({ course, onClose }) => {
    if (!course) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>×</button>

                <div className="course-card">
                    <h3>{course.name}</h3>
                    <p><strong>Domain:</strong> {course.category}</p>
                    <p>Start Date: {new Date(course.startDate).toLocaleDateString()}</p>
                    <p>End Date: {new Date(course.endDate).toLocaleDateString()}</p>
                    <p>Sessions: {course.sessions}</p>
                    <p>Open Slots: {course.openSlots}</p>
                    <p>Languages: {course.languages.join(', ')}</p>

                    <div className="price">
                        {course.discountPrice ? (
                            <>
                                <span className="discount">{course.discountPrice} $</span>
                                <span className="original">{course.price} $</span>
                                <p className="valid">(valid until {new Date(course.discountValidUntil).toLocaleDateString()})</p>
                            </>
                        ) : (
                            <span className="normal">{course.price} $</span>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseModal;
