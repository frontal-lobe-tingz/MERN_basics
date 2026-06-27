const user = require("./User");
const order = require("./Order");
const orderitem = require("./OrderItem");
const product = require("./Product");

//user ->order
user.hasMany(order);
order.belongsTo(user);

//order <--->many to many product

order.belongsToMany(product,{through:orderitem});
product.belongsToMany(order,{through:orderitem});

module.exports ={user,order,orderitem,product};



