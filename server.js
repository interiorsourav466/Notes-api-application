require("dotenv").config()
const app = require("./app")
const connectDB = require("./config/connection")
const PORT=process.env.PORT || 8001

const servserStart=async()=>{
    try{
        
        await connectDB()
        app.listen(PORT,()=>{
            console.log(`Server started at port ${PORT}`);
        })
    }catch(error){
        console.log("Server started failed");  
    }
}
servserStart()