//import all packages
require('dotenv').config() //loads .env file contents in it to process.env by default
const express=require('express')
const cors=require('cors')
const routes=require('./routes/allRoutes')
require('./config/db')

//create server using express package
const server=express()

//enable cors in server
server.use(cors())
//parse json to js content
server.use(express.json())
//use routes in server 
server.use(routes)
//handling static file/folder
server.use('/uploads',express.static('./uploads'))  //to get file as url
//setup a port number to run server in the Internet
const PORT=process.env.PORT

//start server to listen client request to that port/available server in Internet
server.listen(PORT,()=>{
   console.log("Server started");
}
)

//resolve API using Express
server.get('/',(req,res)=>
{
    res.status(200).send(`<h1>Server started and waiting for client request</h1>`)
})     

