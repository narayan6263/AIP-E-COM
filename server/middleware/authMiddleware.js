// const jwt = require("jsonwebtoken");

// const verifyToken = (req, res, next) => {
//   const token = req.header("Authorization");

//   if (!token) {
//     return res.status(401).json({ message: "Access denied" });
//   }

//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);
//     req.user = decoded;
//     next();
//   } catch {
//     res.status(400).json({ message: "Invalid token" });
//   }
// };

// // Admin Only Middleware
// const isAdmin = (req, res, next) => {
//   if (req.user.role !== "admin") {
//     return res.status(403).json({ message: "Admin access required" });
//   }
//   next();
// };

// module.exports = { verifyToken, isAdmin };
const jwt = require("jsonwebtoken");

const verifyToken = (req,res,next)=>{

const authHeader = req.header("Authorization");

if(!authHeader){
return res.status(401).json({message:"Access denied"});
}

const token = authHeader.split(" ")[1];

try{

const decoded = jwt.verify(token,process.env.JWT_SECRET);

req.user = decoded;

next();

}catch{

res.status(400).json({message:"Invalid token"});

}

};

const isAdmin = (req,res,next)=>{

if(req.user.role!=="admin"){
return res.status(403).json({message:"Admin access required"});
}

next();

};

module.exports = {verifyToken,isAdmin};