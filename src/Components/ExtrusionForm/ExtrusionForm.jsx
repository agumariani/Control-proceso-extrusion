import React, { useState } from 'react';
import InputField from '../InputField/InputField';
import './ExtrusionForm.css';

function determinarTurno() {
    const hora = new Date().getHours();

    if (hora >= 6 && hora < 14) {
        return "Mañana";
    } else if (hora >= 14 && hora < 22) {
        return "Tarde";
    } else {
        return "Noche";
    }
}

export default function ExtrusionForm({ user }) {
    const [formData, setFormData] = useState({
        operador: user.name || '',
        turno: determinarTurno(), // ✅ turno automático
        temperatura: '',
        presion: '',
        velocidad: '',
        humedad: '',
        densidad: '',
        vapor: '',
        // más campos...
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const now = new Date().toISOString();
        const dataWithTimestamp = {
            ...formData,
            timestamp: now,
            usuario: user.username,
            nombre: user.name
        };

        const existing = JSON.parse(localStorage.getItem('registrosExtrusion') || '[]');
        const updated = [dataWithTimestamp, ...existing];
        localStorage.setItem('registrosExtrusion', JSON.stringify(updated));

        alert('Datos guardados correctamente.');

        setFormData(prev => ({
            ...prev,
            temperatura: '',
            presion: '',
            velocidad: '',
            humedad: '',
            densidad: '',
            vapor: '',
        }));
    };

    return (
        <div className="form-container">
            <h2 className="form-title">Formulario de Extrusión</h2>
            <form onSubmit={handleSubmit} className="form-body">
                <InputField
                    label="Operador"
                    name="operador"
                    value={formData.operador}
                    readOnly
                />
                <InputField
                    label="Turno"
                    name="turno"
                    value={formData.turno}
                    readOnly
                />
                <InputField
                    label="Temperatura (°C)"
                    name="temperatura"
                    type="number"
                    value={formData.temperatura}
                    onChange={handleChange}
                    required
                />
                <InputField
                    label="Presión (bar)"
                    name="presion"
                    type="number"
                    value={formData.presion}
                    onChange={handleChange}
                    required
                />
                <InputField
                    label="Velocidad (rpm)"
                    name="velocidad"
                    type="number"
                    value={formData.velocidad}
                    onChange={handleChange}
                    required
                />
                <InputField
                    label="Humedad (%)"
                    name="humedad"
                    type="number"
                    value={formData.humedad}
                    onChange={handleChange}
                    required
                />
                <InputField
                    label="Densidad (g/L)"
                    name="densidad"
                    type="number"
                    value={formData.densidad}
                    onChange={handleChange}
                    required
                />
                <InputField
                    label="Vapor"
                    name="vapor"
                    type="number"
                    value={formData.vapor}
                    onChange={handleChange}
                    required
                />

                <button className="form-button">Guardar</button>
            </form>
        </div>
    );
}
