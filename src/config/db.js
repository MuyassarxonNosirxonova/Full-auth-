import {Pool} from 'pg'
import {config} from 'dotenv'
config()

const pool = new Pool({
	user:process.env.DB_USER || 'postgress',
	password:String(process.env.DB_PASSWORD),
	host:process.env.DB_HOST || 'localhost',
	port:parseInt(process.env.DB_PORT) || 5432,
	database:process.env.DB_NAME
})

pool.on('error',(err)=>{
 console.log('Database error',err.message)
})

export {pool}