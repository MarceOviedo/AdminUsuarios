
import React from 'react';

interface StatusBadgeProps {
    status: 'Activo' | 'Inactivo';
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
    const baseClass = "inline-flex items-center px-3 py-0.5 rounded-full text-xs font-medium";
    const statusClass = status === 'Activo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';

    return (
        <span className={`${baseClass} ${statusClass}`}>
            {status}
        </span>
    );
};

export default StatusBadge;
