
import React from 'react';
import { Profile, ModalData } from '../types';
import StatusBadge from './common/StatusBadge';

interface ProfilesTabProps {
    profiles: Profile[];
    onShowDetails: (data: ModalData) => void;
    onAddNew: () => void;
}

const ProfilesTab: React.FC<ProfilesTabProps> = ({ profiles, onShowDetails, onAddNew }) => {
    return (
        <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-gray-700">Roles Definidos</h2>
                <button 
                    onClick={onAddNew}
                    className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-opacity-75">
                    Nuevo Perfil
                </button>
            </div>
            <div className="bg-white shadow-lg rounded-xl overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-indigo-600 text-white">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Perfil</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider hidden sm:table-cell">Descripción</th>
                            <th scope="col" className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">Estatus</th>
                            <th scope="col" className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider">Acciones</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {profiles.map((profile) => (
                            <tr key={profile.id} className="hover:bg-indigo-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{profile.name}</div>
                                </td>
                                <td className="px-6 py-4 text-sm text-gray-500 hidden sm:table-cell">
                                    {profile.description}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-center">
                                    <StatusBadge status={profile.status} />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button 
                                        onClick={() => onShowDetails({ type: 'profile', id: profile.id })}
                                        className="px-3 py-1 bg-indigo-600 text-white text-xs font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-75">
                                        Ver Permisos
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

export default ProfilesTab;
