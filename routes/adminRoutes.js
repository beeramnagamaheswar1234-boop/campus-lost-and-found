
const router = require("express").Router();

const User = require("../models/User");
const Item = require("../models/Item");
const Claim = require("../models/Claim");
const { protect, adminOnly } = require("../middleware/auth");

router.use(protect, adminOnly);

// Admin dashboard statistics
router.get("/stats", async (req, res, next) => {
  try {
    const [
      users,
      items,
      lost,
      found,
      pendingClaims,
      approvedClaims
    ] = await Promise.all([
      User.countDocuments(),
      Item.countDocuments(),
      Item.countDocuments({ type: "lost" }),
      Item.countDocuments({ type: "found" }),
      Claim.countDocuments({ status: "pending" }),
      Claim.countDocuments({ status: "approved" })
    ]);

    res.json({
      success: true,
      stats: {
        users,
        items,
        lost,
        found,
        pendingClaims,
        approvedClaims
      }
    });
  } catch (error) {
    next(error);
  }
});

// View all reported items
router.get("/items", async (req, res, next) => {
  try {
    const items = await Item.find()
      .populate("createdBy", "name email")
      .populate("reportedBy", "name email")
      .sort({ createdAt: -1 });

    res.json({ success: true, items });
  } catch (error) {
    next(error);
  }
});

// View all claims
router.get("/claims", async (req, res, next) => {
  try {
    const claims = await Claim.find()
      .populate("item")
      .populate("claimant", "name email")
      .sort({ createdAt: -1 });

    res.json({ success: true, claims });
  } catch (error) {
    next(error);
  }
});

// Update item status
router.patch("/items/:id/status", async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!["active", "open", "claimed", "returned", "closed"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid item status"
      });
    }

    const item = await Item.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    res.json({ success: true, item });
  } catch (error) {
    next(error);
  }
});

// Delete item and its associated claims
router.delete("/items/:id", async (req, res, next) => {
  try {
    const item = await Item.findByIdAndDelete(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        message: "Item not found"
      });
    }

    await Claim.deleteMany({ item: item._id });

    res.json({
      success: true,
      message: "Item and associated claims deleted"
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
