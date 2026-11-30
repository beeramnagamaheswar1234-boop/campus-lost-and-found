
const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  category: {
    type: String,
    required: true,
    enum: [
      "Electronics",
      "ID Cards",
      "Books & Notes",
      "Books",
      "Bags",
      "Clothing",
      "Accessories",
      "Keys",
      "Other"
    ]
  },
  description: {
    type: String,
    required: true,
    maxlength: 1000
  },
  location: {
    type: String,
    required: true,
    trim: true,
    maxlength: 120
  },
  date: {
    type: Date,
    required: true
  },
  type: {
    type: String,
    enum: ["lost", "found"],
    required: true
  },
  image: {
    type: String,
    default: ""
  },
  imageUrl: {
    type: String,
    default: ""
  },
  status: {
    type: String,
    enum: ["active", "open", "claimed", "returned", "closed"],
    default: "active"
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },
  reportedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }
}, { timestamps: true });

itemSchema.index({
  name: "text",
  description: "text",
  location: "text"
});

module.exports = mongoose.model("Item", itemSchema);
