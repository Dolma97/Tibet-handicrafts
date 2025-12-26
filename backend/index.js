
require('dotenv').config();
const express = require('express')

const connectDB = require('./config/mongodb')
const userRouter = require('./routes/userRoute')


//mongodb
const app = express();
app.use(express.json());



//Routes
app.get('/',(req,res) => {
    res.send('This is a website for Tibet handicraft')
})

//server
const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`server running at http://localhost:${PORT}`);
})
connectDB()

if (process.env.DEBUG === 'true') {
// swagger setup codced block
}

app.use("/users", userRouter);