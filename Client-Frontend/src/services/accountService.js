import axios from "axios";

const BASE_URL = "http://localhost:5000/api/account";

export const getInsights = async (userId) => {
  const res = await axios.get(`${BASE_URL}/insights/${userId}`);
  return res.data;
};

export const getRecommendations = async (userId) => {
  const res = await axios.get(`${BASE_URL}/recommendations/${userId}`);
  return res.data;
};