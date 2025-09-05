const Todo = require("../models/todo");

try {
  exports.deleteTodo = async (req, res) => {
    const { id } = req.params;

    await Todo.findByIdAndDelete({ _id: id });

    res.status(200).json({
      success: true,
      message: "Entry deleted succesfully",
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
