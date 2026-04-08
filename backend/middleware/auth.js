const jwt = require('jsonwebtoken')
const User = require('../models/User')
const userSchema = require('../models/User.js')

const protect = async(req, res, next)=>{
  let token = req.headers.authorization;
   if (token && token.startsWith('Bearer')){
      try{
         token = token.split(' ')[1];
           const decoded = jwt.verify(token, process.env.JWT_SECRET)
           req.user = await User.findById(decoded.id).select('-password');
           if(!req.user){
            return res.status(400).json({message:"Not authorized"})
           }
           next();
      }  catch(error){
        return res.status(400).json({message: "Not authorized, token failed"})
      }
   }  else{
    return res.status(401).json({message: "not authorrrized, No token"})
   }
}

const admin = (req, res, next)=>{
    if(req.user &&  req.user.role==='admin'){
        next();
    }
    else{
        return res.status(403).json({message: "admin access required"})
    }
}

module.exports = {protect, admin};