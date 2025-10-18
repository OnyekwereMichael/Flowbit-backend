import express from 'express';
import { verify } from 'crypto';
import { verifyToken } from '../middleware/verifyToken.js';
import {signup, verifyEmail} from "../controllers/user.controllers.js"


const router = express.Router();

// router.get('/get-user', verifyToken, checkAuth);
router.post('/signup', signup);
// router.post('/login', login);
// router.post('/logout', logout);

router.post("/verify-email", verifyEmail)
// router.post("/forgot-password", forgotPassword)
// router.post("/reset-password/:token", resetPassword)

export default router;