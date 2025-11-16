import express from 'express';
import cors from 'cors';

const app=express();
const PORT=3000;
app.use(cors({origin:'*'}));
app.use(express.json());
app.get("/",()=>{
    console.log(req.body.username)
    console.log(req.body.password)
    console.log("inside /")

})
app.post("/",(req,res)=>{
    console.log(req.body)
    res.send("post request recieved")
})
app.listen(PORT,()=>{
    console.log("server is running",PORT)
})