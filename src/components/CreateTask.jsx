import { useState } from "react";
import Input from "./Input";

const CreateTask = ({ onAddTaskClick }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleCleanInputs = () => {
    setTitle("");
    setDescription("");
  };

  return (
    <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
      <Input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <Input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <button
        className="bg-slate-500 text-white px-4 py-2 rounded-md font-medium"
        onClick={() => {
          if (title.trim() === "" || description.trim() === "") {
            alert("Please fill in both the title and description.");
            return;
          }

          handleCleanInputs();
          onAddTaskClick(title, description);
        }}
      >
        Add
      </button>
    </div>
  );
};

export default CreateTask;
