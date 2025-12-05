import axios from "axios";

// Base URL from .env (React requires REACT_APP_ prefix)
const baseUrl = process.env.REACT_APP_BASEURL;

// Create axios instance
const API = axios.create({
  baseURL: baseUrl,
});

// Get user and attach token only if available
const user = JSON.parse(localStorage.getItem("todoapp"));

if (user?.token) {
  API.defaults.headers.common["Authorization"] = `Bearer ${user.token}`;
}

// CREATE TODO
const createTodo = (data) => {
  return API.post("/todo/create", data);
};

// GET ALL TODOS
const getAllTodo = (id) => {
  return API.get(`/todo/getAll/${id}`);
};

// UPDATE TODO
const updateTodo = (id, data) => {
  return API.patch(`/todo/update/${id}`, data);
};

// DELETE TODO
const deleteTodo = (id) => {
  return API.delete(`/todo/delete/${id}`);
};

const TodoServices = { createTodo, getAllTodo, updateTodo, deleteTodo };
export default TodoServices;
