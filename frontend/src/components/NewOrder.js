import React, { useState } from "react";
import { createOrder } from "../api";

export default function NewOrder({ onCreated }) {
  const [customer_name, setCustomer] = useState("");
  const [product, setProduct] = useState("");
  const [quantity, setQty] = useState(1);
  const [price, setPrice] = useState(0);

  async function submit(e) {
    e.preventDefault();

    try {
      await createOrder({
        customer_name,
        product,
        quantity,
        price,
      });

      setCustomer("");
      setProduct("");
      setQty(1);
      setPrice(0);

      if (onCreated) onCreated();
    } catch (e) {
      console.error(e);
      alert("Failed to create order");
    }
  }

  return (
    <form
      onSubmit={submit}
      style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "20px" }}
    >
      <h4>Create New Order</h4>

      <input
        placeholder="Customer name"
        value={customer_name}
        onChange={(e) => setCustomer(e.target.value)}
        required
      />
      <br />

      <input
        placeholder="Product"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
        required
        style={{ marginTop: 10 }}
      />
      <br />

      <input
        type="number"
        min="1"
        value={quantity}
        onChange={(e) => setQty(e.target.value)}
        style={{ marginTop: 10 }}
      />
      Qty
      <br />

      <input
        type="number"
        min="0"
        step="0.01"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        style={{ marginTop: 10 }}
      />
      Price
      <br />

      <button type="submit" style={{ marginTop: 10 }}>
        Create Order
      </button>
    </form>
  );
}
