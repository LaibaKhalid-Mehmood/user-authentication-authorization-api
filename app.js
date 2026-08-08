require("dotenv").config();
const express = require("express");
const app = express();
const mongoose = require("mongoose");
const PORT = Number(process.env.PORT);
const userRoutes = require("./routes/userRoutes");

app.use(express.json());
app.use(userRoutes);

mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB connected."))
.catch((err) => {console.log("Error:", err)});


app.listen(PORT, () =>  console.log("Server started at port",PORT,"."));