const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const XLSX = require("xlsx");
const mongoose = require("mongoose");

const {User,Cart,Product,Order} = require("../models/model");



// REGISTER
exports.register = async(req,res)=>{

try{

const {fullName,email,password} = req.body;

const existUser = await User.findOne({email});

if(existUser){
return res.status(400).json({message:"User already exists"});
}

const hashedPassword = await bcrypt.hash(password,10);

let role="user";

if(email==="admin@gmail.com"){
role="admin";
}

const user = new User({
fullName,
email,
password:hashedPassword,
role
});

await user.save();

res.json({message:"User registered successfully"});

}catch{

res.status(500).json({message:"Server error"});

}

};



// LOGIN
exports.login = async(req,res)=>{

try{

const {email,password} = req.body;

const user = await User.findOne({email});

if(!user){
return res.status(400).json({message:"User not found"});
}

const isMatch = await bcrypt.compare(password,user.password);

if(!isMatch){
return res.status(400).json({message:"Invalid credentials"});
}

const token = jwt.sign(
{ id:user._id , role:user.role },
process.env.JWT_SECRET,
{expiresIn:"1d"}
);

res.json({
message:"Login successful",
token
});

}catch{

res.status(500).json({message:"Server error"});

}

};


// PLACE ORDER
exports.placeOrder = async(req,res)=>{

try{

const {items,totalAmount,shippingAddress,paymentMethod} = req.body;

const userId = req.user.id; // From verifyToken middleware

const order = new Order({
userId,
items,
totalAmount,
shippingAddress,
paymentMethod
});

await order.save();

res.json({
message:"Order placed successfully",
order
});

}catch(err){

console.log("PLACE ORDER ERROR:",err);

res.status(500).json({message:"Server error"});

}

};



// GET USER ORDERS
exports.getUserOrders = async(req,res)=>{

try{

const userId = req.params.userId;

const orders = await Order.find({userId}).sort({orderDate:-1}).populate("items.productId");

res.json(orders);

}catch(err){

res.status(500).json({message:"Server error"});

}

};



// GET ALL ORDERS (ADMIN ONLY)
exports.getAllOrders = async(req,res)=>{

try{

const orders = await Order.find({}).sort({orderDate:-1}).populate('userId','fullName email').populate('items.productId','title');

res.json(orders);

}catch(err){

res.status(500).json({message:"Server error"});

}

};


// UPDATE ORDER STATUS (ADMIN ONLY)
exports.updateOrderStatus = async(req,res)=>{

try{

const {orderId} = req.params;

const {status} = req.body;

const order = await Order.findByIdAndUpdate(orderId,{status},{new:true});

if(!order){
return res.status(404).json({message:"Order not found"});
}

res.json({
message:"Order status updated",
order
});

}catch(err){

res.status(500).json({message:"Server error"});

}

};


// ADMIN DASHBOARD
exports.adminDashboard = (req,res)=>{
res.json({message:"Welcome Admin"});
};



// ADD TO CART
exports.addToCart = async(req,res)=>{

try{

console.log("BODY:", req.body);

const {userId,productId,quantity=1} = req.body;

let cart = await Cart.findOne({userId: new mongoose.Types.ObjectId(userId)});

if(!cart){

cart = new Cart({
userId,
items:[{productId,quantity}]
});

}else{

const itemIndex = cart.items.findIndex(
item=>item.productId.toString()===productId
);

if(itemIndex>-1){
cart.items[itemIndex].quantity+=quantity;
}else{
cart.items.push({productId,quantity});
}

}

await cart.save();

res.json({
message:"Product added to cart",
cart
});

}catch(err){

console.log("ADD TO CART ERROR:",err);

res.status(500).json({message:"Server error"});

}

};



// GET CART
exports.getCart = async(req,res)=>{

try{

const cart = await Cart.findOne({
userId: new mongoose.Types.ObjectId(req.params.userId)
}).populate("items.productId");

res.json(cart);

}catch{

res.status(500).json({message:"Server error"});

}

};


exports.uploadProducts = async (req,res)=>{

try{

const workbook = XLSX.readFile(req.file.path);

const sheet = workbook.Sheets[workbook.SheetNames[0]];

const products = XLSX.utils.sheet_to_json(sheet);

await Product.insertMany(products);

res.json({message:"Products uploaded successfully"});

}
catch(err){

res.status(500).json({message:"Upload failed"});

}

};

exports.getProducts = async (req,res)=>{

try{

const page = parseInt(req.query.page) || 1;

const limit = 8;

const skip = (page-1)*limit;

const products = await Product.find()
.skip(skip)
.limit(limit);

const total = await Product.countDocuments();

res.json({

products,
totalPages: Math.ceil(total/limit)

});

}
catch(err){

res.status(500).json({message:"Error fetching products"});

}

};

exports.login = async(req,res)=>{

try{

const {email,password} = req.body;

const user = await User.findOne({email});

if(!user){
return res.status(400).json({message:"User not found"});
}

const isMatch = await bcrypt.compare(password,user.password);

if(!isMatch){
return res.status(400).json({message:"Invalid credentials"});
}

const token = jwt.sign(
{ id:user._id , role:user.role },
process.env.JWT_SECRET,
{expiresIn:"1d"}
);

res.json({
message:"Login successful",
token,
userId:user._id
});

}catch{

res.status(500).json({message:"Server error"});

}

};