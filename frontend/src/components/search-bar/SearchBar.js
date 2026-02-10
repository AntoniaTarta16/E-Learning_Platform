import React, { useState, useEffect } from 'react';
import { useCourses } from "../../context/CoursesContext";
import CourseModal from "../course-modal/CourseModal";
import { useNavigate } from 'react-router-dom';
import './SearchBar.css';

const SearchBar = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredResults, setFilteredResults] = useState([]);
    const [selectedCourse, setSelectedCourse] = useState(null);
    const { courses } = useCourses();
    const navigate = useNavigate();

    useEffect(() => {
        if (searchTerm.trim().length > 0 && courses?.length) {
            const results = courses.filter((course) =>
                course.name.toLowerCase().includes(searchTerm.toLowerCase())
            ).slice(0, 5);
            setFilteredResults(results);
        } else {
            setFilteredResults([]);
        }
    }, [searchTerm, courses]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (filteredResults.length > 0) {
            navigate('/courses', { state: { searchResults: filteredResults } });
        } else {
            navigate('/courses');
        }
        setSearchTerm('');
    };

    return (
        <div className="search-bar-wrapper">
            <form className="search-bar" onSubmit={handleSubmit}>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search courses..."
                    className="search-input"
                />
                <button type="submit" className="search-button">🔍</button>
            </form>

            {filteredResults.length > 0 && (
                <ul className="search-dropdown">
                    {filteredResults.map((course) => (
                        <li
                            key={course.idCourse}
                            className="search-result-item"
                            onClick={() => setSelectedCourse(course)}
                        >
                            {course.name}
                        </li>
                    ))}
                </ul>
            )}

            {selectedCourse && (
                <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
            )}
        </div>
    );
};

export default SearchBar;
