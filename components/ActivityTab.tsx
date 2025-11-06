
import React, { useState, useMemo, useEffect } from 'react';
import { User, ActivityLog, ModalData } from '../types';

interface ActivityTabProps {
    users: User[];
    activityLog: ActivityLog[];
    onShowNotification: (data: ModalData) => void;
}

const ActivityTab: React.FC<ActivityTabProps> = ({ users, activityLog, onShowNotification }) => {
    const [userFilter, setUserFilter] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    const filteredActivity = useMemo(() => {
        return activityLog.filter(log => {
            const userMatch = !userFilter || log.userId === parseInt(userFilter);
            
            const logDate = new Date(log.timestamp);

            const startDateMatch = !startDate || logDate >= new Date(startDate + 'T00:00:00');
            const endDateMatch = !endDate || logDate <= new Date(endDate + 'T23:59:59');

            return userMatch && startDateMatch && endDateMatch;
        });
    }, [activityLog, userFilter, startDate, endDate]);

    const clearFilters = () => {
        setUserFilter('');
        setStartDate('');
        setEndDate('');
    };

    const handleExport = () => {
        onShowNotification({ type: 'export-success', count: filteredActivity.length });
    };

    const getResultBadgeClass = (result: ActivityLog['result']) => {
        if (result.includes('Éxito')) return 'bg-green-100 text-green-800';
        if (result.includes('Denegado') || result.includes('Error')) return 'bg-red-100 text-red-800';
        if (result.includes('Pendiente')) return 'bg-yellow-100 text-yellow-800';
        return 'bg-gray-100 text-gray-800';
    };

    const sortedUsers = useMemo(() => [...users].sort((a, b) => a.name.localeCompare(b.name)), [users]);

    return (
        <div className="animate-fade-in">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Registro de Accesos al Sistema</h2>
            
            <div className="bg-white p-4 rounded-xl shadow-lg mb-6 flex flex-col md:flex-row md:items-end gap-4">
                <div className="flex-1 min-w-0">
                    <label htmlFor="user-filter" className="block text-sm font-medium text-gray-700 mb-1">Filtrar por Usuario</label>
                    <select id="user-filter" value={userFilter} onChange={e => setUserFilter(e.target.value)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm rounded-md shadow-sm">
                        <option value="">-- Todos los Usuarios --</option>
                        {sortedUsers.map(user => (
                            <option key={user.id} value={user.id}>{user.name}</option>
                        ))}
                    </select>
                </div>
                 <div className="flex-1 min-w-0">
                    <label htmlFor="start-date-filter" className="block text-sm font-medium text-gray-700 mb-1">Fecha de Inicio</label>
                    <input type="date" id="start-date-filter" value={startDate} onChange={e => setStartDate(e.target.value)} className="mt-1 block w-full pl-3 pr-4 py-2 text-base border-gray-300 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm rounded-md shadow-sm" />
                </div>
                <div className="flex-1 min-w-0">
                    <label htmlFor="end-date-filter" className="block text-sm font-medium text-gray-700 mb-1">Fecha de Fin</label>
                    <input type="date" id="end-date-filter" value={endDate} onChange={e => setEndDate(e.target.value)} className="mt-1 block w-full pl-3 pr-4 py-2 text-base border-gray-300 focus:outline-none focus:ring-purple-500 focus:border-purple-500 sm:text-sm rounded-md shadow-sm" />
                </div>
                <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto pt-2 md:pt-0">
                    <button onClick={clearFilters} className="px-4 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg shadow-md hover:bg-gray-300 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400">
                        Limpiar
                    </button>
                    <button onClick={handleExport} className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 transition-colors focus:outline-none focus:ring-2 focus:ring-green-500">
                        Descargar
                    </button>
                </div>
            </div>

            <div className="bg-white shadow-lg rounded-xl overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-purple-600 text-white">
                        <tr>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Usuario</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Fecha y Hora</th>
                            <th scope="col" className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Acción / Evento</th>
                            <th scope="col" className="px-6 py-3 text-center text-xs font-medium uppercase tracking-wider">Resultado</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-100">
                        {filteredActivity.length > 0 ? filteredActivity.map((log, index) => {
                            const user = users.find(u => u.id === log.userId);
                            return (
                                <tr key={`${log.userId}-${index}`} className="hover:bg-purple-50 transition-colors">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{user?.name || `ID Usuario ${log.userId}`}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{log.timestamp}</td>
                                    <td className="px-6 py-4 text-sm text-gray-500">{log.action}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-center">
                                        <span className={`inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium ${getResultBadgeClass(log.result)}`}>
                                            {log.result}
                                        </span>
                                    </td>
                                </tr>
                            );
                        }) : (
                            <tr>
                                <td colSpan={4} className="px-6 py-12 text-center text-gray-500 text-lg font-medium">
                                    No se encontraron registros de actividad con los filtros aplicados.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ActivityTab;
