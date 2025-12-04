const pkg= require('pg');
const { Pool } = pkg;

const pool=new Pool({
    connectionString:"postgresql://neondb_owner:npg_Psi6RyhIgo9S@ep-damp-salad-a44eyv3f-pooler.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
    ssl:{
        rejectUnauthorized:false,
    }
})

if(!pool){
    console.log("Database connection failed");
}else{
    console.log("Database connected successfully");
}

module.exports=pool;