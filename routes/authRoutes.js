import { Router } from 'express';
import { getRegisterPage, getLoginPage, registerUser, loginUser, logoutUser } from '../controllers/authController.js';

const router = Router();

router.get('/', getRegisterPage);
router.get('/login', getLoginPage);
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/logout', logoutUser);

export default router;
