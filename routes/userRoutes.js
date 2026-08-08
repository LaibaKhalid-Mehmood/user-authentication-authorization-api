const express = require("express");
const router = express.Router();
const {
    handleSignUp,
    handleLogin,
    handleProfile,
    handleDeleteUser,
    handleGetAllUsers
} = require("../controllers/userControllers");

const {auth, isAdmin} = require("../middlewares/auth");


router
.post("/signUp", handleSignUp)
.post("/login", handleLogin)
.get("/profile",auth, handleProfile)
.get("/users", handleGetAllUsers)
.delete("/user/:id", auth, isAdmin, handleDeleteUser);

module.exports = router;