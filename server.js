const express = require('express');
const path = require('path');
require('dotenv').config();

const {connnectDb} = require('./connection')
const route = require('./routes/route')
const router = require('./routes/staticRoute');

const app = express();

app.set('view engine' , 'ejs');
app.set("views", path.resolve('./views'));

connnectDb( process.env.URL).then(() => {
    console.log('database connected succefully');
})
app.use(express.json());
app.use(express.urlencoded({extended : false}));

app.use('/', route);
app.use('/',router);



app.listen(process.env.PORT, () => {
    console.log(`server runnig at port 5000`);
})