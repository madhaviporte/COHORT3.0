//router ek express ka method hota hai jo path ko main file se connect krta hai

const express = require('express');
const createNotesController = require('../controller/notes.controller');

const router = express.Router()

router.post('/create', createNotesController)

module.exports = router;