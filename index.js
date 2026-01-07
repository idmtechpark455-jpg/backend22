let express = require("express")
let mongoose = require("mongoose")
let bcrypt = require("bcrypt")
let cors = require("cors")
let body = require("body-parser")
let app = express();
app.use(cors())
app.use(body.json())
let port = 2002;

mongoose.connect("mongodb+srv://idm:root@cluster0.lj3ph6g.mongodb.net/?appName=Cluster0").then(()=>{
    console.log("DB Connected")
})

let sign22 = mongoose.model("sign22",{
    Name:String,
    Email:String,
    Password:String,
    Age:Number
})

app.post("/po",async(req,res)=>{
    let {Name,Email,Password,Age}=req.body
    let data = new sign22({Name,Email,Password,Age})
    await data.save()
    res.json({msg:"data saved",data})
})

app.get("/geted",async(req,res)=>{
    let data = await sign22.find()
    res.json({msg:"data get success",data})
})

app.put("/puf/:id",async(req,res)=>{
    let {id} = req.params
    let data = await sign22.findByIdAndUpdate(id)
    data.Name= req.body.Name
    data.Age=req.body.Age
    await data.save()
    res.json({msg:"data updated success",data})
})

app.delete("/del/:id",async(req,res)=>{
    let {id}=req.params
    let data = await sign22.findByIdAndDelete(id)
    res.json({msg:"data deleted",data})
})

app.listen(port,()=>{
    console.log("SERVER RUNNING",port)
})

