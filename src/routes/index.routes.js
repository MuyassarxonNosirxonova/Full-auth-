import { Router } from 'express'
import { router as employerRouter } from './employers.routes.js'
import { router as jobsRouter } from './jobs.routes.js'
import { router as authRouter } from './auth.routes.js';

const router = new Router()

router.use('/jobs', jobsRouter)
router.use('/employer', employerRouter)
router.use('/auth', authRouter);

export { router }
