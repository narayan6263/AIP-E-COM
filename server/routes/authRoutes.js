// const express = require("express");
// const bcrypt = require("bcryptjs");
// const jwt = require("jsonwebtoken");
// const User = require("../models/User");
// const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

// const router = express.Router();

// router.post("/register", async (req, res) => {
//   try {
//     const { fullName, email, password } = req.body;

//     const existUser = await User.findOne({ email });
//     if (existUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const user = new User({
//       fullName,
//       email,
//       password: hashedPassword
//     });

//     await user.save();

//     res.status(201).json({ message: "User registered successfully" });

//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// });

// router.get("/admin-dashboard", verifyToken, isAdmin, (req, res) => {
//   res.json({ message: "Welcome Admin" });
// });
// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ message: "User not found" });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(400).json({ message: "Invalid credentials" });
//     }

//     const token = jwt.sign(
//       { id: user._id, role: user.role },
//       process.env.JWT_SECRET,
//       { expiresIn: "1d" }
//     );

//     res.json({ message: "Login successful", token });

//   } catch (error) {
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const express = require("express");

const User = require("../models/User");
const { verifyToken, isAdmin } = require("../middleware/authMiddleware");

const router = express.Router();



router.post("/register", async (req, res) => {

  try {

    const { fullName, email, password } = req.body;

    const existUser = await User.findOne({ email });

    if (existUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let role = "user";

    if (email === "admin@gmail.com") {
      role = "admin";
    }

    const user = new User({
      fullName,
      email,
      password: hashedPassword,
      role
    });

    await user.save();

    res.status(201).json({ message: "User registered successfully" });

  } catch (error) {

    res.status(500).json({ message: "Server error" });

  }

});



router.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token
    });

  } catch {

    res.status(500).json({ message: "Server error" });

  }

});



router.get("/admin-dashboard", verifyToken, isAdmin, (req, res) => {

  res.json({ message: "Welcome Admin" });

});

module.exports = router;