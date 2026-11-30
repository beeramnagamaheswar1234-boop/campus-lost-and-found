<<<<<<< HEAD
const mongoose=require("mongoose");
const userSchema=new mongoose.Schema({name:{type:String,required:true,trim:true,maxlength:80},email:{type:String,required:true,unique:true,lowercase:true,trim:true},password:{type:String,required:true},role:{type:String,enum:["student","admin"],default:"student"}}, {timestamps:true});
module.exports=mongoose.model("User",userSchema);
=======
const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["student", "admin"], default: "student" }
}, { timestamps: true });
module.exports = mongoose.model("User", userSchema);
>>>>>>> 81a83692f4469424ce8110b703d23c7e24ddba87
