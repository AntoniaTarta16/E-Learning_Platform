import express from 'express';
import { authMiddleware, requireRole } from '../middleware/authMiddleware.js';
import { createEnrollment, getEnrollmentStatus, getEnrollmentsByCourse } from '../controllers/enrollmentController.js';

const router = express.Router();

router.post('/', authMiddleware, requireRole('student'), createEnrollment);
router.get('/:courseId/status', authMiddleware, getEnrollmentStatus);
router.get('/course/:idCourse', authMiddleware, requireRole('professor'), getEnrollmentsByCourse);

export default router;
