import React from 'react';
import './hero.css';
import {
  PlayCircle, Search, Sort, ListUi, ChevronDown, CloudUpload,
  MagicBox, Presentation, Social, Video, DocumentType, Whiteboard,
  Spreadsheet, Website, Email, Photos, CustomSize, Upload, MoreDots,
  PresentationBadge, PhotoBadge
} from './HeroIcons';

function Hero() {
  const templates = [
    { name: 'Capas Mágicas', color: '#6610f2', icon: <MagicBox />, badge: 'Nuevo' },
    { name: 'Presentación', color: '#ff6900', icon: <Presentation /> },
    { name: 'Redes', color: '#f5365c', icon: <Social /> },
    { name: 'Video', color: '#d73bc9', icon: <Video /> },
    { name: 'Doc', color: '#11cdef', icon: <DocumentType /> },
    { name: 'Pizarra', color: '#25d366', icon: <Whiteboard /> },
    { name: 'Hoja de \ncálculo', color: '#2d79f3', icon: <Spreadsheet /> },
    { name: 'Sitio web', color: '#4e54c8', icon: <Website /> },
    { name: 'Correo', color: '#7c3aed', icon: <Email /> },
    { name: 'Fotos', whiteBg: true, icon: <Photos /> },
    { name: 'Personalizar', whiteBg: true, icon: <CustomSize /> },
    { name: 'Subir', whiteBg: true, icon: <Upload /> },
    { name: 'Más', whiteBg: true, icon: <MoreDots /> },
  ];

  const recents = [
    { 
      title: 'parte del costado pjo 1', 
      type: 'box', 
      className: 'solid-pink',
      icon: <PhotoBadge />,
      time: 'Editado hace 1 mes • Subidos'
    },
    { 
      title: 'Subidos', 
      type: 'folder' 
    },
    { 
      title: 'Presentación Negocio Belleza y E...', 
      type: 'img',
      src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=300&auto=format&fit=crop', // Stock placeholder mimicking dark presentation
      icon: <PresentationBadge />,
      time: 'Editado hace 19 horas'
    },
    { 
      title: 'Historia de Instagram Collage Mo...', 
      type: 'img',
      src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop',
      icon: <PhotoBadge />,
      time: 'Editado hace 19 días'
    },
    { 
      title: 'Lola Maffioli CV', 
      type: 'img',
      src: 'https://images.unsplash.com/photo-1586281380349-632531a56e01?q=80&w=300&auto=format&fit=crop',
      icon: <PhotoBadge />,
      time: 'Editado hace 1 mes'
    },
    {
      title: 'tapa pjo 1',
      type: 'img',
      src: 'https://images.unsplash.com/photo-1534346808791-c1b74cd36979?q=80&w=300&auto=format&fit=crop',
      icon: <PhotoBadge />,
      time: 'Editado hace 1 mes'
    }
  ];

  return (
    <div className="hero-viewport">
      <div className="hero-bg-gradient" />

      <button className="hero-floating-trial">
        <PlayCircle /> Faltan solo 7 días
      </button>

      <div className="hero-content">
        <h1 className="hero-title">¿Qué vamos a diseñar hoy?</h1>

        <div className="search-bar-wrapper">
          <div className="search-glow" />
          <div className="search-input-container">
            <Search />
            <input type="text" placeholder="Buscar diseños, carpetas y archivos subidos" />
          </div>
        </div>

        <div className="templates-carousel">
          {templates.map((t) => (
            <div key={t.name} className="template-item">
              {t.badge && <span className="template-badge">{t.badge}</span>}
              <div 
                className={`template-circle ${t.whiteBg ? 'white-bg' : ''}`} 
                style={t.color ? { backgroundColor: t.color } : {}}
              >
                {t.icon}
              </div>
              <span className="template-name">{t.name}</span>
            </div>
          ))}
        </div>

        <div className="recents-section">
          <div className="recents-header">
            <h2>Recientes</h2>
            <div className="recents-filters">
              <button className="recent-filter-btn">Titular <ChevronDown /></button>
              <button className="recent-filter-btn">Cualquiera <ChevronDown /></button>
              <button className="recent-icon-btn" title="Sort"><Sort /></button>
              <button className="recent-icon-btn" title="View Layout"><ListUi /></button>
            </div>
          </div>

          <div className="recents-grid">
            {recents.map((item, index) => (
              <div key={index} className="recent-card">
                
                {/* Visual Preview Box */}
                {item.type === 'folder' ? (
                  <div className="recent-preview folder-shape">
                    <div className="recent-folder-icon"><CloudUpload /></div>
                  </div>
                ) : item.type === 'box' ? (
                  <div className={`recent-preview ${item.className}`}></div>
                ) : (
                  <div className="recent-preview">
                    <img src={item.src} className="recent-preview-img" alt={item.title} />
                  </div>
                )}

                {/* Meta details */}
                <div className="recent-info">
                  <span className="recent-title">{item.title}</span>
                  {item.time && (
                    <span className="recent-subtitle">
                      {item.icon && <span className="recent-type-icon">{item.icon}</span>}
                      {item.time}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

export default Hero;