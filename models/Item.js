<<<<<<< HEAD
const mongoose=require("mongoose");
const itemSchema=new mongoose.Schema({name:{type:String,required:true,trim:true,maxlength:100},category:{type:String,required:true,enum:["Electronics","ID Cards","Books & Notes","Bags","Clothing","Accessories","Keys","Other"]},description:{type:String,required:true,maxlength:1000},location:{type:String,required:true,trim:true},date:{type:Date,required:true},type:{type:String,enum:["lost","found"],required:true},imageUrl:{type:String,default:""},status:{type:String,enum:["active","claimed","closed"],default:"active"},reportedBy:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true}}, {timestamps:true});
itemSchema.index({name:"text",description:"text",location:"text"});
module.exports=mongoose.model("Item",itemSchema);
=======
const mongoose = require("mongoose");
const itemSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  category: { type: String, required: true, enum: ["Electronics", "Accessories", "Books", "ID Cards", "Clothing", "Keys", "Other"] },
  description: { type: String, required: true, maxlength: 1000 },
  location: { type: String, required: true, trim: true, maxlength: 120 },
  date: { type: Date, required: true },
  type: { type: String, enum: ["lost", "found"], required: true },
  image: { type: String, default: "" },
  status: { type: String, enum: ["open", "claimed", "returned", "closed"], default: "open" },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });
itemSchema.index({ name: "text", description: "text", location: "text" });
module.exports = mongoose.model("Item", itemSchema);
>>>>>>> 81a83692f4469424ce8110b703d23c7e24ddba87
