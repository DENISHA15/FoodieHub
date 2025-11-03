import React from 'react';
import './Menu.css';

const menuItems = [
  { name: "Salad Bowl", price: 12.99, img: "https://tse4.mm.bing.net/th/id/OIP.Y_xnuhw6wyh2yNicvqz8gwHaEK?pid=Api&P=0&h=220" },
  { name: "Veggie Pizza", price: 8.99, img: "https://tse3.mm.bing.net/th/id/OIP.jB5wYDrBStyJY8l3i8hK4AHaEJ?pid=Api&P=0&h=220" },
  { name: "Chocolate Cake", price: 6.50, img: "https://tse3.mm.bing.net/th/id/OIP.GT2yfyGaGEgEhvkWBU30JgHaEj?pid=Api&P=0&h=220" },
  { name: "Chicken Cheese Burger", price: 15.99, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsMpCzd5Z0KLVMvUmtDKbvt1lSaTPHb7VXwzKehznO1uGPhc9MxTT6sEoK6V-3apdw-Q9kMg&s" },
  { name: "Salmon Plate", price: 22.95, img: "https://tse2.mm.bing.net/th/id/OIP.maQpFJiRuDMauaTZ3N7KiQHaEo?pid=Api&P=0&h=220" },
  { name: "Waffles", price: 11.99, img: "https://tse2.mm.bing.net/th/id/OIP.y_sg3oVULl0J6PySobGk-gHaEK?pid=Api&P=0&h=220" },
  { name: "White Sauce Pasta", price: 31.99, img: "https://tse4.mm.bing.net/th/id/OIP.6pF7RLFY9RW2MY4L43sHfgHaF7?pid=Api&P=0&h=220" },
  { name: "Mocktails", price: 21.99, img: "https://tse4.mm.bing.net/th/id/OIP.Ybb9WkdF-J3aRZ6Ys6z4kQHaHa?pid=Api&P=0&h=220" }
];

export default function Menu() {
  function addToCart(name, price) {
    try {
      const cart = JSON.parse(localStorage.getItem('cart')) || [];
      cart.push({ name, price });
      localStorage.setItem('cart', JSON.stringify(cart));
      // simple feedback for now
      alert(`${name} added to cart!`);
    } catch (e) {
      console.error('addToCart error', e);
    }
  }

  return (
    <div className="menu">
      <h2>Our Menu</h2>
      <div className="menu-items" id="menu-container">
        {menuItems.map((item) => (
          <div className="dish" key={item.name}>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>${item.price.toFixed(2)}</p>
            <button className="add-to-cart" onClick={() => addToCart(item.name, item.price)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}
