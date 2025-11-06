import React, { useMemo } from 'react';
import { ModalData, User, Profile } from '../types';
import StatusBadge from './common/StatusBadge';
import { CloseIcon, CheckIcon, BuildIcon } from './Icons';

interface PermissionsModalProps {
    modalData: ModalData | null;
    users: User[];
    profiles: Profile[];
    onClose: () => void;
    onToggleUserStatus: (userId: number) => void;
}

const PermissionsModal: React.FC<PermissionsModalProps> = ({ modalData, users, profiles, onClose, onToggleUserStatus }) => {
    const { user, profile } = useMemo(() => {
        if (!modalData) return { user: null, profile: null };

        if (modalData.type === 'user') {
            const foundUser = users.find(u => u.id === modalData.id);
            if (!foundUser) return { user: null, profile: null };
            const foundProfile = profiles.find(p => p.id === foundUser.profileId);
            return { user: foundUser, profile: foundProfile || null };
        }
        
        if (modalData.type === 'profile') {
            const foundProfile = profiles.find(p => p.id === modalData.id);
            return { user: null, profile: foundProfile || null };
        }

        return { user: null, profile: null };
    }, [modalData, users, profiles]);
    
    if (!modalData) return null;

    const renderTitle = () => {
        switch (modalData.type) {
            case 'user': return `Detalle de Usuario: ${user?.name}`;
            case 'profile': return `Permisos: ${profile?.name}`;
            case 'new-user': return 'Crear Nuevo Usuario';
            case 'new-profile': return 'Crear Nuevo Perfil';
            case 'export-success': return 'Exportación Exitosa';
            default: return 'Detalles';
        }
    };

    const renderContent = () => {
        if (modalData.type === 'new-user' || modalData.type === 'new-profile') {
            const entity = modalData.type === 'new-user' ? 'usuario' : 'perfil';
            return (
                <div className="text-center py-6">
                    <BuildIcon className="w-12 h-12 mx-auto text-indigo-500 mb-4" />
                    <p className="text-lg font-medium text-gray-700">Formulario de creación de {entity} listo!</p>
                    <p className="text-sm text-gray-500 mt-2">En una aplicación real, aquí se mostraría un formulario para registrar los datos del nuevo {entity}.</p>
                </div>
            );
        }

        if (modalData.type === 'export-success') {
            return (
                 <div className="text-center py-6">
                    <CheckIcon className="w-12 h-12 mx-auto text-green-500 mb-4" />
                    <p className="text-lg font-medium text-gray-700">Descarga simulada de {modalData.count} registros completada.</p>
                    <p className="text-sm text-gray-500 mt-2">La información actual ha sido procesada para su exportación.</p>
                </div>
            );
        }

        if (!profile) return <p className="text-center py-6 text-gray-500">No se encontraron datos.</p>;

        return (
            <div className="mt-4 max-h-[50vh] overflow-y-auto">
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Permisos del Perfil</h3>
                <table className="min-w-full divide-y divide-gray-200 border rounded-lg">
                    <tbody className="bg-white divide-y divide-gray-100">
                        {Object.entries(profile.permissions).map(([permission, access]) => {
                            // FIX: Explicitly cast `access` to string as TypeScript was inferring it as `unknown`.
                            const isAllowed = (access as string).toLowerCase().includes('sí');
                            const badgeClass = isAllowed ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
                            const icon = isAllowed ? '✅' : '❌';

                            return (
                                <tr key={permission}>
                                    <td className="px-4 py-3 text-gray-700 font-medium">{permission}</td>
                                    <td className="px-4 py-3 whitespace-nowrap text-right">
                                        <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium ${badgeClass}`}>
                                            {icon} {access}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        );
    };

    return (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex z-50 items-center justify-center p-4 transition-opacity duration-300" onClick={onClose}>
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg transform transition-all" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center p-6 pb-3 border-b border-gray-200">
                    <h2 className="text-2xl font-bold text-indigo-700">{renderTitle()}</h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600 focus:outline-none p-1 rounded-full hover:bg-gray-100 transition-colors">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>
                
                <div className="p-6">
                    {user && (
                        <div className="mb-4 pt-0 border-b pb-4 border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">Información del Usuario</h3>
                            <div className="grid grid-cols-2 gap-y-1 gap-x-4 text-sm bg-gray-50 p-3 rounded-lg border">
                                <p className="font-medium text-gray-700">Email:</p>
                                <p className="text-gray-600 break-all">{user.email}</p>
                                <p className="font-medium text-gray-700">Perfil Asignado:</p>
                                <p className="text-indigo-600 font-medium">{profile?.name}</p>
                                <p className="font-medium text-gray-700">Fecha de Alta:</p>
                                <p className="text-gray-600">{user.joinDate}</p>
                                <p className="font-medium text-gray-700">Estatus Actual:</p>
                                <StatusBadge status={user.status} />
                            </div>
                        </div>
                    )}
                    
                    {renderContent()}

                    <div className="mt-6 flex justify-between items-center border-t pt-4">
                        {user ? (
                            <button
                                onClick={() => onToggleUserStatus(user.id)}
                                className={`px-4 py-2 text-white font-semibold rounded-lg shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-opacity-75 ${
                                    user.status === 'Activo'
                                        ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500'
                                        : 'bg-green-600 hover:bg-green-700 focus:ring-green-500'
                                }`}
                            >
                                {user.status === 'Activo' ? 'Dar de Baja Usuario' : 'Reactivar Usuario'}
                            </button>
                        ) : <div />}
                        <button onClick={onClose} className="ml-auto px-5 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500">
                            Cerrar
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PermissionsModal;