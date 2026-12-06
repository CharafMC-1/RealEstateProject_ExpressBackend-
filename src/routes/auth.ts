import { Router } from 'express';

import {
    login,
    me,
    logout
} from '../controllers/auth.ts';

import { authenticate } from '../middlewares/auth.ts';

const router = Router();


router.post('/login', login);

router.get('/me', authenticate, me);

router.post('/logout', logout);

export default router;