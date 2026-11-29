require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Item = require("../models/Item");

const samples = [
  ["Black Wallet", "Accessories", "Black leather wallet with a student bus pass inside.", "Library", "2026-11-20", "found"],
  ["iPhone 13", "Electronics", "Blue iPhone with a clear protective case.", "Cafeteria", "2026-11-21", "lost"],
  ["Calculus Textbook", "Books", "Engineering mathematics textbook, third edition.", "Block A - Room 204", "2026-11-22", "found"],
  ["University ID Card", "ID Cards", "Student ID card with a blue lanyard.", "Main Auditorium", "2026-11-22", "found"],
  ["Silver Water Bottle", "Other", "Steel bottle with a small campus sticker.", "Sports Ground", "2026-11-23", "lost"],
  ["Wireless Earbuds", "Electronics", "White earbuds in a charging case.", "Computer Lab", "2026-11-23", "found"],
  ["House Keys", "Keys", "Three keys attached to a red keychain.", "Parking Area", "2026-11-24", "lost"],
  ["Black Hoodie", "Clothing", "Medium-sized black hoodie with a logo.", "Hostel Block B", "2026-11-24", "found"],
  ["Wrist Watch", "Accessories", "Round dial watch with a brown strap.", "Seminar Hall", "2026-11-25", "lost"],
  ["USB Drive", "Electronics", "32GB silver USB flash drive.", "Library", "2026-11-25", "found"]
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/campus_lost_found");
    const email = (process.env.ADMIN_EMAIL || "admin@campus.edu").toLowerCase();
    let admin = await User.findOne({ email });
    if (!admin) admin = await User.create({
      name: process.env.ADMIN_NAME || "Campus Admin", email,
      password: await bcrypt.hash(process.env.ADMIN_PASSWORD || "Admin@12345", 12), role: "admin"
    });
    let demo = await User.findOne({ email: "student@campus.edu" });
    if (!demo) demo = await User.create({ name: "Demo Student", email: "student@campus.edu", password: await bcrypt.hash("Student@123", 12) });
    if (await Item.countDocuments() === 0) {
      await Item.insertMany(samples.map(([name, category, description, location, date, type]) => ({
        name, category, description, location, date, type, createdBy: demo._id
      })));
    }
    console.log("Seed complete. Admin:", email, "| password:", process.env.ADMIN_PASSWORD || "Admin@12345");
    console.log("Demo student: student@campus.edu | password: Student@123");
  } catch (e) { console.error(e); process.exitCode = 1; }
  finally { await mongoose.disconnect(); }
})();
