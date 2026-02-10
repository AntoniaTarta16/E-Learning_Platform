import express from 'express';
import { askGemini } from '../controllers/chatController.js';
import {authMiddleware} from "../middleware/authMiddleware.js";

const router = express.Router();

router.post('/', authMiddleware, askGemini);

export default router;
