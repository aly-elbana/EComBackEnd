const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },

    passwordHash: {
        type: String,
        required: true,
    },

    phone: {
        type: String,
        required: true,
        trim: true,
    },

    city: {
        type: String,
        default: "",
        trim: true,
    },

    isAdmin: {
        type: Boolean,
        default: false,
    }
}, {
    timestamps: true
});

// Hash password before saving
userSchema.pre("save", async function (next) {
    if (this.isModified("passwordHash")) {
        const saltRounds = 10;
        this.passwordHash = await bcrypt.hash(this.passwordHash, saltRounds);
    }
    next();
});

module.exports = mongoose.model("User", userSchema);
