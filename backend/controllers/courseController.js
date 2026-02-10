import Course from '../models/Course.js';

export const getCourses = async (req, res) => {
    try {
        const courses = await Course.find();
        res.json(courses);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

export const createCourse = async (req, res) => {
    try {
        const {
            name, category, startDate, endDate,
            sessions, openSlots, price, languages
        } = req.body;

        const newCourse = new Course({
            name,
            category,
            startDate,
            endDate,
            sessions,
            openSlots,
            price,
            languages,
            idProfessor: req.user.id
        });

        const saved = await newCourse.save();
        res.status(201).json(saved);
    } catch (err) {
        console.error("Error creating course:", err);
        res.status(500).json({ message: 'Server error while adding course' });
    }
};


export const deleteCourse = async (req, res) => {
    try {
        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({ message: 'Course not found' });
        }

        if (course.idProfessor.toString() !== req.user.id) {
            return res.status(403).json({ message: 'Not authorized to delete this course' });
        }

        await course.deleteOne();
        res.status(200).json({ message: 'Course deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Error deleting course' });
    }
};

export const updateCourse = async (req, res) => {
    const { id } = req.params;
    const updateData = req.body;

    try {
        const updated = await Course.findByIdAndUpdate(id, updateData, { new: true });
        if (!updated) {
            return res.status(404).json({ message: 'Course not found' });
        }
        res.status(200).json(updated);
    } catch (err) {
        res.status(500).json({ message: 'Error updating course' });
    }
};
