/*Example 1*/

const express = require('express');
const app = express();
const PORT = 3000;

// Single routing
const router = express.Router();
router.get('/', (req, res) => {
    console.log("Router Working");
    res.send("Router Working");
});

app.use(router);

app.listen(PORT, (err) => {
    if (err) {
        console.error("Error starting server:", err);
    } else {
        console.log(`Server listening on PORT ${PORT}`);
    }
});


/*Example 2*/
/*
const express = require('express');
const app = express();
const PORT = 3000;
// Multiple routing
const router0 = express.Router();
const router1 = express.Router();
const router2 = express.Router();
const router3 = express.Router();

router0.get('/', function (req, res, next) {
    console.log("Home Page Router Working");
     res.send("Home Page Router Working");
 });

router1.get('/user', function (req, res, next) {
    console.log("User Router Working");
     res.send("User Router Working");
 });
router2.get('/admin', function (req, res, next) {
    console.log("Admin Router Working");
    res.send("Admin Router Working");
});
router3.get('/student', function (req, res, next) {
    console.log("Student Router Working");
    res.send("Student Router Working");
});
app.use(router0);
app.use(router1);
app.use(router2);
app.use(router3);
app.listen(PORT, function (err) {
    if (err) console.log(err);
    console.log("Server listening on PORT", PORT);
});
*/

/*Example 3*/
/*
const express = require('express');
const app = express();
const PORT = 3000;

// Router 1: Handles user-related routes
const router1 = express.Router();
router1.get('/user', (req, res) => {
    console.log("User Router Working");
    res.send("User Router Working");
});

// Router 2: Handles admin-related routes
const router2 = express.Router();
router2.get('/admin', (req, res) => {
    console.log("Admin Router Working");
    res.send("Admin Router Working");
});

// Router 3: Handles general routes
const router3 = express.Router();
router3.get('/', (req, res) => {
    console.log("Home Router Working");
    res.send("Home Router Working");
});

// Use the routers
app.use(router1); //router1 handles /user routes.
app.use(router2); //router2 handles /admin routes.
app.use(router3); //router3 handles the root / route.

app.listen(PORT, (err) => {
    if (err) {
        console.error("Error starting server:", err);
    } else {
        console.log(`Server listening on PORT ${PORT}`);
    }
});
*/

/*Example 4*/
/*
var express=require('express');
var app=express();
app.get('/',function(req,res){
console.log('Got a get request for the homepage');
res.send('Welcome to Home Page');
})
app.post('/',function(req,res){
console.log('Got a post request for the homepage');
res.send('Post Page');
})
app.delete('/del_student',function(req,res){
console.log('Got a delete request for the delete page');
res.send('The page got deleted');
})
app.get('/enrolled_student',function(req,res){
console.log('got a get request from enrolled student page');
res.send('I am enrolled Student');
})
app.get('/ab*cd',function(req,res){
console.log('got a request for ab*cd page');
res.send('Pattern matched');
})
var server=app.listen(4000,function(){
var host=server.address().address
var port=server.address().port
console.log('Example app listening at http://%s:%s',host,port)})
*/

/*Example 5*/
/*
const express = require('express');
const app = express();
const PORT = 4000;

// Define home route
app.get('/home', (req, res) => {
    res.set('Content-Type', 'text/html');
    res.send('<h1>Welcome to Home Page</h1>');
});

// Define root route
app.get('/', (req, res) => {
    res.set('Content-Type', 'text/html');
    res.send('<h1>Welcome to the Root Page</h1>');
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).send('Something went wrong!');
});

app.listen(PORT, () => {
    console.log(`Server is listening at http://localhost:${PORT}`);
});
*/

/*Example 6*/
/*
const express=require('express');
const app=express();
const PORT=4000;
// Single routing
const router = express.Router();
router.get('/', function (req, res, next) {
    console.log("Router Working");
    res.send(Router Working);
})

app.use(router);
app.listen(PORT, function (err) {
    if (err) console.log(err);
    console.log("Server listening on PORT", PORT);
});
*/
