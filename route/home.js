const express = require('express');
const { Home } = require(
    '../controller/homeController'
);

const router = express.Router();

router.get('/home', home);
module.exports = router;