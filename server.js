const mongoose = require("mongoose");
const dotenv = require("dotenv");
const app = require("./src/app");

dotenv.config({ path: "./config.env" });
const DB_URL = process.env.MONGO_URL.replace("<PASSWORD>", process.env.MONGO_PASSWORD);

mongoose.connect(DB_URL).then(() => {
    console.log("Connected to MongoDB");
}).catch((err) => {
    console.log(err.message);
});


app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`);
    console.log(`http://localhost:${process.env.PORT}/api/v1/`);
})