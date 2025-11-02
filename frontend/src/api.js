import axios from "axios";

const backendapi = "http://localhost:5000/api/tasks";

export const getTasks = () => axios.get(backendapi);
export const createTask = (task) => axios.post(backendapi, task);
export const deleteTask = (id) => axios.delete(`${backendapi}/${id}`);
export const completeTask = (id) => axios.put(`${backendapi}/${id}`);
