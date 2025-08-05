import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import Home from './Components/Home/Home';
import ExtrusionForm from './Components/ExtrusionForm/ExtrusionForm';
import History from './Components/History/History';
import './App.css';

export default function App() {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // nuevo

  const determinarTurno = () => {
    const hora = new Date().getHours();
    if (hora >= 6 && hora < 14) return "Mañana";
    if (hora >= 14 && hora < 22) return "Tarde";
    return "Noche"; // de 22 a 6
  };

  useEffect(() => {
    const session = localStorage.getItem('userSession');
    if (session) {
      const parsed = JSON.parse(session);
      setUser(parsed);

      if (!localStorage.getItem('turnoInicial')) {
        const turnoActual = determinarTurno();
        localStorage.setItem('turnoInicial', turnoActual);
      }
    }
    setIsLoading(false); // terminamos de cargar
  }, []);

  useEffect(() => {
    const intervalo = setInterval(() => {
      const turnoActual = determinarTurno();
      const turnoInicial = localStorage.getItem('turnoInicial');

      if (user && turnoInicial && turnoActual !== turnoInicial) {
        alert('El turno cambió. Debés iniciar sesión nuevamente.');
        localStorage.removeItem('userSession');
        localStorage.removeItem('turnoInicial');
        setUser(null);
        window.location.href = '/';
      }
    }, 60000);

    return () => clearInterval(intervalo);
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem('userSession');
    localStorage.removeItem('turnoInicial');
    setUser(null);
  };

  if (isLoading) return null; // también podrías mostrar "Cargando..." si querés

  return (
    <Router>
      <div className="app-container">
        <nav className="navbar">
          <h1 className="navbar-title">Extrusión ACA</h1>
          <div>
            <Link className="nav-link" to="/">Inicio</Link>
            {user && <Link className="nav-link" to="/Carga_de_datos">Cargar Datos</Link>}
            {user && <Link className="nav-link" to="/Historial">Ver Registros</Link>}
            {user ? (
              <>
                <span style={{ marginLeft: '15px', color: 'white' }}>
                  Hola, {user.name} ({user.role})
                </span>
                <button onClick={handleLogout} style={{ marginLeft: '15px' }}>
                  Cerrar Sesión
                </button>
              </>
            ) : null}
          </div>
        </nav>

        <Routes>
          <Route
            path="/"
            element={
              !user ? (
                <Home onLogin={setUser} />
              ) : user.role === 'supervisor' ? (
                <Navigate to="/Historial" replace />
              ) : (
                <Navigate to="/Carga_de_datos" replace />
              )
            }
          />
          <Route
            path="/Carga_de_datos"
            element={user ? <ExtrusionForm user={user} /> : <Navigate to="/" replace />}
          />
          <Route
            path="/Historial"
            element={user ? <History /> : <Navigate to="/" replace />}
          />
        </Routes>
      </div>
    </Router>
  );
}
