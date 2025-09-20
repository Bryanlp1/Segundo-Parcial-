const express = require('express');
const router = express.Router();
const controller = require('../controllers/habitacion48.controller');


router.get('/', controller.search);
router.get('/create', controller.createView);
router.post('/', controller.create);
router.get('/:id', controller.show);
router.get('/api/list', controller.apiList);

module.exports = router;
