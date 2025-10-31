import React, { useState } from "react";

const Todo = () => {
  const [data, setData] = useState({ task: " " });
  const [submittedData, setSubmittedData] = useState([]);

  const handleChange = (event) => {
    setData({ ...data, [event.target.name]: event.target.value });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!data.task.trim()) {
      alert("Please enter a task before submitting!");
      return;
    }
    setSubmittedData([...submittedData, data]);
    setData({ task: " " });
  };

  const handleDelete = (taskToDelete) => {
    const updatedData = submittedData.filter((item) => item !== taskToDelete);
    setSubmittedData(updatedData);
  };

  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const handleEdit = (index) => {
  setEditIndex(index);
  setEditText(submittedData[index].task);
  setIsEditing(true);
};

const handleUpdate = () => {
  if (!editText.trim()) {
    alert("Task cannot be empty!");
    return;
  }
  const updatedTasks = [...submittedData];
  updatedTasks[editIndex].task = editText;
  setSubmittedData(updatedTasks);
  setIsEditing(false);
  setEditText("");
  setEditIndex(null);
};


  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-black text-gray-100 flex flex-col items-center py-10 font-serif">
      <h1 className="text-4xl font-extrabold text-center mb-8 text-gray-200 tracking-wider drop-shadow-[0_3px_6px_rgba(255,255,255,0.3)]">
        📝 Todo List
      </h1>

      <form
        onSubmit={handleSubmit}
        className="max-w-sm w-full bg-gray-800/70 backdrop-blur-md border border-gray-700 p-6 rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.8)]"
      >
        <input
          type="text"
          onChange={handleChange}
          placeholder="Task Name"
          name="task"
          value={data.task}
          className="mb-5 w-full bg-gray-900 border border-gray-700 text-gray-100 text-sm rounded-lg block p-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 placeholder-gray-400"
          required
        />

        <input
          type="submit"
          value="Submit"
          className="bg-gradient-to-r from-gray-600 via-gray-500 to-gray-400 hover:from-gray-500 hover:to-gray-300 text-black font-semibold rounded-lg py-2 px-4 cursor-pointer shadow-lg transition-all duration-300 w-full"
        />
      </form>

      <div className="max-w-xl w-full mt-8 space-y-4 px-4">
        {submittedData.map((item, index) => (
          <div
            key={index}
            className="p-4 bg-gray-900/80 border border-gray-700 rounded-xl shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.2)] transition-all flex justify-between items-center"
          >
            <h1 className="text-gray-100 font-medium overflow-y-hidden">
              Task {index + 1}: {item.task}
            </h1>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(index)}
                type="button"
                className="px-4 py-2 text-sm font-medium rounded-lg bg-slate-600 hover:bg-slate-500 text-gray-100 border border-gray-500 transition-all shadow-sm"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item)}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-red-700 hover:bg-red-600 text-white border border-red-500 transition-all shadow-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {isEditing && (
  <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
    <div className="bg-gray-800 p-6 rounded-2xl shadow-xl w-80 border border-gray-700 text-center">
      <h2 className="text-xl font-semibold mb-4 text-gray-100">Edit Task</h2>

      <input
        type="text"
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        className="w-full bg-gray-900 border border-gray-700 text-gray-100 rounded-lg p-2 mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        placeholder="Update your task"
      />

      <div className="flex justify-between">
        <button
          onClick={handleUpdate}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-white font-medium transition-all"
        >
          Update
        </button>
        <button
          onClick={() => setIsEditing(false)}
          className="px-4 py-2 bg-red-600 hover:bg-red-500 rounded-lg text-white font-medium transition-all"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
)}

    </div>
  );
};

export default Todo;
