import express from 'express';
import { authMiddleware, requireRole } from '../middleware/authMiddleware.js';
import { getCourses, createCourse, deleteCourse, updateCourse } from '../controllers/courseController.js';

const router = express.Router();

router.get('/', getCourses);
router.post('/', authMiddleware, requireRole('professor'), createCourse);
router.delete('/:id', authMiddleware, requireRole('professor'), deleteCourse);
router.put('/:id', authMiddleware, requireRole('professor'), updateCourse);

export default router;
