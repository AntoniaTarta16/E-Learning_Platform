import { createContext, useContext, useEffect, useState } from 'react';

export const CoursesContext = createContext();

export const CoursesProvider = ({ children }) => {
    const [courses, setCourses] = useState([]);

    const fetchCourses = () => {
        const token = localStorage.getItem('token');

        fetch('http://localhost:5000/api/courses', {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
            .then(res => {
                if (!res.ok) throw new Error('Unauthorized or failed to fetch');
                return res.json();
            })
            .then(data => setCourses(data))
            .catch(err => console.error('Error fetching courses:', err));
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    return (
        <CoursesContext.Provider value={{ courses, refreshCourses: fetchCourses }}>
            {children}
        </CoursesContext.Provider>
    );
};

export const useCourses = () => useContext(CoursesContext);
