const Todo = require("../models/todo");

try {
  exports.createTodo = async (req, res) => {
    const { title, description } = req.body;

    const reaponse = Todo.create({ title, description });

    res.status(200).json({
      success: true,
      data: reaponse,
      message: "Entry created succesfully",
    });
  };
} catch (err) {
  console.log(err);
  res.status(500).json({
    success: false,
    data: "internal server error",
    message: err.message,
  });
}
