const Todo = require("../models/todo");

try {
  exports.getTodos = async (req, res) => {
    const response = await Todo.find({});

    // console.log(response);

    res.status(200).json({
      success: true,
      data: response,
      message: "Entry fetched succesfully",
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

try {
  exports.getTodobyId = async (req, res) => {
    const { id } = req.params; // ✅ use params, not body

    const todoItem = await Todo.find({ _id: id });

    if (!todoItem) {
      return res.status(404).json({
        success: false,
        data: "Entru not found",
        message: err.message,
      });
    }

    res.status(200).json({
      success: true,
      data: todoItem,
      message: "Item fetched succesfully",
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
