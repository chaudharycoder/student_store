import { Router } from 'express';
import {  registration,login,logout,getProfile } from '../controllers/UserController.js';
import { isAuthenticated } from '../Middlewares/authMiddleware.js';
const router = Router();

router.post('/register', registration);
router.post('/login', login);
router.post('/logout',isAuthenticated,logout)
router.get('/profile',isAuthenticated,getProfile)
export default router;
