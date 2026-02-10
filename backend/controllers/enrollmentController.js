import Enrollment from '../models/Enrollment.js';
import Course from '../models/Course.js';

export const createEnrollment = async (req, res) => {
    const idUser = req.user.id;
    const { idCourse, phone, firstName, secondName } = req.body;

    if (!phone || !firstName || !secondName) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    try {
        const course = await Course.findById(idCourse);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        const existing = await Enrollment.findOne({ idCourse, idUser });
        if (existing) {
            return res.status(400).json({ message: 'Already enrolled' });
        }

        const today = new Date().setHours(0, 0, 0, 0);
        const validUntil = course.discountValidUntil
            ? new Date(course.discountValidUntil).setHours(0, 0, 0, 0)
            : null;

        const finalPrice = course.newPrice && validUntil && validUntil >= today
            ? course.newPrice
            : course.price;

        const enrollment = await Enrollment.create({
            idUser,
            idCourse,
            firstName,
            secondName,
            phone,
            enrolledAt: new Date(),
            finalPrice
        });

        res.status(201).json(enrollment);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};


export const getEnrollmentStatus = async (req, res) => {
    const idUser = req.user.id;
    const idCourse = req.params.courseId;

    try {
        const course = await Course.findById(idCourse);
        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        const enrollment = await Enrollment.findOne({ idUser: idUser, idCourse: idCourse });
        const enrollmentCount = await Enrollment.countDocuments({ idCourse });
        const hasSlots = enrollmentCount < course.openSlots;
        const isEnrolled = !!enrollment;

        res.json({ isEnrolled, hasSlots });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error checking enrollment status' });
    }
};

export const getEnrollmentsByCourse = async (req, res) => {
    const { idCourse } = req.params;

    try {
        const enrollments = await Enrollment.find({ idCourse: idCourse });
        res.json(enrollments);
    } catch (err) {
        console.error('Failed to fetch enrollments', err);
        res.status(500).json({ message: 'Server error fetching enrollments' });
    }
};

