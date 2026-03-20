var express = require('express')
var app = express()
//npm install dotenv
const cors = require('cors');
//npm i cors
/*
CORS or Cross-Origin Resource Sharing in Node. js is a mechanism by which a front-end client can make requests for resources to an external back-end server. The single-origin policy does not allow cross-origin requests and CORS headers are required to bypass this feature.
*/
var dotenv = require('dotenv')
dotenv.config({
    path:"./config/config.env"
})
const PORTNO = process.env.PORTNO || 2000 
var indexRouter = require('./routes/IndexRoute')
var adminRouter = require('./routes/AdminRoute')
var customerRouter = require('./routes/CustomerRoute')
var DB_Connect = require('./modals/dbconnection')

//Connection TO MongoDB 
DB_Connect(process.env.DB_NAME,process.env.DB_URL)

/*
Returns middleware that only parses json and only looks at requests where the Content-Type header matches the type option.
*/DB_Connect(process.env.DB_NAME,process.env.DB_URL)

const corsOptions ={
    origin:'http://localhost:3000', 
    credentials:true
}
app.use(cors(corsOptions));

app.use(function (req, res, next) {

    // Website you wish to allow to connect
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000');

    // Request methods you wish to allow
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');

    // Request headers you wish to allow
    res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type');

    // Set to true if you need the website to include cookies in the requests sent
    // to the API (e.g. in case you use sessions)
    res.setHeader('Access-Control-Allow-Credentials', true);

    // Pass to next layer of middleware
    next();
});
app.use(express.json())
app.use(express.urlencoded({extended:true}))    

/*
This is a built-in middleware function in Express. It serves static files and is based on serve-static.
*/
app.use('/multipleuploaddocuments',express.static('multipleuploaddocuments'))
app.use('/singleupload',express.static('singleupload'))

app.use('',indexRouter)
app.use('/admin',adminRouter)
app.use('/customer',customerRouter)

app.listen(PORTNO,()=>{
    console.log(`Server Listening at http://localhost:${PORTNO}`)
})

