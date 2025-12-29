const router = require("express").Router();
const User = require("../models/user");
const List = require("../models/list");

router.post("/addTask", async (req, res) => {
  try {
    const { title, body, id } = req.body;
    const existingUser = await User.findById(id);
    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }

    const list = new List({
      title,
      body,
      user: existingUser._id,
    });

    await list.save();

    existingUser.list.push(list._id);
    await existingUser.save();

    res.status(201).json({ list });

  } catch (error) {
    res.status(500).json({ message: "Failed to create task" });
  }
});

router.put("/updateTask/:id", async (req, res) => {
  try {
    const { title, body } = req.body;
    const updatedTask = await List.findByIdAndUpdate(
      req.params.id,
      { title, body },
      { new: true }
    );
    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task updated successfully" });

  } catch (error) {
    res.status(500).json({ message: "Failed to update task" });
  }
});

router.delete("/deleteTask/:id", async (req, res) => {
  try {
    const { id } = req.body; // user id

    await User.findByIdAndUpdate(id, {
      $pull: { list: req.params.id },
    });

    await List.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: "Task deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: "Failed to delete task" });
  }
});

router.get("/getTasks/:id", async (req, res) => {
  try {
    const list = await List.find({ user: req.params.id })
      .sort({ createdAt: -1 });
    res.status(200).json({ list });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
});

module.exports = router;