import { useState, useEffect } from "react";
import axios from "axios";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");

  const API = "https://item-manager-production-e411.up.railway.app";

  // Fetch all items
  useEffect(() => {
    axios.get(API).then((res) => setItems(res.data));
  }, []);

  // Add new item
  const addItem = async () => {
    if (!name || !description || !category) {
      alert("Please fill all fields!");
      return;
    }
    const res = await axios.post(API, { name, description, category });
    setItems([...items, res.data]);
    setName("");
    setDescription("");
    setCategory("");
  };

  // Delete item
  const deleteItem = async (id) => {
    await axios.delete(`${API}/${id}`);
    setItems(items.filter((item) => item._id !== id));
  };

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", fontFamily: "Arial" }}>
      <h1>📦 Item Manager</h1>

      {/* Form */}
      <div style={{ marginBottom: "20px" }}>
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={{ display: "block", marginBottom: "8px", padding: "8px", width: "100%" }}
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          style={{ display: "block", marginBottom: "8px", padding: "8px", width: "100%" }}
        />
        <input
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={{ display: "block", marginBottom: "8px", padding: "8px", width: "100%" }}
        />
        <button
          onClick={addItem}
          style={{ padding: "10px 20px", background: "green", color: "white", border: "none", cursor: "pointer" }}
        >
          Add Item
        </button>
      </div>

      {/* Items List */}
      {items.length === 0 ? (
        <p>No items yet. Add one above!</p>
      ) : (
        items.map((item) => (
          <div key={item._id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px", borderRadius: "5px" }}>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p><strong>Category:</strong> {item.category}</p>
            <button
              onClick={() => deleteItem(item._id)}
              style={{ padding: "6px 12px", background: "red", color: "white", border: "none", cursor: "pointer" }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;