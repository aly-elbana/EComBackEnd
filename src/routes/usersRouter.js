const express = require("express");
const router = express.Router();
const usersController = require("../controllers/usersController");

router.route("/").
    get(usersController.getAllUsers).
    post(usersController.createUser)


router.route("/login").
    post(usersController.loginUser)

router.route("/signup").
    post(usersController.signupUser)


router.route("/:id").
    get(usersController.getUserById).
    patch(usersController.updateUser).
    delete(usersController.deleteUser)

module.exports = router;