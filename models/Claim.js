<<<<<<< HEAD
const mongoose=require("mongoose");
const claimSchema=new mongoose.Schema({item:{type:mongoose.Schema.Types.ObjectId,ref:"Item",required:true},claimant:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true},message:{type:String,required:true,trim:true,maxlength:1000},status:{type:String,enum:["pending","approved","rejected"],default:"pending"},reviewedBy:{type:mongoose.Schema.Types.ObjectId,ref:"User",default:null}}, {timestamps:true});
claimSchema.index({item:1,claimant:1},{unique:true});
module.exports=mongoose.model("Claim",claimSchema);
=======
const mongoose = require("mongoose");
const claimSchema = new mongoose.Schema({
  item: { type: mongoose.Schema.Types.ObjectId, ref: "Item", required: true },
  claimant: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  message: { type: String, required: true, maxlength: 1000 },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  reviewedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  reviewedAt: { type: Date, default: null }
}, { timestamps: true });
claimSchema.index({ item: 1, claimant: 1 }, { unique: true });
module.exports = mongoose.model("Claim", claimSchema);


>>>>>>> 81a83692f4469424ce8110b703d23c7e24ddba87
