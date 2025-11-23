import React, { useEffect, useState } from "react";
import "../styles/main.css";

export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [invoice, setInvoice] = useState([]);

  // Fetch from backend, fallback to local data if backend fails
  useEffect(() => {
    fetch("http://localhost:5000/api/menu")
      .then((res) => res.json())
      .then((data) => {
        if (data && data.length > 0) setMenu(data);
        else setMenu(localMenuItems); // fallback
      })
      .catch(() => setMenu(localMenuItems));
  }, []);

  const localMenuItems = [
    {
      id: 1,
      name: "Classic Burger",
      description: "Juicy beef patty with melted cheese and fresh vegetables.",
      price: 8.99,
      image: "/images/burger.jpg",
    },
    {
      id: 2,
      name: "Margherita Pizza",
      description:
        "Thin crust pizza topped with tomato sauce, mozzarella & basil.",
      price: 10.5,
      image: "/images/pizza.jpg",
    },
    {
      id: 3,
      name: "Caesar Salad",
      description:
        "Crisp romaine lettuce, parmesan cheese & creamy Caesar dressing.",
      price: 6.75,
      image: "/images/salad.jpg",
    },
    {
      id: 4,
      name: "French Fries",
      description: "Golden crispy fries with a touch of sea salt.",
      price: 3.5,
      image: "/images/fries.jpg",
    },
    {
      id: 5,
      name: "Chocolate Cake",
      description: "Moist chocolate layers topped with rich ganache.",
      price: 5.25,
      image: "/images/cake.jpg",
    },
    {
      id: 6,
      name: "Fresh Lemonade",
      description: "Refreshing lemonade made with freshly squeezed lemons.",
      price: 2.99,
      image: "/images/lemonade.jpg",
    },
  ];

  const addToInvoice = (item) => {
    setInvoice((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      } else {
        return [...prev, { ...item, qty: 1 }];
      }
    });
  };

  const removeFromInvoice = (id) => {
    setInvoice((prev) => {
      const updated = prev
        .map((i) =>
          i.id === id ? { ...i, qty: i.qty - 1 } : i
        )
        .filter((i) => i.qty > 0);
      return updated;
    });
  };

  const total = invoice.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="menu-page">
      <h1 className="menu-title">Our Delicious Menu</h1>

      <div className="menu-grid">
        {menu.map((item) => (
          <div key={item.id} className="menu-card">
            <img src={item.image} alt={item.name} className="menu-image" />
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p className="price">${item.price.toFixed(2)}</p>
            <div className="menu-actions">
              <button onClick={() => addToInvoice(item)}>Add</button>
              <button onClick={() => removeFromInvoice(item.id)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <div className="invoice-section">
        <h2>Invoice</h2>
        {invoice.length === 0 ? (
          <p>No items added yet.</p>
        ) : (
          <>
            <ul>
              {invoice.map((item) => (
                <li key={item.id}>
                  {item.name} × {item.qty} — $
                  {(item.price * item.qty).toFixed(2)}
                </li>
              ))}
            </ul>
            <hr />
            <h3>Total: ${total.toFixed(2)}</h3>
          </>
        )}
      </div>
    </div>
  );
}
