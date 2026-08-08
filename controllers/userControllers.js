
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../model/User");

async function handleSignUp(req, res){
    const body = req.body;

    if(!body ||
        !body.name ||
        !body.password ||
        !body.email 
    ){
        return res.status(404).json({msg: "All fileds are required!"});
    }

    const hashedPassword = await bcrypt.hash(body.password, 10);
    body.password = hashedPassword;
    await User.create(body);
    res.json({msg: "New user created!"});

};

async function handleLogin(req, res){
    const body = req.body;

    if(!body ||
        !body.password ||
        !body.email 
    ){
        return res.status(400).json({msg: "Both email and password are required!"});
    }

    const user = await User.findOne({email: body.email});
    if(!user){
        return res.status(401).json({msg:"User not found"});
    }

    const isMatch = await bcrypt.compare(body.password, user.password);
    if(!isMatch){
        return res.status(401).json({msg:"Invalid password"});
    }

    const token = jwt.sign({
        _id: user._id,
        email: user.email,
        role: user.role,
    }, process.env.JWT_TOKEN);

    res.json({msg: "Login successfull!", token});
};


async function handleProfile(req, res){
    const user = await User.findById(req.user._id);
    if(!user){
        return res.status(401).json({msg:"User not found"});
    }
    res.json(user);
};

async function handleDeleteUser(req, res){
    const user = await User.findByIdAndDelete(req.params.id);
    if(!user){
        return res.status(401).json({msg:"User not found"});
    }
    res.json({msg: "User deleted successfully!"});

};


async function handleGetAllUsers(req, res){
    const user = await User.find();
    res.json(user);

}


module.exports = {
    handleSignUp,
    handleLogin,
    handleProfile,
    handleDeleteUser,
    handleGetAllUsers,
}