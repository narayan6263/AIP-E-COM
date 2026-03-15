// // const mongoose = require("mongoose");

// // const cartSchema = new mongoose.Schema({
// //   userId: {
// //     type: mongoose.Schema.Types.ObjectId,
// //     ref: "User",
// //     required: true
// //   },

// //   items: [
// //     {
// //       productId: {
// //         type: mongoose.Schema.Types.ObjectId,
// //         ref: "Product",
// //         required: true
// //       },

// //       quantity: {
// //         type: Number,
// //         default: 1
// //       }
// //     }
// //   ],

// //   createdAt: {
// //     type: Date,
// //     default: Date.now
// //   }
// // });
// // const Cart = mongoose.model("Cart", cartSchema);
// // module.exports = { Cart };

// const mongoose = require("mongoose");


// // USER MODEL
// const userSchema = new mongoose.Schema({

//   fullName:{
//     type:String
//   },

//   email:{
//     type:String,
//     required:true,
//     unique:true
//   },

//   password:{
//     type:String,
//     required:true
//   },

//   role:{
//     type:String,
//     enum:["admin","user"],
//     default:"user"
//   }

// });


// // CART MODEL
// const cartSchema = new mongoose.Schema({

//   userId:{
//     type:mongoose.Schema.Types.ObjectId,
//     ref:"User",
//     required:true
//   },

//   items:[
//     {
//       productId:{
//         type:mongoose.Schema.Types.ObjectId,
//         ref:"Product"
//       },

//       quantity:{
//         type:Number,
//         default:1
//       }
//     }
//   ],

//   createdAt:{
//     type:Date,
//     default:Date.now
//   }

// });
// const productSchema = new mongoose.Schema({

// title:String,

// price:Number,

// img:String,

// category:String

// });

// module.exports = mongoose.model("Product",productSchema);

// const User = mongoose.model("User",userSchema);
// const Cart = mongoose.model("Cart",cartSchema);

// module.exports = {User,Cart};
const mongoose = require("mongoose");


// USER MODEL
const userSchema = new mongoose.Schema({

fullName:String,

email:{
type:String,
required:true,
unique:true
},

password:{
type:String,
required:true
},

role:{
type:String,
enum:["admin","user"],
default:"user"
}

});


// CART MODEL
const cartSchema = new mongoose.Schema({

userId:{
type:mongoose.Schema.Types.ObjectId,
ref:"User",
required:true
},

items:[
{
productId:{
type:mongoose.Schema.Types.ObjectId,
ref:"Product"
},

quantity:{
type:Number,
default:1
}
}
],

createdAt:{
type:Date,
default:Date.now
}

});


// PRODUCT MODEL
const productSchema = new mongoose.Schema({

title:String,
price:Number,
img:String,
category:String

});


// EXPORT ALL MODELS
const User = mongoose.model("User",userSchema);
const Cart = mongoose.model("Cart",cartSchema);
const Product = mongoose.model("Product",productSchema);

module.exports = {User,Cart,Product};