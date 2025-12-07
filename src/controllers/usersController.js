const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const dotenv = require("dotenv");
const User = require("../models/User");

dotenv.config({ path: "config.env" });

// GET all users
module.exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select(" -__v");

        if (!users || users.length === 0) {
            return res.status(404).json({ message: "No users found" });
        }

        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({
            message: "Error fetching users",
            error: err.message,
        });
    }
};

// GET user by ID
module.exports.getUserById = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select("-passwordHash -__v");

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({
            message: "Error fetching user",
            error: err.message,
        });
    }
};

// POST create user
module.exports.createUser = async (req, res) => {
    try {
        const { name, email, password, phone, city, isAdmin } = req.body;

        if (!name || !email || !password || !phone) {
            return res.status(400).json({
                message: "Name, email, password, and phone are required",
            });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "Email already in use" });
        }

        const passwordHash = password;

        const newUser = new User({
            name,
            email,
            passwordHash,
            phone,
            city,
            isAdmin: isAdmin || false,
        });

        const savedUser = await newUser.save();

        res.status(201).json({
            id: savedUser._id,
            name: savedUser.name,
            email: savedUser.email,
            phone: savedUser.phone,
            city: savedUser.city,
            isAdmin: savedUser.isAdmin,
        });
    } catch (err) {
        res.status(500).json({
            message: "Error creating user",
            error: err.message,
        });
    }
};

// POST login user
module.exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "User not found" });
        }

        const isPasswordCorrect = await bcrypt.compare(password, user.passwordHash);
        if (!isPasswordCorrect) {
            return res.status(400).json({ message: "Invalid password" });
        }

        const token = jwt.sign({ id: user._id, isAdmin: user.isAdmin }, process.env.JWT_SECRET, { expiresIn: "1d" });

        res.status(200).json({
            message: "Login successful",
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                token: token,
            },
        });
    } catch (err) {
        res.status(500).json({
            message: "Error logging in",
            error: err.message,
        });
    }
};

// Placeholder: Signup user
module.exports.signupUser = async (req, res) => {
    res.status(501).json({ message: "Signup endpoint not implemented yet" });
};

// Placeholder: Update user
module.exports.updateUser = async (req, res) => {
    res.status(501).json({ message: "Update user endpoint not implemented yet" });
};

// Placeholder: Delete user
module.exports.deleteUser = async (req, res) => {
    res.status(501).json({ message: "Delete user endpoint not implemented yet" });
};
