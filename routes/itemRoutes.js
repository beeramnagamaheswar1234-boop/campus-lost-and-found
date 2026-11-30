
const router = require("express").Router();
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const Item = require("../models/Item");
const Claim = require("../models/Claim");
const { protect } = require("../middleware/auth");

const uploadDir = path.join(__dirname, "..", "uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname).toLowerCase()}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 3 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (/^image\/(jpeg|png|webp|gif)$/.test(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only JPG, PNG, WEBP or GIF images are allowed"));
    }
  }
});

router.get("/", async (req, res, next) => {
  try {
    const { q, search, category, location, type, status, sort, limit } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (type) filter.type = type;
    if (status) filter.status = status;

    if (location) {
      filter.location = {
        $regex: String(location).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
        $options: "i"
      };
    }

    const keyword = q || search;

    if (keyword) {
      const safeKeyword = String(keyword).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      filter.$or = [
        { name: { $regex: safeKeyword, $options: "i" } },
        { description: { $regex: safeKeyword, $options: "i" } },
        { location: { $regex: safeKeyword, $options: "i" } }
      ];
    }

    const items = await Item.find(filter)
      .populate("createdBy", "name")
      .populate("reportedBy", "name")
      .sort(sort === "oldest" ? { createdAt: 1 } : { createdAt: -1 })
      .limit(Math.min(Number(limit) || 50, 100));

    res.json({ success: true, count: items.length, items });
  } catch (error) {
    next(error);
  }
});

router.get("/mine", protect, async (req, res, next) => {
  try {
    const items = await Item.find({
      $or: [
        { createdBy: req.user._id },
        { reportedBy: req.user._id }
      ]
    }).sort({ createdAt: -1 });

    res.json({ success: true, items });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id)
      .populate("createdBy", "name")
      .populate("reportedBy", "name");

    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    res.json({ success: true, item });
  } catch (error) {
    next(error);
  }
});

router.post("/", protect, upload.single("image"), async (req, res, next) => {
  try {
    const { name, category, description, location, date, type } = req.body;

    if (!name || !category || !description || !location || !date || !type) {
      return res.status(400).json({
        success: false,
        message: "All item fields except image are required"
      });
    }

    const itemData = {
      name,
      category,
      description,
      location,
      date,
      type,
      image: req.file ? `/uploads/${req.file.filename}` : "",
      imageUrl: req.file ? `/uploads/${req.file.filename}` : ""
    };

    if (Item.schema.path("createdBy")) {
      itemData.createdBy = req.user._id;
    }

    if (Item.schema.path("reportedBy")) {
      itemData.reportedBy = req.user._id;
    }

    const item = await Item.create(itemData);

    const similar = await Item.find({
      _id: { $ne: item._id },
      type: type === "lost" ? "found" : "lost",
      category,
      status: "open",
      $or: [
        { name: { $regex: name, $options: "i" } },
        { location: { $regex: location, $options: "i" } }
      ]
    }).limit(5).select("name category location type date");

    res.status(201).json({
      success: true,
      message: "Item reported successfully",
      item,
      possibleMatches: similar
    });
  } catch (error) {
    next(error);
  }
});

async function updateItem(req, res, next) {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    const owner = item.createdBy || item.reportedBy;

    if (String(owner) !== String(req.user._id) && req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "You cannot edit this listing"
      });
    }

    const allowed = ["name", "category", "description", "location", "date", "type", "status"];

    allowed.forEach(key => {
      if (req.body[key] !== undefined) item[key] = req.body[key];
    });

    await item.save();

    res.json({ success: true, message: "Item updated", item });
  } catch (error) {
    next(error);
  }
}

router.put("/:id", protect, updateItem);
router.patch("/:id", protect, updateItem);

router.delete("/:id", protect, async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({ success: false, message: "Item not found" });
    }

    const owner = item.createdBy || item.reportedBy;

    if (String(owner) !== String(req.user._id) && req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "You cannot delete this listing"
      });
    }

    await Claim.deleteMany({ item: item._id });
    await item.deleteOne();

    res.json({ success: true, message: "Item deleted" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
