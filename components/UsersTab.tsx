
import React from 'react';
import { User, Profile, ModalData } from '../types';
import StatusBadge from './common/StatusBadge';

interface UsersTabProps {
    users: User[];
    profiles: Profile[];
    onShowDetails: (data: ModalData) => void;
    onAddNew: () => void;
}

const UsersTab: React.FC<UsersTabProps> = ({ users, profiles, onShowDetails, onAddNew }) => {
    const getProfileName = (profileId: string) => {
        return profiles.find(p => p.id === profileId)?.name || 'Desconocido';
    };

    return (
        <div className="animate-fade-in">
             <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-gray-700">Lista de Usuarios Asignados</h2>
                <button 
                    onClick={onAddNew}
                    className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75">
                    Nuevo Usuario
                </button>
            </div>
            <div className="bg-white shadow-lg rounded-xl overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-green-600 text-white">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Nombre</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Correo Electrónico</th>
                            <th scope="col" className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">Estatus</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Perfil</th>
                            <th scope="col" className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">Detalle</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {users.map((user) => (
                            <tr key={user.id} className="hover:bg-green-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{user.email}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    <StatusBadge status={user.status} />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <span className="text-indigo-600">{getProfileName(user.profileId)}</span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    <button 
                                        onClick={() => onShowDetails({ type: 'user', id: user.id })}
                                        className="px-3 py-1 bg-indigo-600 text-white text-xs font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75">
                                        Ver Detalle
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default UsersTab;
