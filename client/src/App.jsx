import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Form from "./components/Form";
import Memories from "./components/Memories";
import { fetchMemories } from "./api";

const App = () => {
  const [memories, setMemories] = useState([]);

  useEffect(() => {
    const getData = async () => {
      const { data } = await fetchMemories();
      setMemories(data);
    };

    getData();
  }, []);

  return (
    <div>
      <Navbar />
      <Form setMemories={setMemories} />
      <Memories memories={memories} setMemories={setMemories} />
    </div>
  );
};

export default App;
