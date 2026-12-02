const mongoose = require('mongoose');


const connectDb =async ()=>{
    try {
        
        await mongoose.connect('mongodb+srv://madhaviporte2004:varma2004@cohort-cluster.sqxhujk.mongodb.net/notes-app');
        console.log('mongodb connected');
        
    } catch (error) {
        console.log('error while connecting db',error);
        
    }
}

module.exports = connectDb;