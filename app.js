const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const mongoose = require("mongoose")
const userRoutes = require("./routes/userRoutes");
const app = express();
app.use(express.json());
const { DB_USER, DB_PASSWORD, PORT } = process.env;

const dbURL = `mongodb+srv://${DB_USER}:${DB_PASSWORD}@cluster0.daghxwa.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Connect to MongoDB
mongoose.connect(dbURL).then(function(){
    console.log("Connection Success");
}).catch(err => console.log(err));

app.use("/api/user", userRoutes);
//middleware
function errorHandler(req, res, next) {
  console.error(err);
  res.status(500).json({ 
    status: "failure", 
    message: "Internal Server Error" });
}


app.use((req, res) => {
  res.status(404).json({ 
    status: "failure", 
    message: "404 Page Not Found" });
});



app.listen(PORT, function(){
    console.log(`server is running at port ${PORT}`)
})