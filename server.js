require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
<<<<<<< HEAD
=======
const path = require("path");
>>>>>>> 81a83692f4469424ce8110b703d23c7e24ddba87
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
<<<<<<< HEAD
const path = require("path");
=======

>>>>>>> 81a83692f4469424ce8110b703d23c7e24ddba87
const authRoutes = require("./routes/authRoutes");
const itemRoutes = require("./routes/itemRoutes");
const claimRoutes = require("./routes/claimRoutes");
const adminRoutes = require("./routes/adminRoutes");
<<<<<<< HEAD
const app = express();
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CLIENT_URL || true }));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, max: 300, standardHeaders: true, legacyHeaders: false }));
app.use(express.static(path.join(__dirname, "public")));
app.get("/api/health", (req,res)=>res.json({success:true,message:"CampusFind API is running"}));
=======

const app = express();
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan("dev"));
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, limit: 250, standardHeaders: true, legacyHeaders: false }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => res.json({ success: true, message: "Campus Lost & Found API is running" }));
>>>>>>> 81a83692f4469424ce8110b703d23c7e24ddba87
app.use("/api/auth", authRoutes);
app.use("/api/items", itemRoutes);
app.use("/api/claims", claimRoutes);
app.use("/api/admin", adminRoutes);
<<<<<<< HEAD
app.use((req,res)=>res.status(404).json({success:false,message:"Route not found"}));
app.use((err,req,res,next)=>{ console.error(err); res.status(err.status || 500).json({success:false,message:err.message || "Internal server error"}); });
const PORT = process.env.PORT || 5000;
async function start(){
  if(!process.env.MONGODB_URI) { console.error("Missing MONGODB_URI. Copy .env.example to .env and configure MongoDB."); process.exit(1); }
  if(!process.env.JWT_SECRET) { console.error("Missing JWT_SECRET in .env"); process.exit(1); }
  try { await mongoose.connect(process.env.MONGODB_URI); console.log("MongoDB connected"); app.listen(PORT,()=>console.log(`CampusFind running at http://localhost:${PORT}`)); }
  catch(err){ console.error("MongoDB connection failed:",err.message); process.exit(1); }
}
start();
=======

app.use((req, res) => res.status(404).json({ success: false, message: "Route not found" }));
app.use((err, _req, res, _next) => {
  console.error(err);
  if (err.name === "MulterError") return res.status(400).json({ success: false, message: err.message });
  res.status(err.status || 500).json({ success: false, message: err.message || "Internal server error" });
});

const PORT = process.env.PORT || 3000;
mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/campus_lost_found")
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });
>>>>>>> 81a83692f4469424ce8110b703d23c7e24ddba87
