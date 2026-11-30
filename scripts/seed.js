require("dotenv").config();const mongoose=require("mongoose");const bcrypt=require("bcryptjs");const User=require("../models/User");const Item=require("../models/Item");
const samples=[
["Black Samsung phone","Electronics","Black Samsung smartphone with a clear case","Central Library","2026-11-24","lost"],
["Blue water bottle","Other","Blue steel water bottle with stickers","Main Canteen","2026-11-25","found"],
["University ID card","ID Cards","Student ID card found near the entrance","Academic Block A","2026-11-26","found"],
["Calculus textbook","Books & Notes","Thomas Calculus textbook, 14th edition","Engineering Block","2026-11-22","lost"],
["Grey laptop bag","Bags","Grey laptop backpack left under a classroom desk","Seminar Hall","2026-11-27","found"],
["Wireless earbuds","Electronics","White wireless earbuds in a small charging case","Sports Complex","2026-11-23","lost"],
["House keys","Keys","Three keys with a red keychain","Parking Area","2026-11-28","found"],
["Black hoodie","Clothing","Black hoodie, medium size","Student Activity Centre","2026-11-21","lost"],
["Notebook - Data Structures","Books & Notes","Green notebook with handwritten DSA notes","Computer Lab 2","2026-11-28","found"],
["Silver wristwatch","Accessories","Silver analog wristwatch","Auditorium","2026-11-20","lost"]
];
(async()=>{try{await mongoose.connect(process.env.MONGODB_URI);let user=await User.findOne({email:"demo@campusfind.test"});if(!user)user=await User.create({name:"Demo Student",email:"demo@campusfind.test",password:await bcrypt.hash("Demo123!",12)});if(await Item.countDocuments()===0){await Item.insertMany(samples.map(x=>({name:x[0],category:x[1],description:x[2],location:x[3],date:new Date(x[4]),type:x[5],reportedBy:user._id})));console.log("Inserted 10 sample items");}else console.log("Items already exist; skipping sample insertion");console.log("Demo student: demo@campusfind.test / Demo123!");}catch(e){console.error(e);}finally{await mongoose.disconnect();}})();
