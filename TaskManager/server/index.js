const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
app.use(express.static("../client"));

mongoose.connect("mongodb://127.0.0.1:27017/tasks");
const schema = new mongoose.Schema({
    taskName : String,
    deadline : String
});

const task = mongoose.model("Task",schema);

app.get("/api/tasks",async(req,res)=>{
    try {
        const tasks= await task.find();
        res.json(tasks);
    }
    catch(e){
        res.json({msg : "error!"});
    }
})
app.post("/api/upload",async (req,res)=>{
         try{
            const data = req.body;
            const tsk = new task(data);
            await tsk.save();
            console.log(req.body);
            res.json({msg : " done!"});
         }
         catch{
            res.json({msg : "error!"});
         }
})

app.listen(3000,()=>{
    console.log("server running on port 3000");
})