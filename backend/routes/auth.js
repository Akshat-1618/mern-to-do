const router = require("express").Router();
const User = require("../models/user");
const bcrypt = require("bcryptjs");

/* =========================
   📝 SIGN UP
========================= */
router.post("/register", async (req, res) => {
  try {
    const { email, username, password } = req.body;

    // 1️⃣ Check email
    const emailExists = await User.findOne({ email });
    if (emailExists) {
      return res.status(409).json({ message: "Email already registered" });
    }

    // 2️⃣ Check username
    const usernameExists = await User.findOne({ username });
    if (usernameExists) {
      return res.status(409).json({ message: "Username already taken" });
    }

    // 3️⃣ Hash password
    const hash = bcrypt.hashSync(password, 10);

    // 4️⃣ Save user
    const user = new User({
      email,
      username,
      password: hash,
    });

    await user.save();

    res.status(201).json({ message: "Sign Up Successful" });

  } catch (error) {
    console.error("SIGNUP ERROR 👉", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

/* =========================
   🔐 SIGN IN
========================= */
router.post("/signin", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "User not found. Please sign up.",
      });
    }

    // 2️⃣ Compare password
    const isPasswordCorrect = bcrypt.compareSync(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      return res.status(401).json({
        message: "Wrong password",
      });
    }

    // 3️⃣ Remove password from response
    const { password: pwd, ...others } = user._doc;

    res.status(200).json({ others });

  } catch (error) {
    console.error("SIGNIN ERROR 👉", error);
    res.status(500).json({ message: "Server error during sign in" });
  }
});

module.exports = router;