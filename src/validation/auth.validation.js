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
const  verifyOtpSchema=Joi.object({
	email:Joi.string().email().required().messages({
		'string.email': 'Email formatda bolishi shart',
		'any.required': 'Email kiritilishi shart'
	}),
	otp:Joi.string().length(6).pattern(/^\d+$/).required().messages({
		'string.length': 'OTP 6ta raqamdan tashkil topgan bolishi kerak',
		'string.pattern.base': 'OTP faqat raqamlardan tashkil topgan bolishi shart',
		'any.required':'OTP kiritilishi shart'
	})
})

const resendOtpSchema=Joi.object({
	email:Joi.string().email().required().messages({
		'string.email':'Email formati notogri',
		'any.required': 'Email kiritilishi shart'
	})
})


export { authRegisterSchema, authLoginSchema,verifyOtpSchema,resendOtpSchema }
