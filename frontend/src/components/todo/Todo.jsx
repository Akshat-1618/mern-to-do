import React, { useEffect, useState } from "react";
import "./Todo.css";
import TodoCards from "./TodoCards";
import Update from "./Update";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";

const Todo = () => {
  const [inputs, setInputs] = useState({ title: "", body: "" });
  const [tasks, setTasks] = useState([]);
  const [taskToUpdate, setTaskToUpdate] = useState(null);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  // ✅ MAKE userId REACTIVE
  const [userId, setUserId] = useState(sessionStorage.getItem("id"));

  /* ============================
     🔁 SYNC userId WITH STORAGE
     ============================ */
  useEffect(() => {
    const syncUser = () => {
      setUserId(sessionStorage.getItem("id"));
    };

    window.addEventListener("storage", syncUser);
    return () => window.removeEventListener("storage", syncUser);
  }, []);

  const change = (e) => {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: value });
  };

  const fetchTasks = async () => {
    if (!userId) return;
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/v2/getTasks/${userId}`
      );

      setTasks(response.data.list);
    } catch {
      toast.error("Failed to load tasks");
    }
  };

  /* ============================
     📥 LOAD TASKS ON LOGIN
     ============================ */
  useEffect(() => {
    if (userId) {
      fetchTasks();
    }
  }, [userId]);

  /* ============================
     🔥 CLEAR DATA ON LOGOUT
     ============================ */
  useEffect(() => {
    if (!userId) {
      setTasks([]);
      setTaskToUpdate(null);
      setShowUpdateModal(false);
    }
  }, [userId]);

  const submit = async () => {
    if (!inputs.title || !inputs.body) {
      toast.error("Title or Body should not be empty");
      return;
    }
    if (!userId) {
      toast.error("Please sign in to save tasks");
      return;
    }
    try {
      await axios.post(`${process.env.REACT_APP_API_URL}/api/v2/addTask`, {
        title: inputs.title,
        body: inputs.body,
        id: userId,
      });
      toast.success("Task added successfully");
      setInputs({ title: "", body: "" });
      fetchTasks();
    } catch {
      toast.error("Failed to add task");
    }
  };

  const del = async (taskId) => {
    if (!userId) {
      toast.error("Please sign in first");
      return;
    }
    try {
      await axios.delete(
        `${process.env.REACT_APP_API_URL}/api/v2/deleteTask/${taskId}`,
        {
          data: { id: userId },
        }
      );
      toast.success("Task deleted");
      fetchTasks();
    } catch {
      toast.error("Failed to delete task");
    }
  };

  const selectTaskForUpdate = (index) => {
    setTaskToUpdate(tasks[index]);
    setShowUpdateModal(true);
  };

  return (
    <>
      <div className="todo py-4">
        <ToastContainer />

        {/* ADD TASK SECTION */}
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-6 col-md-8 col-12">
              <div className="todo-inputs-div p-3">
                <h4 className="text-center mb-3">Add a New Task</h4>

                <input
                  type="text"
                  placeholder="Title"
                  className="form-control mb-3"
                  name="title"
                  value={inputs.title}
                  onChange={change}
                />

                <textarea
                  placeholder="Body"
                  name="body"
                  rows="4"
                  className="form-control mb-3"
                  value={inputs.body}
                  onChange={change}
                />

                <div className="d-flex justify-content-end">
                  <button className="btn btn-dark px-4" onClick={submit}>
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TASK LIST */}
        <div className="container mt-5">
          <div className="row">
            {tasks.length === 0 && (
              <p className="text-center text-muted">
                No tasks yet. Add one above 👆
              </p>
            )}

            {tasks.map((item, index) => (
              <div
                className="col-xl-3 col-lg-4 col-md-6 col-12 mb-4"
                key={item._id}
              >
                <TodoCards
                  title={item.title}
                  body={item.body}
                  id={item._id}
                  delid={del}
                  updateId={index}
                  toBeUpdate={selectTaskForUpdate}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* UPDATE MODAL */}
      {showUpdateModal && taskToUpdate && (
        <div className="todo-update">
          <div className="container update">
            <Update
              update={taskToUpdate}
              close={() => setShowUpdateModal(false)}
              refresh={fetchTasks}
            />
          </div>
        </div>
      )}
    </>
  );
};

export default Todo;
