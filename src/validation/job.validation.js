import Joi from 'joi'

const addJobsSchema= Joi.object({
	title:Joi.string().min(3).max(20).required().messages({
		'title.string.min':'Kasb minimum 3ta harf bolishi shart',
		'string.max':'Kasb maxsimum 20ta belgi bolishi shart ',
		'any.required':'Kiritilishi majburiy'
	}),

})

const updateJobsSchema= Joi.object({
	title:Joi.string().min(3).max(20).required().messages({
		'title.string.min':'Kasb minimum 3ta harf bolishi shart',
		'string.max':'Kasb maxsimum 20ta belgi bolishi shart ',
		'any.required':'Kiritilishi majburiy'
	}),
	
})
export{
	addJobsSchema,updateJobsSchema
}