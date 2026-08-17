import { Router } from 'express'
import * as c from '../controllers/authController.js'
import { requireAuth, requireRole } from '../middleware/auth.js'
import { asyncHandler } from '../utils/http.js'
const r=Router()
r.post('/register',asyncHandler(c.register));r.post('/login',asyncHandler(c.login));r.post('/firebase',asyncHandler(c.firebaseLogin));r.post('/verify-2fa',asyncHandler(c.verify2FA));r.post('/resend-2fa',asyncHandler(c.resend2FA));r.get('/me',requireAuth,asyncHandler(c.me));r.put('/profile',requireAuth,asyncHandler(c.profile));r.get('/users',requireAuth,requireRole('admin'),asyncHandler(c.users));export default r
