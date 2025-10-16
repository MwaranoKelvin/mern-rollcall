const express = require('express');
const router = express.Router();
const Student = require('../models/Student');

// Get all students ( Fetch all )

router.get("/", async ( req, res ) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (error) {
        res.status(500).json({ message: error.message })
        
    }
});
//  Create a new student
router.post("/", async (req, res) => {
    const { name, age, email } = req.body; // Info coming from the front-wnd
    try {
        const student = new Student({ name, age, email });
        const saved = await student.save();
        res.status(201).json(saved);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }

});

// Update Student by ID
router.put("/:id", async ( req, res ) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        ); 
        

        res.json(student)

    } catch (error) {
        res.status(400).json({ message: error.message });
        
    }
});

// Delete Student by ID
router.delete("/:id", async (req, res) => {
    try {
        await Student.findByIdAndDelete(
            req.params.id
        );
        res.json({ message: "Student Deleted, Bye!" });
    } catch (error) {
        res.status(500).json({ message: error.message });        
    }
});


module.exports = router;


/* 
 status code (MDN)
100 - 199 - Informational responses
400-499 - Client Error Response
500 - 599 - Server error

*/