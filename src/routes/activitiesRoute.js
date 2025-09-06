import { Router } from 'express';
import { getData,uploadData,updatedActivity,Validator } from '../controllers/ActivityController.js';
import { isAuthenticated } from '../Middlewares/authMiddleware.js';

const router = Router();

// Create activity (student)
router.post('/', isAuthenticated,uploadData);

// List activities (own for students; filterable for faculty/admin)
router.get('/', isAuthenticated,getData);

// Update own activity (student) if draft/rejected
router.patch('/:id',isAuthenticated, updatedActivity);

// Validation (faculty/admin): approve/reject
router.post('/:id/validate',isAuthenticated, Validator);

export default router;
