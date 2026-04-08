
const User = require('../models/User.js')
const userSchema = require('../models/User.js')
const OTP = require('../models/OTP.js')
const otpSchema = require('../models/OTP.js')
const mongoose = require('mongoose')
const bcrypt = require('bcrypt')
const {sendOTPEmail} = require('../utlis/email.js')
const jwt = require('jsonwebtoken');


const generateToken = (id, role) =>{
  return jwt.sign({id, role}, process.env.JWT_SECRET, {expiresIn: '7d'});
}

const registerUser = async(req, res)=>{

    const{name,email,password} = req.body;
    
         const isuserExists = await userSchema.findOne({email})
         if(isuserExists){
           return  res.status(400).json({message:"user already regsitered"})
         }

         const hashedPassword = await bcrypt.hash(password, 10);
         try{

         const user = await User.create({
            name, email, password: hashedPassword, roler:'user', isVerified:false
         })
         const otp = Math.floor(100000+Math.random()*900000).toString();
         console.log(`OTP for ${email}: ${otp}`);
         await OTP.create({email, otp, action:"account_verification"});
         await sendOTPEmail(email, otp, 'account_verification');
           res.status(200).json({
            message: "user registered successfully. please check your email for otp verification",
            user,
            email:user.email
         })

    }  catch(err){
        console.log(err);
        return res.status(500).json({message:"error in register"})
    }
}

const loginUser = async(req, res)=>{
  const{email, password}= req.body;
  
   const user = await User.findOne({email});
   if(!user){
     return res.status(400).json({error:"Invalud credentials"});
   }
   const isMatch = await bcrypt.compare(password, user.password)
   if(!isMatch){
    return res.status(400).json({error: "Invalud credentials"});
   }
       
   if(!user.isVerified && user.role === 'user'){
    const otp = Math.floor(100000+Math.random()*900000).toString();
         await OTP.deleteMany({email, action:"account_verification"});
         await OTP.create({email, otp, action:"account_verification"});
         await sendOTPEmail(email, otp, 'account_verification');
         return res.status(400).json({
          error: 'Account not verified. A new OTP has been sent on your email'
         })
    
   }
        res.json({
          message:"user login successfully",
          _id: user._id,
          name: user.name,
          email:user.email,
          role:user.role,
          token: generateToken(user._id, user.role)
        })
}

   const verifyOtp = async(req, res)=>{
    const{email, otp} = req.body
    const otpRecord = await OTP.findOne({email, otp, action:'account_verification'})
    if(!otpRecord){
      return res.status(400).json({error: "Invalid or Expired otp"});
    }

    const user = await User.findOneAndUpdate({email}, {isVerified:true});
    await OTP.deleteMany({email, action:"account_verification"})

    res.json({
          _id: user._id,
          name: user.name,
          email:user.email,
          role:user.role,
          token: generateToken(user._id, user.role)

    })
   }
 module.exports =  {registerUser, loginUser, verifyOtp}