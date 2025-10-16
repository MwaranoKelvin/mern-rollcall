const mongoose = require('mongoose');
require('dotenv').config

// Define schema (rules to follow to create collection/tables in th DB)
const studentSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: Number, required: true },
    email: { type: String, Unique: true, required: true },
}, { timestamps: true });

// Create the model (Represents collections aka tables)

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
