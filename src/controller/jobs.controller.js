import { pool } from '../config/db.js'

class JobsController {
	async search(req, res) {
		try {
			const result = await pool.query('SELECT * FROM job')

			res.status(200).json({
				success: true,
				count: result.rows.length,
				data: result.rows,
			})
		} catch (err) {
			res.status(500).json({
				success: false,
				error: err.message,
			})
		}
	}

	async add(req, res) {
		try {
			const newUser = await pool.query(
				'INSERT INTO job(title) VALUES($1) RETURNING *',
				[req.body.title],
			)

			res.status(201).json(newUser.rows)
		} catch (err) {
			res.status(500).json({
				message: err.message,
			})
		}
	}

	async update(req, res) {
		try {
			const { id } = req.params
			const { title } = req.body
			const data = await pool.query(
				`UPDATE job SET title = $1 WHERE id = $2 RETURNING *`,
				[title, id],
			)

			res.status(200).json({
				success: true,
				data: data.rows[0],
			})
		} catch (err) {
			res.status(500).json({
				success: false,
				error: err.message,
			})
		}
	}
	async remove(req, res) {
		try {
			const { id } = req.params

			const data = await pool.query(`SELECT * FROM job WHERE id= $1`, [id])

			if (data.rows.length === 0) {
				return res.status(404).json({
					success: false,
					error: 'Bunday idli job topilmadi',
				})
			} 

			await pool.query('DELETE FROM job WHERE id = $1', [id])

			res.status(200).json({
				success: true,
				message: `${id} li job o'chirildi`,
			})
		} catch (err) {
			res.status(500).json({
				success: false,
				error: err.message,
			})
		}
	}
}
export default new JobsController()

