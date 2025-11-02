import React, { useEffect, useState } from "react";
import axios from "axios";
import { Check, Plus, Trash2 } from "lucide-react";



const API_URL = "http://localhost:5000/api/tasks";

function TaskPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [tasks, setTasks] = useState([]);

  //all 
  useEffect(() => {
    getAllTasks();
  }, []);

  const getAllTasks = async () => {
    try {
      const res = await axios.get(API_URL);
      setTasks(res.data);
    } catch (error) {
      console.log("Error fetching tasks", error);
    }
  };

  //new task
  const addTask = async (e) => {
    e.preventDefault();
    if (!title || !description) {
      alert("Please fill all fields");
      return;
    }

    try {
      const res = await axios.post(API_URL, { title, description });
      setTasks([res.data, ...tasks]);
      setTitle("");
      setDescription("");
    } catch (error) {
      console.log("Error adding task", error);
    }
  };

  //done
  const markDone = async (id) => {
    try {
      const res = await axios.put(`${API_URL}/${id}`);
      const updatedTasks = tasks.map((t) =>
        t._id === id ? res.data : t
      );
      setTasks(updatedTasks);
    } catch (error) {
      console.log("Error marking done", error);
    }
  };

  //Delete
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (error) {
      console.log("Error deleting task", error);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-xl p-8 w-[90%] md:w-[800px] mx-auto mt-10 border border-gray-200">
      <h1 className="text-3xl font-bold text-indigo-600 mb-6 text-center">
        Task Manager
      </h1>

      {/*Form */}
      <form onSubmit={addTask} className="flex flex-col gap-4 mb-8">
        <input
          type="text"
          placeholder="Enter Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="border border-gray-300 rounded-lg p-3 outline-none focus:border-indigo-400"
        />
        <textarea
          placeholder="Enter Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border border-gray-300 rounded-lg p-3 h-24 outline-none focus:border-indigo-400"
        ></textarea>
        <button
          type="submit"
          className="bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Add Task
        </button>
      </form>

      {/* List */}
      <div className="flex flex-col gap-4">
        {tasks.length === 0 ? (
          <p className="text-center text-gray-500 italic">
            No tasks 
          </p>
        ) : (
          tasks.map((task) => (
            <div
              key={task._id}
              className={`p-4 border rounded-lg ${
                task.isCompleted ? "bg-green-50 border-green-200" : "bg-gray-50"
              }`}
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3
                    className={`text-lg font-semibold ${
                      task.isCompleted
                        ? "line-through text-gray-400"
                        : "text-slate-800"
                    }`}
                  >
                    {task.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">
                    {task.description}
                  </p>
                </div>

                <div className="flex gap-2">
                  {!task.isCompleted && (
                    <button
                      onClick={() => markDone(task._id)}
                      className="bg-green-500 text-white px-4 py-1 rounded-lg text-sm hover:bg-green-600 transition"
                    >
                    <Check/>
                    </button>
                  )}
                  <button
                    onClick={() => deleteTask(task._id)}
                    className="bg-red-500 text-white px-4 py-1 rounded-lg text-sm hover:bg-red-600 transition"
                  >
                    <Trash2/>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default TaskPage;
