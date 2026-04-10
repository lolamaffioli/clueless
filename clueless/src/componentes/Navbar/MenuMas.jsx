import React, { useState } from 'react';
import Icons from './Icons';

const moreMenuItems = [
  { name: 'Apps', icon: <Icons.Apps /> },
  { name: 'Planificador', icon: <Icons.Calendar /> },
];

export const MenuMas = ({ activeItem, setActiveItem }) => {
  const [showMore, setShowMore] = useState(false);

  return (
    <div 
      className="sidebar-item-container"
      onMouseEnter={() => setShowMore(true)}
      onMouseLeave={() => setShowMore(false)}
      style={{ width: '100%' }}
    >
      <div className={`sidebar-item ${showMore ? 'active' : ''}`}>
        <div className="sidebar-icon-wrapper">
          <Icons.More />
        </div>
        <span className="sidebar-text">Más</span>
      </div>

      {showMore && (
        <div className="submenu">
          {moreMenuItems.map((item) => (
            <div
              key={item.name}
              className={`sidebar-item-horizontal submenu-item ${activeItem === item.name ? 'active' : ''}`}
              onClick={() => setActiveItem(item.name)}
            >
              <span className="sidebar-icon">{item.icon}</span>
              <span className="submenu-text">{item.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuMas;
