// const express = require("express");
// const router = express.Router();
// const { Cart } = require("../models/model");

// router.post("/add", async (req, res) => {
//   res.json({ message: "Add route working" });
// });

// router.get("/:userId", async (req, res) => {
//   res.json({ message: "Get route working", userId: req.params.userId });
// });

// module.exports = router;

const express = require("express");
const router = express.Router();

const {Cart} = require("../models/model");



// Add item to cart
router.post("/add", async (req, res) => {

  try {

    const { userId, productId, quantity } = req.body;

    let cart = await Cart.findOne({ userId });

    if (!cart) {

      cart = new Cart({
        userId,
        items: [{ productId, quantity }]
      });

    } else {

      const itemIndex = cart.items.findIndex(
        item => item.productId.toString() === productId
      );

      if (itemIndex > -1) {

        cart.items[itemIndex].quantity += quantity;

      } else {

        cart.items.push({ productId, quantity });

      }

    }

    await cart.save();

    res.json({
      message: "Product added to cart",
      cart
    });

  } catch (error) {

    res.status(500).json({ message: "Server error" });

  }

});



// Get user cart
router.get("/:userId", async (req, res) => {

  try {

    const cart = await Cart.findOne({
      userId: req.params.userId
    }).populate("items.productId");

    res.json(cart);

  } catch {

    res.status(500).json({ message: "Server error" });

  }

});



module.exports = router;