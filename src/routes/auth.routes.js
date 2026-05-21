import { Router } from "express"
import { authRegisterSchema, authLoginSchema, verifyOtpSchema, resendOtpSchema } from '../validation/auth.validation.js'
import { validate } from '../middleware/validate.middleware.js'
import { register, login, verifyOtp,resendOtp } from '../controller/auth.controller.js'  

const router = Router()

router
  .post('/register', validate(authRegisterSchema), register)
  .post('/login', validate(authLoginSchema), login)
  .post('/verify-otp',validate(verifyOtpSchema),verifyOtp)
  .post('/resed-otp',validate(resendOtpSchema),resendOtp)

export { router }