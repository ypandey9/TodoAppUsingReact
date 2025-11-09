const express=require("express");
const fs=require("fs");
const cors=require("cors");
const { error } = require("console");
const app=express();
const PORT=5000;
const FILE="tasks.json";

app.use(cors());
app.use(express.json());

//Load task

app.get("/tasks",(req,res)=>{
    fs.readFile(FILE,"utf-8",(err,data)=>{
        if(err) return res.json([]);
        res.json(JSON.parse(data || "[]"));
    });
});

//save task

app.post("/tasks",(req,res)=>{
fs.writeFile(FILE,JSON.stringify(req.body),(err)=>{
    if(err) return res.status(500).json({error:"Failed to save"});
    res.json({success:true});
});
});

app.listen(PORT,()=>console.log(`✅ Backed running on http://localhost:${PORT}`));