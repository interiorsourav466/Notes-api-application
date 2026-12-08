const jwt=require("jsonwebtoken")

const authMiddleware=async(req,res,next)=>{
    try{
        const authHeader=req.headers.authorization;
        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                success:false,
                msg:"Authentication token required"
            })
        }
        const token=authHeader.split(" ")[1]
        const decoded=jwt.verify(
            token,
            process.env.JWT_SECRET
        )
        req.user=decoded
        next()
    }catch(error){
        return res.status(error.message)
    }
}
module.exports=authMiddleware