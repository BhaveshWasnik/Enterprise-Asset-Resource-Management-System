import axios from "axios";

const API = "http://localhost:5000/api/departments";

export const getDepartments = () => axios.get(API);

export const createDepartment = (data) =>
  axios.post(API, data);