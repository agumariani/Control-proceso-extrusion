import React, { useEffect, useState } from 'react';
import './History.css';

export default function History() {
    const [registros, setRegistros] = useState([]);

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem('registrosExtrusion') || '[]');
        setRegistros(data);
    }, []);

    return (
        <div className="historial-container">
            <h2>Historial de Registros</h2>
            {registros.length === 0 ? (
                <p>No hay registros guardados.</p>
            ) : (
                <table className="historial-table">
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Nombre</th>
                            <th>Turno</th>
                            <th>Temperatura</th>
                            <th>Presión</th>
                            <th>Velocidad</th>
                            <th>Humedad</th>
                            <th>Densidad</th>
                            <th>Vapor</th>
                        </tr>
                    </thead>
                    <tbody>
                        {registros.map((item, index) => (
                            <tr key={index}>
                                <td>{new Date(item.timestamp).toLocaleString()}</td>
                                <td>{item.operador}</td>
                                <td>{item.turno}</td>
                                <td>{item.temperatura}</td>
                                <td>{item.presion}</td>
                                <td>{item.velocidad}</td>
                                <td>{item.humedad}</td>
                                <td>{item.densidad}</td>
                                <td>{item.vapor}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
