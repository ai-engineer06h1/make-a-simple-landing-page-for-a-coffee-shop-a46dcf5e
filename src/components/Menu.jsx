import React, { useEffect, useState } from 'react';

function Menu() {
  const [menuItems, setMenuItems] = useState([]);

  useEffect(() => {
    fetch('/api/menu')
      .then(response => response.json())
      .then(data => setMenuItems(data))
      .catch(error => console.error('Error fetching menu:', error));
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Our Menu</h2>
      <ul>
        {menuItems.map(item => (
          <li key={item.id} className="mb-2">
            <span className="font-bold">{item.name}</span> - ${item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Menu;
