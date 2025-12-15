const { Router} = require('express');
const {handleEmail} = require('../controller/controller')
const route = Router();

route.post('/', handleEmail);


module.exports = route;