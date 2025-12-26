const mongoose = require("mongoose");
const User = require("../models/userModel")
const { validationResult } = require("express-validator");
const bcrypt = require('bcrypt');
var jwt = require("jsonwebtoken");


const getAllUsers = async (req, res) => {

  //validate data from validators
  const errors = validationResult(req);
  if (!errors.isEmpty()){
    return res.status(400).json({ errors: errors.array()});
  }

  const filters = { };
  const params = req.query;

  if (params.active){
    filters.isActive = params.active;
  }

  if (params.role){
    filters.role = params.role;
  }

  if (params.search){
    filters.name={$regex:params.search, $options:'i'}
  }

  //const users = await User.find(filters).select("name email role isActive age"); // 
  const users = await User.find(filters).select("-password -_v"); //to not include password
  res.send(users);
};

const getSingleUser = async (req, res) => {
  const id = req.params.id;

  if (mongoose.Types.ObjectId.isValid(id) === false) {
    return res.status(400).send({ message: "Invalid user ID" });
  }   

  const user = await User.find({ _id: id }).select("-password -_v"); // db query
  console.log(user);
  
  if (!user){
    return res.status(404).send({ message: "User not found" });
  }
  return res.json(user);
   
};


const generateToken = (userId) =>{
    const token = jwt.sign(
        {_id: userId}, //payload
        process.env.SECRET_KEY,
        {expireIn: "3d"}

    );
    return token;
}


//user login
const loginUser = async (req, res) => {
  const {email, password} = req.body;

  const user = await User.findOne({email:email});
  if (!user){
    return res.status(404).send({message:"Invalid crediantials"});
  }
  //password compare
  const isMatch = await bcrypt.compare(password, user.password);

  if(!isMatch){
    return res.status(401).send({message:"Invalid credentials"});
  }

  const jwtAccessToken = generateToken(user._id, "1d");
  const jwtRefreshToken = generateToken(user._id, "7d");

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token: jwtAccessToken,
    refreshToken: jwtRefreshToken,
  });


  //res.send(User)
}

const createUser = async (req, res) => {
  const { name, email, age, role, isActive, password } = req.body; 


    //validate data for validators
const errors = validationResult(req);
if (!errors.isEmpty()){
  return res.status(400).json({ errors: errors.array() });
}

  // check if email exists
   const existingUser = await User.findOne({email:email});
   if (existingUser){
    return res.status(400).send({message:'Email already exists'});
   }

   //Hash the password
  //  const saltRounds = 12;
  //  const hashedPassword = await bcrypt.hash(password, saltRounds);

   console.log("password = ", password)
   console.log("Hahsed password ", hashedPassword)
  
   //create new user
   const user = new User({
    name: name,
    email: email,
    
    age: age,
    password: password,
    role: role,
    isActive: isActive,
   });


  console.log(req.body)
  console.log("is active = ", isActive)

  console.log("role = ", role)

  //const user = new User({ name : name, email : email, age : age, role : role, isActive : isActive });
  await user.save(); // db query

  res.send(user)

};

module.exports =  {
  getAllUsers,
  getSingleUser,
  createUser,
  loginUser,
  
};



