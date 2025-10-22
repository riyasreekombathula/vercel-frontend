import axios from "axios";

const API_URL = "http://localhost:5000/api/diary";

export const getDiaryEntries = () => axios.get(API_URL);
export const createDiaryEntry = (data) => axios.post(API_URL, data);
export const updateDiaryEntry = (id, data) => axios.put(`${API_URL}/${id}`, data);
export const deleteDiaryEntry = (id) => axios.delete(`${API_URL}/${id}`);
