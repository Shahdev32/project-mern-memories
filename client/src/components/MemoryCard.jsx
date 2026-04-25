import React from "react";
import { likeMemory, deleteMemory } from "../api";

const MemoryCard = ({ memory, setMemories }) => {
  const handleLike = async () => {
    const { data } = await likeMemory(memory._id);
    setMemories((prev) =>
      prev.map((m) => (m._id === data._id ? data : m))
    );
  };

  const handleDelete = async () => {
    await deleteMemory(memory._id);
    setMemories((prev) => prev.filter((m) => m._id !== memory._id));
  };

  return (
    <div className="card">
      <h3>{memory.title}</h3>
      <p>{memory.message}</p>
      <p>Tags: {memory.tags?.join(", ")}</p>

      <button onClick={handleLike}>👍 Like {memory.likes}</button>
      <button onClick={handleDelete}>🗑 Delete</button>
    </div>
  );
};

export default MemoryCard;

