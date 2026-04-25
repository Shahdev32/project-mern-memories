import React from "react";
import MemoryCard from "./MemoryCard";

const Memories = ({ memories, setMemories }) => {
  return (
    <div>
      {memories.map((memory) => (
        <MemoryCard
          key={memory._id}
          memory={memory}
          setMemories={setMemories}
        />
      ))}
    </div>
  );
};

export default Memories;

