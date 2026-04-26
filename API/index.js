const express = require('express');
const cors = require('cors');
const { Pool } = require('pg')
require('dotenv').config()

const app = express();
const PORT = process.env.PORT || 5000;

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl:{
        rejectUnauthorized:false  
    }
});

app.get('/',async(req,res)=>{
  
    try{
        res.json({message:"AOA,MUBARAK HO.......!"});

   }catch(err)
   {
       console.log(err);
       res.status(500).json({error:err.message});
   } 
});

app.get('/batches',async(req,res)=>{
  
    try{
        const result = await pool.query('select * from batches');
        res.json(result.rows);

   }catch(err)
   {
       console.log(err);
       res.status(500).json({error:err.message});
   } 
});

app.listen(PORT,()=>{
    console.log(`Server is running on PORT : ${PORT}`);
});