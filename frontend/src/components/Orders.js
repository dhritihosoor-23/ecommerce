import React, { useEffect, useState } from "react";
import { fetchOrders, deleteOrder } from "../api";
import NewOrder from "./NewOrder";

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await fetchOrders();
      setOrders(res.data);
    } catch (e) {
      console.error(e);
      alert("Could not load orders. Is backend running?");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function handleDelete(id) {
    if (!window.confirm("Delete this order?")) return;
    await deleteOrder(id);
    load();
  }

  return (
    <div>
      <NewOrder onCreated={load} />

      <h3 style={{ marginTop: 20 }}>Orders</h3>

      {loading ? (
        <div>Loading...</div>
      ) : (
        <table
          border="1"
          cellPadding="8"
          style={{ width: "100%", borderCollapse: "collapse" }}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Status</th>
              <th>Created</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.customer_name}</td>
                <td>{o.product}</td>
                <td>{o.quantity}</td>
                <td>{o.price}</td>
                <td>{o.status}</td>
                <td>{new Date(o.created_at).toLocaleString()}</td>
                <td>
                  <button onClick={() => handleDelete(o.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
