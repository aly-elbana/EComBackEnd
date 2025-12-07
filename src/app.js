const express = require("express");
const morgan = require("morgan");

const productsRouter = require("./routes/productsRouter");
const usersRouter = require("./routes/usersRouter");
const ordersRouter = require("./routes/ordersRouter");
const categoriesRouter = require("./routes/categoriesRouter");
const authJWT = require("./auth/jwt");

const app = express();

app.use(morgan("dev"));
app.use(express.json());
app.use(authJWT());
app.use("/api/v1/products", productsRouter);
app.use("/api/v1/users", usersRouter);
app.use("/api/v1/orders", ordersRouter);
app.use("/api/v1/categories", categoriesRouter);


module.exports = app;   