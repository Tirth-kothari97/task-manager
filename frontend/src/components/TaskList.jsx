import React from "react";

const TaskList = ({ tasks, deleteTask, completeTask }) => {
  return (
    <ul className="space-y-2">
      {tasks.map(task => (
        <li key={task._id} className="flex justify-between items-center p-3 border rounded bg-white">
          <div>
            <h3 className={task.isCompleted ? "line-through font-semibold" : "font-semibold"}>{task.title}</h3>
            <p className={task.isCompleted ? "line-through text-gray-500" : ""}>{task.description}</p>
          </div>
          <div className="flex gap-2">
            {!task.isCompleted && <button onClick={() => completeTask(task._id)} className="bg-green-500 text-white px-2 py-1 rounded">Mark Done</button>}
            <button onClick={() => deleteTask(task._id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default TaskList;
