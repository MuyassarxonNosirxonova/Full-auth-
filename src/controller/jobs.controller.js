import {pool} from '../config/db.js'

class JobsController{
	async search(req,res){
		try{
const result = await pool.query('SELECT * FROM job')
res.status(200).json({
	success:true,
	count:result.rows.length,
	data:result.rows
})
		}catch(err){
			res.status(500).json({
			success:false,
			error:err.message
			})
		}
	}
	async add(req,res){
		try{
    const newUser= await pool.query('INSERT INTO job(title) VALUES($1) RETURNING *',[req.body.title])

		res.status(201).json(newUser.rows)
			
		}catch(err){
			res.status(500).json({
				success:false,
				error:err.message
			})
		}
	}

	async update(req,res){
		try{
   const {id} = req.params
	 const {title} = req.body
	 const data = await pool.query(`UPDATE job SET`)
		}catch(err){
			res.status(500).json({
				success:false,
				error:err.message
			})
		}
	}
}