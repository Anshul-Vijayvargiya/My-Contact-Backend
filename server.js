
const express = require('express');
const errorHandler=require('./middleware/errorHandler');
 const dotenv = require('dotenv').config();
const connectDB=require('./config/dbConnection')
 
connectDB();
const app =express();

const port=process.env.PORT || 3000;

app.use(express.json());
app.use("/api/contacts",require("./Routes/contactroutes"));
app.use("/api/users",require("./Routes/userroutes"));
app.use(errorHandler)
app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});