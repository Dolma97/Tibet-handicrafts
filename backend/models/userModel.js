const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type: String,
    required: true,
    enum: ["admin", "guest", "user"],
    default: "user",
  },
  isActive: {
    type: Boolean,
    default: "user",
  },
  telephone: {
    type: Number,
    required: true,

  },
  fax: {
    type: String,


  },
  country: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    required: true,
  }, 

  companyName: {
    type: String,
    required: true,
  },
  companyCountry: {
    type: String,

  },
  city: {
    type: String,
  },
  state: {
    type: String,


  },
  Address: {
    type: String,
    required: true,

  }




});
userSchema.pre('save', async function(next){

if (!this.isModified('password')){
    next();
}
const saltRounds = 12;
this.password = await bcrypt.hash(this.password, saltRounds);
next();
});


const User = mongoose.model('User', userSchema)
module.exports = User;