const express = require("express")
const app=express();
app.get("/oauth",(req,res)=>{
    console.log(JSON.stringify(req));
    
})
app.get("/oauth",(req,res)=>{
    res.json("wlring")
})
app.get("/",(req,res)=>{
    console.log("working")
    res.send("WORKING")
})
app.listen(3000,()=>{console.log("server is up and running")})