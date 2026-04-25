import React, { useState } from "react";
import { createMemory } from "../api";

const Form = ({ setMemories }) => {
  const [form, setForm] = useState({
    title: "",
    message: "",
    creator: "",
    tags: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newMemory = {
      ...form,
      tags: form.tags.split(",").map((tag) => tag.trim()),
    };

    const { data } = await createMemory(newMemory);
    setMemories((prev) => [...prev, data]);

    setForm({ title: "", message: "", creator: "", tags: "" });
  };

  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    margin: "10px 0",
    borderRadius: "10px",
    border: "1px solid #ddd",
    outline: "none",
    fontSize: "14px",
    transition: "0.3s",
  };

  const buttonStyle = {
    width: "100%",
    padding: "12px",
    marginTop: "10px",
    background: "linear-gradient(90deg, #4f46e5, #3b82f6)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "15px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s",
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        marginTop: "30px",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "350px",
          background: "#fff",
          padding: "20px",
          borderRadius: "15px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        }}
      >
        <h3
          style={{
            textAlign: "center",
            marginBottom: "15px",
            color: "#333",
          }}
        >
          ➕ Create Memory
        </h3>

        <input
          style={inputStyle}
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <input
          style={inputStyle}
          placeholder="Message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />

        <input
          style={inputStyle}
          placeholder="Creator"
          value={form.creator}
          onChange={(e) => setForm({ ...form, creator: e.target.value })}
        />

        <input
          style={inputStyle}
          placeholder="Tags (comma separated)"
          value={form.tags}
          onChange={(e) => setForm({ ...form, tags: e.target.value })}
        />

        <button
          type="submit"
          style={buttonStyle}
          onMouseOver={(e) => (e.target.style.opacity = "0.9")}
          onMouseOut={(e) => (e.target.style.opacity = "1")}
        >
          Create Memory
        </button>
      </form>
    </div>
  );
};

export default Form;