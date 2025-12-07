const fs = require('fs');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Order = require('./../models/Order');
const User = require('./../models/User');
const Product = require('./../models/Product');
const Category = require('./../models/Category');

dotenv.config({ path: 'config.env' });
const DB = process.env.MONGO_URL.replace("<PASSWORD>", process.env.MONGO_PASSWORD);


mongoose
    .connect(DB)
    .then(() => console.log('DB connection successful!'));

// READ JSON FILE
// const orders = JSON.parse(
//     fs.readFileSync(`${__dirname}/orders.json`, 'utf-8')
// );
// const users = JSON.parse(
//     fs.readFileSync(`${__dirname}/users.json`, 'utf-8')
// );
// const products = JSON.parse(
//     fs.readFileSync(`${__dirname}/products.json`, 'utf-8')
// );
// const categories = JSON.parse(
//     fs.readFileSync(`${__dirname}/categories.json`, 'utf-8')
// );

// IMPORT DATA INTO DB
const importData = async () => {
    try {
        await Order.create(orders);
        await User.create(users);
        await Product.create(products);
        await Category.create(categories);
        console.log('Data successfully loaded!');
    } catch (err) {
        console.log(err);
    }
    process.exit();
};

// DELETE ALL DATA FROM DB
const deleteData = async () => {
    try {
        await Order.deleteMany();
        await User.deleteMany();
        await Product.deleteMany();
        await Category.deleteMany();
        console.log('Data successfully deleted!');
    } catch (err) {
        console.log(err);
    }
    process.exit();
};

if (process.argv[2] === '--import') {
    importData();
} else if (process.argv[2] === '--delete') {
    deleteData();
}
