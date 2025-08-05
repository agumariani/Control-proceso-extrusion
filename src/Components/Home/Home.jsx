import React, { useState, useEffect } from 'react';
import './Home.css';
import { useNavigate } from 'react-router-dom';

export default function Home({ onLogin }) {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Definir la función determinarTurno aquí o importarla si la tienes en otro lado
    const determinarTurno = () => {
      const hora = new Date().getHours();
      if (hora >= 6 && hora < 14) return "Mañana";
      if (hora >= 14 && hora < 22) return "Tarde";
      return "Noche";
    };

    useEffect(() => {
        // Cargar usuarios desde User.json
        fetch('/User.json')
            .then(res => res.json())
            .then(data => setUsers(data))
            .catch(() => setUsers([]));
    }, []);

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

const handleSubmit = (e) => {
    e.preventDefault();
    const usuario = users.find(u => u.username === form.username && u.password === form.password);
    if (usuario) {
        setError('');
        localStorage.setItem('userSession', JSON.stringify(usuario));
        localStorage.setItem('turnoInicial', determinarTurno());
        onLogin(usuario);
        if (usuario.role === 'supervisor') {
            navigate('/Historial'); // redirigir a historial si es supervisor
        } else {
            navigate('/Carga_de_datos'); // si no, al formulario
        }
    } else {
        setError('Usuario o contraseña incorrectos.');
    }
};

    return (
        <div className="home-container">
            <h2 className="home-title">Bienvenidos a Extrusion</h2>

            <form onSubmit={handleSubmit} className="login-form">
                <input
                    type="text"
                    name="username"
                    placeholder="Usuario"
                    value={form.username}
                    onChange={handleChange}
                    required
                    className="form-input"
                />
                <input
                    type="password"
                    name="password"
                    placeholder="Contraseña"
                    value={form.password}
                    onChange={handleChange}
                    required
                    className="form-input"
                />
                {error && <p className="error-text">{error}</p>}
                <button type="submit" className="form-button">Iniciar Sesión</button>
            </form>

            <p className="home-text">Use el menú para comenzar a cargar datos del proceso después de iniciar sesión.</p>
        </div>
    );
}
