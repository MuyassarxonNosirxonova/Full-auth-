import { Router } from "express"
import { authRegisterSchema, authLoginSchema } from '../validation/auth.validation.js'
import { validate } from '../middleware/validate.middleware.js'
import { register, login } from '../controller/auth.controller.js'  

const router = Router()

router
  .post('/register', validate(authRegisterSchema), register)
  .post('/login', validate(authLoginSchema), login)

export { router }