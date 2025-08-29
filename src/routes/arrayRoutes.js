const express = require('express');
const ArrayController = require('../controllers/arrayController');

const router = express.Router();
const arrayController = new ArrayController();

function setRoutes(app) {
    app.use('/bfhl', router);
    router.post('/', arrayController.processArray.bind(arrayController));
}

module.exports = setRoutes;