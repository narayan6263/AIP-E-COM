// // // // require("dotenv").config();
// // // // const express = require("express");
// // // // const mongoose = require("mongoose");
// // // // const cors = require("cors");

// // // // const authRoutes = require("./routes/authRoutes");
// // // // const cartRoutes = require("./routes/cartRoutes");

// // // // const app = express();

// // // // app.use(cors());
// // // // app.use(express.json());

// // // // mongoose.connect(process.env.MONGO_URI)
// // // //   .then(() => console.log("MongoDB Connected"))
// // // //   .catch(err => console.log(err));

// // // // app.use("/api/auth", authRoutes);
// // // // app.use("/api/cart", cartRoutes);

// // // // app.listen(5000, () => {
// // // //   console.log("Server running on port 5000");
// // // // });

// // // require("dotenv").config();

// // // const express = require("express");
// // // const mongoose = require("mongoose");
// // // const cors = require("cors");

// // // const authRoutes = require("./routes/authRoutes");
// // // const cartRoutes = require("./routes/cartRoutes");

// // // const app = express();

// // // app.use(cors());
// // // app.use(express.json());

// // // mongoose.connect(process.env.MONGO_URI)
// // // .then(() => console.log("MongoDB Connected"))
// // // .catch(err => console.log(err));

// // // app.use("/api/auth", authRoutes);
// // // app.use("/api/cart", cartRoutes);

// // // app.listen(5000, () => {
// // //   console.log("Server running on port 5000");
// // // });

// // require("dotenv").config();

// // const express = require("express");
// // const mongoose = require("mongoose");
// // const cors = require("cors");

// // const routes = require("./routes/routes");

// // const app = express();

// // app.use(cors());
// // app.use(express.json());

// // mongoose.connect(process.env.MONGO_URI)
// // .then(()=>console.log("MongoDB Connected"))
// // .catch(err=>console.log(err));

// // app.use("/api",routes);

// // app.listen(5000,()=>{
// // console.log("Server running on port 5000");
// // });

// require("dotenv").config();

// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// const productRoutes = require("./routes/routes");

// const routes = require("./routes/routes");

// const app = express();

// app.use(cors());
// app.use(express.json());

// mongoose.connect(process.env.MONGO_URI)
// .then(()=>console.log("MongoDB Connected"))
// .catch(err=>console.log(err));

// app.use("/api", routes);
// app.use("/api",routes);
// app.listen(5000, ()=>{
// console.log("Server running on port 5000");
// });

require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const routes = require("./routes/routes");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

app.use("/api", routes);

app.listen(5000, ()=>{
console.log("Server running on port 5000");
});