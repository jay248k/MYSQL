import pkg from 'pg';
const { Pool } = pkg;
import dotenv from 'dotenv';
dotenv.config();
const pool=new Pool({
    connectionString:process.env.URL,
    ssl:{
        rejectUnauthorized:false,
    }
})

if(!pool){
    console.log("Database connection failed");
}else{
    console.log("Database connected successfully");
}

export default pool;