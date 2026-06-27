const express =require("express");
const cors = require("cors");
const Sdatabase = require("./config/database");
const userRoutes =require("./routes/UserRoutes");
const productRoutes = require("./routes/ProductRoutes");
const orderRoutes = require("./routes/OrderRoutes");
const orderItemRoutes = require("./routes/OrderItemRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/user",userRoutes);
app.use("/api/products",productRoutes)
app.use("/api/orders",orderRoutes);
app.use("/api/orderitems",orderItemRoutes)

Sdatabase.sync().then(()=>{
console.log("database is connected")
}).catch(err=> console.log(err));

app.listen("5000",() =>{
    console.log("server is runing on port 5000");
});