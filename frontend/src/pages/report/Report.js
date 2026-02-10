import React, { useEffect, useRef, useState } from 'react';
import './Report.css';
import { Chart } from 'chart.js/auto';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import '@fullcalendar/core';
import '@fullcalendar/daygrid';

import { useCourses } from '../../context/CoursesContext';
import { useParams } from 'react-router-dom';

const Report = () => {
    const chartRef = useRef(null);
    const chartInstance = useRef(null);

    const [enrollments, setEnrollments] = useState([]);

    const { idCourse } = useParams();
    const { courses } = useCourses();
    const [selectedDate, setSelectedDate] = useState(null);

    const course = courses.find(c => c._id === idCourse);

    useEffect(() => {
        const token = localStorage.getItem('token');
        fetch(`http://localhost:5000/api/enrollments/course/${idCourse}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then(res => res.json())
            .then(data => {
                console.log("ENROLLMENTS BACKEND:", data);
                setEnrollments(data);
            })
            .catch(err => console.error('Failed to load enrollments', err));
    }, [idCourse]);

    const events = enrollments.map((enroll) => ({
        title:"",
        date: enroll.enrolledAt.split("T")[0],
        allDay: true
    }));

    const handleDateClick = (info) => {
        setSelectedDate(info.dateStr);
    };

    const studentsForDate = enrollments.filter(enroll =>
        enroll.enrolledAt.startsWith(selectedDate)
    );

    const monthlyCounts = new Array(12).fill(0);

    enrollments.forEach((enroll) => {
        const month = new Date(enroll.enrolledAt).getMonth();
        monthlyCounts[month]++;
    });

    const chartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
            {
                label: 'Enrollments per month',
                data: monthlyCounts,
                backgroundColor: '#1d60ac',
            }
        ]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    };

    useEffect(() => {
        const ctx = chartRef.current.getContext('2d');

        if (chartInstance.current) {
            chartInstance.current.destroy();
        }

        chartInstance.current = new Chart(ctx, {
            type: 'bar',
            data: chartData,
            options: chartOptions
        });

        return () => {
            if (chartInstance.current) {
                chartInstance.current.destroy();
            }
        };
    }, [enrollments]);

    return (
        <div className="teacher-report-container">
            <div className="course-card-report">
                <h3>{course.name}</h3>
                <p><strong>Start Date:</strong> {new Date(course.startDate).toLocaleDateString()}</p>
                <p><strong>End Date:</strong> {new Date(course.endDate).toLocaleDateString()}</p>
                <p><strong>Sessions:</strong> {course.sessions}</p>
                <p><strong>Open Slots:</strong> {course.openSlots}</p>
                <p><strong>Language:</strong> {course.languages.join(', ')}</p>
            </div>

            <div className="calendar-section-report">
                <h3>Students Assigned</h3>
                <FullCalendar
                    plugins={[dayGridPlugin, interactionPlugin]}
                    initialView="dayGridMonth"
                    height={500}
                    dateClick={handleDateClick}
                    events={events}
                />
                {selectedDate && (
                    <div className="enrollment-list">
                        <h4>Enrollments on {selectedDate}</h4>
                        <ul>
                            {studentsForDate.map((s, i) => (
                                <li key={i}>{s.firstName} {s.secondName}</li>
                            ))}
                        </ul>
                    </div>
                )}
            </div>

            <div className="chart-section-report">
                <h3>Monthly Statistics</h3>
                <div style={{height: 300}}>
                    <canvas ref={chartRef}></canvas>
                </div>
            </div>
        </div>
    );
};
export default Report;
