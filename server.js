//importin library file
import express from 'express'
import vendorRoutes from './src/routes/vendorRoutes.js'

//start the app using express framework
const app = express()

//Handles the response and request from browser
// app.get('/',(req,res) => {
//     res.send("Hello world")})

//When /vendor in URL transfer to vendorRoutes
app.use('/vendors', vendorRoutes)

//Start the server, runs the port 3030 and leaves the callback log in terminal
app.listen(3030, ()=>{
    console.log("Server is running on 'http//localhost:3030'")
})