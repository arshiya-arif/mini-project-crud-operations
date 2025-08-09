import { Router } from 'express';
import { getProfile, likePost, getEditPost, createPost, updatePost, deletePost } from '../controllers/postController.js';
import { isLoggedIn } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/profile', isLoggedIn, getProfile);
router.get('/like/:postid', isLoggedIn, likePost);
router.get('/edit/:id', isLoggedIn, getEditPost);
router.post('/post', isLoggedIn, createPost);
router.post('/update/:id', isLoggedIn, updatePost);
router.get('/delete/:id', isLoggedIn, deletePost);

export default router;
