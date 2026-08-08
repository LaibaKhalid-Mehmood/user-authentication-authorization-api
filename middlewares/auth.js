
const jwt = require("jsonwebtoken");

function auth(req, res, next){

    const authHeader = req.headers.authorization;

    if(!authHeader){
        return res.status(401).json({msg: "Token missing"});
    }

    const token = authHeader.split(" ")[1];

    try{
        const decoded = jwt.verify(token, process.env.JWT_TOKEN);
        req.user = decoded;
        next();

    }catch(err){
        return res.status(401).json({msg: "Invalid token!"});
    }

};



function isAdmin(req, res, next){
    if(req.user.role != "admin"){
      return res.status(403).json({msg: "Access denied"});
    }
    next();
};

module.exports ={auth, isAdmin};