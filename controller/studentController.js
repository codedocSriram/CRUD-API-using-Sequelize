// const db = require("../utils/dbConnection");

const Student = require("../models/students");

const addNewStudent = async (req, res) => {
  try {
    const { name, email } = req.body;
    await Student.create({
      name: name,
      email: email
    });

    res
      .status(201)
      .send(`Student ${name} has been added to table Successfully!`);
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
    res.end();
  }
};

const getAllStudents = async (req, res) => {
  try {
    const students = await Student.findAll();
    if (students === null) {
      console.log(`Table Students is Empty`);
      res.status(404).send(`Table Students is Empty`);
      res.end();
      return;
    }
    console.log(students);
    res.status(201).json(students);
  } catch (error) {
    console.log(error);
    res.status(500).send("An error occured");
  }
};

const getSingleStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.findByPk(id);
    if (student === null) {
      console.log(`No student with id ${id} is present`);
      res.status(404).send(`student with id ${id} not found`);
      res.end();
      return;
    }
    console.log(student);
    res.status(201).json(student);
  } catch (error) {
    console.log(error);
    res.status(500).send(error);
  }
};

const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;
    const student = await Student.findByPk(id);
    if (student === null) {
      console.log(`No student with id ${id} is present`);
      res.status(404).send(`student with id ${id} not found`);
      res.end();
      return;
    }
    student.name = name;
    student.email = email;
    await student.save();
    res.status(201).send(`student with id ${id} has been updated`);
  } catch (error) {
    res.status(500).send("User cannot be updated");
    console.log(error);
  }
};

const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await Student.destroy({
      where: {
        id: id
      }
    });
    if (student === null) {
      console.log(`Student with id ${id} is not present`);
      res.status(404).send(`Student with id ${id} is not present`);
      res.end();
      return;
    }
    // await student.destroy();
    // student.save();
    console.log(`Student with id ${id} is not present`);
    res.status(201).send(`Student with id ${id} deleted successfully!`);
  } catch (error) {
    console.log(error);
    res.status(500).send("Can't delete user");
    res.end();
  }
};

module.exports = {
  getAllStudents,
  getSingleStudent,
  addNewStudent,
  updateStudent,
  deleteStudent
};
