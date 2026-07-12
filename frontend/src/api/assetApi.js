import axios from "axios";

const API_URL = "http://localhost:5000/api/assets";

export const getAssets = () =>
  axios.get(API_URL);

export const createAsset = (data) =>
  axios.post(API_URL, data);