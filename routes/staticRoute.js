const { Router} = require('express');

const router = Router();
router.get('/home' , (req, res) => {
res.render('form');
})



module.exports = router;