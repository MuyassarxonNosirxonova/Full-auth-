import Joi from 'joi'

const authRegisterSchema = Joi.object({
	username: Joi.string().min(3).max(30).required().messages({
		'string.min': 'Username 3ta belgidan kam bolmasligi kerak',
		'string.max': 'Username maksimum 30ta belgili bolishi shart',
		'any.required': 'Username kiritish shart',
	}),
	email: Joi.string().email().min(5).max(50).required().messages({
		'string.email': 'Email formati notogri',
		'string.min': 'Email 5ta belgidan kam bolmasligi kerak',
		'string.max': 'Email maksimum 50ta belgili bolishi shart',
		'any.required': 'Email kiritish shart',
	}),
	password: Joi.string().min(6).max(100).required().messages({
		'string.min': 'Parol kamida 6ta belgidan iborat bolishi kerak',
		'string.max': 'Parol maksimum 100ta belgili bolishi shart',
		'any.required': 'Parol kiritish shart',
	}),
})

const authLoginSchema = Joi.object({
	username: Joi.string().min(3).max(30).required().messages({
		'string.min': 'Username 3 tadan kop bolsin',
		'string.max': 'Username maksimum 30ta bolsin',
		'any.required': 'Username kiritilishi shart',
	}),
	password: Joi.string().min(6).max(100).required().messages({
		'string.min': 'Parol kamida 6ta belgidan iborat bolishi kerak',
		'any.required': 'Parol kiritilishi shart',
	}),
})

export { authRegisterSchema, authLoginSchema }
