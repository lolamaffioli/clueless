import React, { useRef, useEffect } from 'react';
import Icons from './Icons';

const ProfileMenu = ({ show, onClose }) => {
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      // Si el click fue en el boton del avatar que lo abrio, lo ignoramos aca
      // porque el boton en si tiene su propio toggle onClick
      if (menuRef.current && !menuRef.current.contains(e.target) && !e.target.closest('#avatar-btn')) {
        onClose();
      }
    };
    if (show) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div className="profile-menu" ref={menuRef}>
      <div className="profile-section-title">Cuentas</div>
      
      <div className="profile-user-card">
        <div style={{ position: 'relative' }}>
          <img src="https://i.pravatar.cc/150?img=47" alt="Avatar" className="profile-avatar-img" />
        </div>
        <div className="profile-user-info">
          <span className="profile-user-name">Lolap Maffioli</span>
          <span className="profile-user-email">lolapmaffioli@gmail.com</span>
        </div>
        <span className="profile-arrow"><Icons.ChevronRight /></span>
      </div>

      <div className="profile-divider"></div>

      <div className="profile-section-title">Equipos</div>
      <button className="profile-btn-outline">
        <Icons.Building /> Crear equipo
      </button>

      <div className="profile-divider"></div>

      <div className="profile-item">
        <span className="profile-item-icon"><Icons.Settings /></span>
        <span className="profile-item-text">Configuración</span>
      </div>
      
      <div 
        className="profile-item" 
        onClick={() => { document.body.classList.toggle('dark-theme'); }}
        title="Alternar Light/Dark mode"
      >
        <span className="profile-item-icon"><Icons.Theme /></span>
        <span className="profile-item-text">Tema</span>
        <span className="profile-arrow"><Icons.ChevronRight /></span>
      </div>

      <div className="profile-item">
        <span className="profile-item-icon"><Icons.Info /></span>
        <span className="profile-item-text">Ayuda y recursos</span>
        <span className="profile-arrow"><Icons.ChevronRight /></span>
      </div>

      <div className="profile-item">
        <span className="profile-item-icon"><Icons.Grid /></span>
        <span className="profile-item-text">Herramientas avanzadas</span>
        <span className="profile-beta-badge">Beta</span>
        <span className="profile-arrow" style={{ marginLeft: 'auto' }}><Icons.ChevronRight /></span>
      </div>

      <div className="profile-item">
        <span className="profile-item-icon"><Icons.Briefcase /></span>
        <span className="profile-item-text">Planes y precios</span>
      </div>

      <div className="profile-divider"></div>

      <div className="profile-item">
        <span className="profile-item-icon"><Icons.Monitor /></span>
        <span className="profile-item-text">Descargar las apps de Canva</span>
      </div>

      <div className="profile-divider"></div>

      <div className="profile-item">
        <span className="profile-item-icon"><Icons.Logout /></span>
        <span className="profile-item-text">Cerrar sesión en todas mis cuentas</span>
      </div>
    </div>
  );
};

export default ProfileMenu;
