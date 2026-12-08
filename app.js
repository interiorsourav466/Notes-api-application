
const express=require("express")
const app=express()
const cors=require("cors")
const autRouter = require("./routes/authRoutes")
const noteRouter = require("./routes/noteRoutes")



app.use(express.json())
app.use(cors())

app.use("/api/auth",autRouter)
app.use("/api/note",noteRouter)


app.get("/",(req,res)=>{
    return res.status(200).json({
        success:true,
        msg:"APi is running"
    })
})

module.exports=app

