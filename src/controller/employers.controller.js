import {pool} from '../config/db.js'

class EmployersController{
	async searchEmployer(req,res){
		try{
const employer = await pool.query('SELECT * FROM employer')
res.status(200).json({
	success:true,
	count:employer.rows.length,
	data:employer.rows
})
		}catch(err){
			res.status(500).json({
				success:false,
				error:err.message
			})
			
		}
	}
}