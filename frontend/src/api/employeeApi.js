import axios from "axios";

const API_URL = "http://localhost:5000/api/employees";

export const getEmployees = () =>
  axios.get(API_URL);

export const createEmployee = (data) =>
  axios.post(API_URL, data);