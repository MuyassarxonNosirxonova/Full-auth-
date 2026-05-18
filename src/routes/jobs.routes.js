import { Router } from 'express'
import jobsController  from '../controller/jobs.controller.js'
import {validate} from '../middleware/validate.middleware.js' 
import { addJobsSchema,updateJobsSchema } from '../validation/job.validation.js'

const router = new Router()

router
	.get('/', jobsController.search)
	.post('/add',validate(addJobsSchema),jobsController.add)
	.put('/:id',validate(updateJobsSchema), jobsController.update)
	.delete('/:id', jobsController.remove)

export { router }
