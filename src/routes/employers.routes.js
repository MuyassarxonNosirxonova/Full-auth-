import {Router} from 'express'
import  employerController  from '../controller/employers.controller.js'
import {validate} from '../middleware/validate.middleware.js'
import { authMiddleware } from '../middleware/auth.middleware.js'
import {addEmployerSchema,updateEmployerSchema} from '../validation/employer.validation.js'
const router = new Router()

router
   .get('/',employerController.searchEmployer)
   .post('/add',authMiddleware,validate(addEmployerSchema),employerController.addEmployer)
   .put('/:id',authMiddleware,validate(updateEmployerSchema),employerController.updateEmployer)
   .delete('/:id',employerController.deleteEmployer)
 
export {router}