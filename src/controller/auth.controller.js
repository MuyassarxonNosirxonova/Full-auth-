import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { pool } from '../config/db.js'
import { sendOtpEmail } from '../config/mailler.js'

const register = async (req, res) => {
	try {
		const { username, email, password } = req.body

		const existing = await pool.query('SELECT id FROM users WHERE email = $1', [
			email,
		])

		if (existing.rows.length > 0) {
			return res.status(409).json({
				success: false,
				message: 'Bu email allaqachon royxatdan otgan',
			})
		}

		const salt = await bcrypt.genSalt(10)

		const hashedPassword = await bcrypt.hash(password, salt)

		const otp = Math.floor(100000 + Math.random() * 900000).toString()
		const otp_expires_at = new Date(Date.now() + 5 * 60 * 1000)

		const newUser = await pool.query(
			`INSERT INTO users(username, email, password, otp, otp_expires_at)
      VALUES($1, $2, $3, $4, $5) RETURNING id, username, email, otp, created_at`,
			[username, email, hashedPassword, otp, otp_expires_at],
		)
		return res.status(201).json({
			success: true,
			message: 'Foydalanuvchi muvaffaqiyatli royxatdan otdi',
			data: newUser.rows[0],
		})
	} catch (err) {
		return res.status(500).json({
			success: false,
			message: err.message,
		})
	}
}
const login = async (req, res) => {
	try {
		const { email, password } = req.body
		const result = await pool.query('SELECT * FROM users WHERE email = $1', [
			email,
		])
		if (result.rows.length === 0) {
			return res.status(401).json({
				success: false,
				message: 'Email yoki parol notogri',
			})
		}
		const user = result.rows[0]
		const isMatch = await bcrypt.compare(password, user.password)
		if (!isMatch) {
			return res.status(401).json({
				success: false,
				message: 'Email yoki parol notogri',
			})
		}
		const token = jwt.sign(
			{ id: user.id, email: user.email },
			process.env.JWT_SECRET,
			{ expiresIn: process.env.JWT_EXPIRES_IN || '1d' },
		)
		res.status(200).json({
			success: true,
			message: 'Muvaffaqiyatli kirildi',
			token,
			data: {
				id: user.id,
				username: user.username,
				email: user.email,
			},
		})
	} catch (err) {
		res.status(500).json({ success: false, message: err.message })
	}
}

const verifyOtp = async (req, res) => {
	try {
		const { email, otp } = req.body

		const result = await pool.query('SELECT * FROM users WHERE email = $1', [
			email,
		])

		if (result.rows.length === 0) {
			return res.status(404).json({
				success: false,
				message: 'Foydalanuvchi topilmadi',
			})
		}

		const user = result.rows[0]
		console.log(user)
		if (user.is_verified) {
			return res.status(400).json({
				success: false,
				message: 'Email allaqachon tasdiqlangan',
			})
		}

		if (user.otp !== otp) {
			return res.status(400).json({
				success: false,
				message: 'Tasdiqlash kodi notogri',
			})
		}
		if (new Date() > new Date(user.otp_expires_at)) {
			return res.status(400).json({
				success: false,
				message: 'Tasdiqlash kodining muddati tugadi',
			})
		}
		await pool.query(
			'UPDATE users SET is_verified=TRUE,otp = NULL, otp_expires_at = NULL WHERE id = $1',
			[user.id],
		)

		return res.status(200).json({
			success: true,
			message: 'Email tasdiqlandi',
		})
	} catch (err) {
		return res.status(500).json({
			success: false,
			message: err.message,
		})
	}
}

const resendOtp = async (req, res) => {
	try {
		const { email } = req.body

		const result = await pool.query('SELECT * FROM users WHERE email = $1', [
			email,
		])

		if (result.rows.length === 0) {
			return res.status(404).json({
				success: false,
				message: 'Foydalanuvchi topilmadi',
			})
		}

		const user = result.rows[0]
     
		if (user.is_verified) {
			return res.status(400).json({
				success: false,
				message: 'Bu email allaqachon tasdiqlangan',
			})
		}

		const otp = Math.floor(100000 + Math.random() * 900000).toString()

		const otp_expires_at = new Date(Date.now() + 5 * 60 * 1000)
 await sendOtpEmail(email, otp)
		await pool.query(
			`UPDATE users 
             SET otp = $1, otp_expires_at = $2 
             WHERE id = $3`,
			[otp, otp_expires_at, user.id],
		)

		return res.status(200).json({
			success: true,
			message: 'OTP qayta yuborildi',
			otp
		})
	} catch (err) {
		return res.status(500).json({
			success: false,
			message: err.message,
		})
	}
}

export { register, login, verifyOtp, resendOtp }
