const Todo = require("../models/todo");

try {
  exports.updateTodo = async (req, res) => {
    const { title, description } = req.body;

    const { id } = req.params;

    const todo = await Todo.findByIdAndUpdate(
      { _id: id },
      {
        title,
        description,
        updatedAt: Date.now(),
      }
    );

    res.status(200).json({
      success: true,
      data: todo,
      message: "Entry updated succesfully",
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
