import React, { useState, useEffect, useRef } from 'react';
import Icons from './Icons';
import MenuMas from './MenuMas';
import ProfileMenu from './ProfileMenu';
import './navbar.css';

const Navbar = () => {
  const [activeItem, setActiveItem] = useState('Inicio');
  const [showProjects, setShowProjects] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const projectsRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (projectsRef.current && !projectsRef.current.contains(event.target)) {
        setShowProjects(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const topMenuItems = [
    { name: 'Inicio', icon: <Icons.Home active={activeItem === 'Inicio'} /> },
    { name: 'Proyectos', icon: <Icons.Folder /> },
    { name: 'Plantillas', icon: <Icons.Template /> },
    { name: 'Marca', icon: <Icons.Brand /> },
    { name: 'Canva IA', icon: <Icons.AI /> },
    { name: 'Aprobaciones', icon: <Icons.Approval /> },
  ];

  return (
    <>
      <nav className="sidebar">
        <div className="sidebar-header" ref={projectsRef}>
          <div 
            className={`sidebar-item ${showProjects ? 'active' : ''}`}
            onClick={() => setShowProjects(!showProjects)}
          >
            <div className="sidebar-icon-wrapper">
              <Icons.ToggleMenu />
            </div>
          </div>
        </div>

        <div className="sidebar-scrollable">
          <div className="create-btn-wrapper">
            <button className="create-btn">
              <Icons.Plus />
            </button>
            <span className="sidebar-text" style={{ color: '#8b3dff', fontWeight: '600' }}>Crear</span>
          </div>

          <div className="sidebar-menu">
            {topMenuItems.map((item) => (
              <div
                key={item.name}
                className={`sidebar-item ${activeItem === item.name ? 'active' : ''}`}
                onClick={() => setActiveItem(item.name)}
              >
                <div className="sidebar-icon-wrapper">
                  {item.icon}
                </div>
                <span className="sidebar-text">{item.name === 'Aprobaciones' ? 'Aprobaci...' : item.name}</span>
              </div>
            ))}

            <MenuMas activeItem={activeItem} setActiveItem={setActiveItem} />
          </div>
        </div>

        <div className="sidebar-footer">
          <div 
            className={`sidebar-item ${activeItem === 'Notificaciones' ? 'active' : ''}`} 
            onClick={() => setActiveItem('Notificaciones')}
          >
            <div className="sidebar-icon-wrapper">
              <Icons.Bell />
            </div>
          </div>
          
          <div 
            className="sidebar-item" 
            id="avatar-btn" 
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            style={{ position: 'relative' }}
          >
            <div className="avatar-img-wrapper" style={{ cursor: 'pointer' }}>
              <img src="https://i.pravatar.cc/150?img=47" alt="User Avatar" className="avatar-img" />
            </div>
            
            <ProfileMenu show={showProfileMenu} onClose={() => setShowProfileMenu(false)} />
          </div>
        </div>
      </nav>

      {showProjects && (
        <aside className="projects-sidebar">
          <div className="projects-sidebar-header">
            <h3>Tus Proyectos</h3>
            <button className="close-btn" onClick={() => setShowProjects(false)}>×</button>
          </div>
          <div className="projects-sidebar-content">
            <div 
              className={`projects-item ${activeItem === 'Proyecto 1' ? 'active' : ''}`} 
              onClick={() => setActiveItem('Proyecto 1')}
            >
              <Icons.Document /> Proyecto 1
            </div>
            
            <div style={{ marginTop: 'auto' }}>
              <div className="projects-separator"></div>
              <div 
                className={`projects-item ${activeItem === 'Papelera' ? 'active' : ''}`} 
                onClick={() => setActiveItem('Papelera')}
              >
                <Icons.Trash /> Papelera
              </div>
            </div>
          </div>
        </aside>
      )}
    </>
  );
};

export default Navbar;