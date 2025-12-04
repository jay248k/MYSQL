const express=require('express');
const pool = require('./utils/db.js');
const cors = require('cors');

const app=express();
const cookieParser=require('cookie-parser');
const PORT=3000;


app.use(cors());
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.post('/register',(req,res)=>{
    if (!req.body || Object.keys(req.body).length === 0) {
        return res.status(400).json({ error: 'Request body is empty' });
    }
    const { first_name, last_name, gender, dob, email, mobile } = req.body;
    const query = "INSERT INTO students (first_name, last_name, gender, dob, email, mobile) VALUES ($1, $2, $3, $4, $5, $6)";
    const values = [first_name, last_name, gender, dob, email, mobile];

    pool.query(query, values, (err, result) => {
        if (err) {
            console.error('Error executing query', err.stack);
            res.status(500).json({ error: 'Database insertion error' });
        } else {
            res.status(200).json({ message: 'Student registered successfully' });
        }});
})
app.get('/api/data',(req,res)=>{
    const query='select * from students;';
    pool.query(query,(err,result)=>{
        if(err){
            console.error('Error executing query',err.stack);
            res.status(500).json({error:'Database query error'});
        }else{
            res.status(200).json(result.rows);
        }});
});
app.get('/',(req,res)=>{
    const query='select s.first_name,s.class_id,f.amount_paid,a.status from students s inner join fee_payments f on s.student_id=f.student_id inner join attendance a on s.student_id=a.student_id;';
    pool.query(query,(err,result)=>{
        if(err){
            console.error('Error executing query',err.stack);
            res.status(500).json({error:'Database query error'});
        }else{
            res.status(200).json(result.rows);
        }});
})
app.get('/set-cookie', (req, res) => {
    res.cookie("sec-mycookie", "sec-HelloWorld", {
        httpOnly: false,
        secure: false,
        maxAge: 1000 * 60 * 60
    });
    res.send("Cookie set!");
});

app.get('/get-cookie', (req, res) => {
    console.log("Received cookies:", req.cookies);
    res.json(req.cookies);
});

app.get('/delete-cookie', (req, res) => {
    res.clearCookie("mycookie");
    res.send("Cookie deleted");
});

app.listen(PORT,()=>{
    console.log("http://localhost:"+PORT);
})