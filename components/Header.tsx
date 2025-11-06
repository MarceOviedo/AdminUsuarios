
import React from 'react';

const Header: React.FC = () => {
    return (
        <header className="text-center mb-8 bg-white p-6 rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Perfiles y Usuarios del Sistema</h1>
            <p className="text-gray-600">Visualice los roles definidos, la asignación de usuarios y su actividad.</p>
        </header>
    );
};

export default Header;
