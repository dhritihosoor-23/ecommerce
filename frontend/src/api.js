import axios from "axios";

const BASE = "http://localhost:5000/api";

export function fetchOrders() {
  return axios.get(`${BASE}/orders`);
}

export function createOrder(payload) {
  return axios.post(`${BASE}/orders`, payload);
}

export function deleteOrder(id) {
  return axios.delete(`${BASE}/orders/${id}`);
}
