import { Router } from 'express';
import { getAllfaculty, getAllStudent,facultyApprove} from '../controllers/AdminController.js';
import { isAuthenticated } from '../Middlewares/authMiddleware.js';
const router = Router();


router.get('/faculty',isAuthenticated,getAllfaculty)
router.get('/student',isAuthenticated,getAllStudent)
router.post('/:id/faculty',isAuthenticated,facultyApprove)
export default router;