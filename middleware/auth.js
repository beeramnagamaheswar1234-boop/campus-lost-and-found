const jwt = require("jsonwebtoken");
const User = require("../models/User");
<<<<<<< HEAD
async function protect(req,res,next){
  try {
    const header=req.headers.authorization;
    if(!header || !header.startsWith("Bearer ")) return res.status(401).json({success:false,message:"Authentication required"});
    const token=header.split(" ")[1];
    const decoded=jwt.verify(token,process.env.JWT_SECRET);
    const user=await User.findById(decoded.id).select("-password");
    if(!user) return res.status(401).json({success:false,message:"User no longer exists"});
    req.user=user; next();
  } catch(e){ return res.status(401).json({success:false,message:"Invalid or expired token"}); }
}
function adminOnly(req,res,next){ if(req.user?.role!=="admin") return res.status(403).json({success:false,message:"Admin access required"}); next(); }
module.exports={protect,adminOnly};
=======

async function protect(req, res, next) {
  try {
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : null;
    if (!token) return res.status(401).json({ success: false, message: "Authentication required" });
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "development_secret_change_me");
    const user = await User.findById(decoded.id);
    if (!user) return res.status(401).json({ success: false, message: "User no longer exists" });
    req.user = user;
    next();
  } catch {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
}
function adminOnly(req, res, next) {
  if (req.user?.role !== "admin") return res.status(403).json({ success: false, message: "Admin access only" });
  next();
}
module.exports = { protect, adminOnly };
>>>>>>> 81a83692f4469424ce8110b703d23c7e24ddba87
