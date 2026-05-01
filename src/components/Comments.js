import { useState } from "react";

function Comments() {
  const [comment, setComment] = useState("");
  const [list, setList] = useState([]);

  const addComment = () => {
    if (comment.trim() === "") return;

    setList([...list, comment]);
    setComment("");
  };

  return (
    <div className="container mt-4">
      <div className="card p-3 shadow">
        <h4 className="mb-3">Comments</h4>

        <div className="input-group mb-3">
          <input
            className="form-control"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write a comment"
          />
          <button className="btn btn-success" onClick={addComment}>
            Add
          </button>
        </div>

        <ul className="list-group">
          {list.map((c, index) => (
            <li key={index} className="list-group-item">
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default Comments;