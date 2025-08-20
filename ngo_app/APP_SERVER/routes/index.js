const express = require('express');
const router = express.Router();

const homeController = require('../controller/home');
const layoutController = require('../controller/layout');
const aboutController = require('../controller/about');

router.get('/', homeController.homePage);
router.get('/home', homeController.homePage);
router.get('/layout', layoutController.layoutPage);
router.get('/about', aboutController.aboutPage);

module.exports = router;
