const mongoose = require('mongoose');

const notesSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
        minlength:[20, 'Mininum 20 characters are required'],
    },
});
//new ish liye laga rhe hai kuki monggose ke ander schema ek class hoti hai

const NotesModel = mongoose.model("notes",notesSchema);

module.exports = NotesModel;