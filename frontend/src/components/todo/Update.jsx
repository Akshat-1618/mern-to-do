import axios from "axios";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";

const Update = ({ update, close, refresh }) => {
  const [inputs, setInputs] = useState({
    title: "",
    body: "",
  });

  useEffect(() => {
    if (update) {
      setInputs({
        title: update.title,
        body: update.body,
      });
    }
  }, [update]);

  const change = (e) => {
    const { name, value } = e.target;
    setInputs({ ...inputs, [name]: value });
  };

  const submit = async () => {
    if (!update) return;
    try {
      await axios.put(
        `${process.env.REACT_APP_API_URL}/api/v2/updateTask/${update._id}`,
        inputs
      );
      toast.success("Your task is updated");
      refresh();
      close();
    } catch {
      toast.error("Failed to update task");
    }
  };

  if (!update) return null;

  return (
    <div className="update card shadow-lg p-4">
      <h4 className="mb-3 text-center">Update Task</h4>

      <div className="mb-3">
        <label className="form-label">Title</label>
        <input
          type="text"
          name="title"
          className="form-control"
          value={inputs.title}
          onChange={change}
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Description</label>
        <textarea
          name="body"
          rows="4"
          className="form-control"
          value={inputs.body}
          onChange={change}
        />
      </div>

      <div className="d-flex justify-content-end gap-2">
        <button className="btn btn-secondary" onClick={close}>
          Cancel
        </button>
        <button className="btn btn-dark" onClick={submit}>
          Update
        </button>
      </div>
    </div>
  );
};

export default Update;
