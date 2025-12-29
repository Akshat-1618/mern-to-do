import React from "react";
import "./Todo.css";

const TodoCards = ({ title, body, id, delid, updateId, toBeUpdate }) => {
  return (
    <div className="card todo-card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title text-truncate">{title}</h5>

        <p className="card-text text-muted flex-grow-1">
          {body && body.length > 100 ? body.substring(0, 100) + "..." : body}
        </p>

        <div className="d-flex justify-content-between mt-3">
          <button
            className="btn btn-outline-primary btn-sm"
            onClick={() => toBeUpdate(updateId)}
          >
            Update
          </button>

          <button
            className="btn btn-outline-danger btn-sm"
            onClick={() => delid(id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TodoCards;
