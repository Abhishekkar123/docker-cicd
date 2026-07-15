const express=require('express')

const app=express();


app.get('/',(req,res)=>{
    console.log("hello World");
    res.send("hello")
})

app.listen(8000,()=>{
    console.log("Started the Server")
})