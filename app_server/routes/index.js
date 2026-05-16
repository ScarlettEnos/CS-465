var express = require('express');
var router = express.Router();
const ctrlMain = require('../cotrollers/main');

router.get('/', ctrlMain.index);

/* GET home page. */
router.get('/', ctrlMain.index);

module.exports = router;  