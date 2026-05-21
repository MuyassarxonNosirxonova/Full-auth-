import nodemailer from 'nodemailer'
import { config } from 'dotenv'
config()

const transporter = nodemailer.createTransport({
	service: 'gmail',
	auth: {
		user: process.env.EMAIL_USER,
		pass: process.env.EMAIL_PASS,
	},
})

const sendOtpEmail = async (to, otp) => {
	await transporter.sendMail({
		from: `"Auth Service <${process.env.EMAIL_USER}>`,
		to,
		subject: 'Email tasdiqlash kodi',
		html: `
			<h2>Email tasdiqlash</h2>
			<p>Sizning tasdiqlash kodingiz</p>
			<h1>${otp}</h1>
			<p>Kodingiz 5 daqiqa amal qiladi</p>
		`,
	})
}

export { sendOtpEmail }