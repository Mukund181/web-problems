const express = require("express");
const mongoose = require("mongoose");

const app= express();

app.use(express.json());
app.use(express.static('../client'));
mongoose.connect('mongodb://127.0.0.1:27017/firstDB');

const schema = new mongoose.Schema({
    id : String,
    name : String,
    cgpa : Number
})
const User = mongoose.model("User",schema);
app.post("/api/upload",async (req,res)=>{
    try {
        const data = req.body;
        const user=new User(data);
        await user.save();
        console.log("Saved:", req.body);
        res.json({ message: "success!" });
    }catch(e){
        console.log("Error saving:", e);
        res.status(500).json({message : "Error!"});
    }
    })

app.listen(3000,()=>{
    console.log("Server started at port 3000");
})