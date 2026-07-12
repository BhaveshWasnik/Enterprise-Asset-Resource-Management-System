import axios from "axios";

const API_URL = "http://localhost:5000/api/allocations";

export const getAllocations = () =>
  axios.get(API_URL);

export const allocateAsset = (data) =>
  axios.post(API_URL, data);