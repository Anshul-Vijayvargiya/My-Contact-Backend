
 const asyncHandler=require("express-async-handler");
 const bcrypt=require("bcrypt");
 const jwt=require("jsonwebtoken");
const userModel=require("../models/userModel");
//@desc register a user
//@route Post /api/users/register
//@access public

const registerUser=asyncHandler(async(req,res)=>{
    const{name,email,password}=req.body;
    if(!name || !email || !password){
        res.status(400);
        throw new Error("All fields are mandatory!");
    }
    const useravailable=await userModel.findOne({email});
    if(useravailable){
         res.status(400);
        throw new Error("User already registered!");
    }

    //hash password

    const hashedPassword=await bcrypt.hash(password,10);
    console.log("hashed password:",hashedPassword);
    const user=await userModel.create({
        name,
        email,
        password:hashedPassword
    });
    console.log(`User created ${user}`);
    if(user){
        res.status(201).json({_id:user.id,email:user.email});
    }else{
        res.status(400);
        throw new Error("User data is not valid");
    }
    res.json({message :"user registerd"});
});

//@desc login a user
//@route Post /api/users/login
//@access public

const loginUser=asyncHandler(async(req,res)=>{
    const{email,password}=req.body;
    if(!email||!password){
        res.status(400);
        throw new Error("All fields are mandatory!");
    }
    const user=await userModel.findOne({email});

    //compare password with hashed password

    if(user && (await bcrypt.compare(password,user.password))){
        const accessToken=jwt.sign({
            user:{
                id: user._id,
                email: user.email,
              username:user.name,
            },
        },
            process.env.ACCESS_TOKEN_SECRET,
            {expiresIn:"15m"}
    );
    res.status(200).json({accessToken});
}else{
    res.status(401)
    throw new Error ("email or password is not valid");
}
});

//@desc current a user
//@route Post /api/users/register
//@access public

const currentUser=asyncHandler(async(req,res)=>{
    res.json(req.user);
});





module.exports={registerUser,loginUser, currentUser};