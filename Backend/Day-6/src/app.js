const express = require('express');
const NotesModel = require('./models/notes.models');
const connectDb = require('./config/db');
const createNotesController = require('./controller/notes.controller');
const notesRoute = require('./routes/notes.routes.js')

const app = express();

app.use(express.json()); // use becouse express dont understand the json formate so we use middleweare which is help to understand the jjson formate in express

connectDb();

app.use(express.json()); // use basically link kr deta hai kcuhh bhi express me 

app.get('/',(req,res) =>{
    res.send('ok got it')
})

app.post('/create', async (req,res)=>{
    try{
let {title,description} = req.body;
let newNote = await NotesModel.create({
    title,
    description,
});

return res.status(201).json({
    message:"Note created successfully",
    data:newNote,
});
    }catch(error){
        console.log('error in creation', error);
    }
})

app.use('/notes', notesRoute);

// app.post('/create', createNotesController);

module.exports = app;