
import { pool } from '../config/db.js'

class EmployerController{
	async searchEmployer  (req, res) {
	try {
		const employer = await pool.query('SELECT * FROM employer')

		res.status(200).json({
			success: true,
			count: employer.rows.length,
			data: employer.rows,
		})
	} catch (err) {
		res.status(500).json({
			success: false,
			error: err.message,
		})
	}
}

async addEmployer  (req, res) {
	try {
		const { name, degree, salary, job_id } = req.body

		if (!name || !degree || !salary || !job_id) {
			return res.status(400).json({
				success: false,
				message: "Barcha ma'lumotlarni to'liq kiriting",
			})
		}

		const newUser = await pool.query(
			'INSERT INTO employer(name,degree,salary,job_id)VALUES($1, $2,$3,$4) RETURNING * ',
			[name, degree, salary, job_id],
		)

		res.status(201).json({
			success: true,
			message: "Emloyer qo'shildi",
			data: newUser.rows[0],
		})
	} catch (err) {
		res.status(500).json({
			message: err.message,
		})
	}
}
async updateEmployer  (req, res)  {
	try {
		const { id } = req.params
		const { name, degree, salary, job_id } = req.body

		if (!name || !degree || !salary || !job_id) {
			return res.status(400).json({
				success: false,
				message: "Barcha ma'lumotlarni to'liq kiriting",
			}) 
		}
		const data = await pool.query('SELECT * FROM employer WHERE id = $1', [id])
		if (data.rows.length === 0) {
			return res.status(404).json({
				success: false,
				message: 'Employer topilmadi',
			})
		}

		const updated = await pool.query(
			`UPDATE employer SET name = $1, degree = $2, salary= $3, job_id = $4 WHERE id = $5 RETURNING *`,
			[name, degree, salary, job_id, id],
		)
		res.status(200).json({
			success: true,
			message: 'Employer yangilandi',
			data: updated.rows[0],
		})
	} catch (err) {
		res.status(500).json({
			success: false,
			error: err.message,
		})
	}
}
 async deleteEmployer  (req, res){
	try {
		const { id } = req.params
		const result = await pool.query('SELECT * FROM employer WHERE id =$1', [id])
		if (result.rows.length === 0) {
			return res.status(404).json({
				success: false,
				message: 'Employer topilmadi',
			})
		}
		await pool.query('DELETE FROM employer WHERE id = $1', [id])
		res.status(200).json({
			success: true,
			message: `shu ${id} idli employer o'chirildi`,
		})
	} catch (err) {
		res.status(500).json({
			success: false,
			error: err.message,
		})
	}
}
}
export default new EmployerController()