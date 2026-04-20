// const express = require("express");

// const router = express.Router();

// const controller = require("../controllers/controller");

// const {verifyToken,isAdmin} = require("../middleware/authMiddleware");



// // AUTH ROUTES
// router.post("/register",controller.register);

// router.post("/login",controller.login);

// router.get("/admin-dashboard",
// verifyToken,
// isAdmin,
// controller.adminDashboard
// );



// // CART ROUTES
// router.post("/cart/add",controller.addToCart);

// router.get("/cart/:userId",controller.getCart);



// module.exports = router;

const express = require("express");

const router = express.Router();

const controller = require("../controllers/controller");

const { verifyToken, isAdmin } = require("../middleware/authMiddleware");


// AUTH
router.post("/register", controller.register);

router.post("/login", controller.login);


// ADMIN
router.get(
"/admin-dashboard",
verifyToken,
isAdmin,
controller.adminDashboard
);


// CART
router.post("/cart/add", controller.addToCart);

router.get("/cart/:userId", controller.getCart);

// ORDERS
router.post("/orders", verifyToken, controller.placeOrder);

router.get("/orders/:userId", verifyToken, controller.getUserOrders);

router.get("/admin/orders", verifyToken, isAdmin, controller.getAllOrders);

router.put("/orders/:orderId/status", verifyToken, isAdmin, controller.updateOrderStatus);

// const express = require("express");

// const router = express.Router();

const multer = require("multer");

const upload = multer({dest:"uploads/"});


router.post(
"/upload-products",
upload.single("file"),
controller.uploadProducts
);

router.get(
"/products",
controller.getProducts
);

// module.exports = router;
module.exports = router;