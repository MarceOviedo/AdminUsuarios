
import React from 'react';
import { Tab } from '../types';

interface TabsProps {
    activeTab: Tab;
    setActiveTab: (tab: Tab) => void;
}

const Tabs: React.FC<TabsProps> = ({ activeTab, setActiveTab }) => {
    const tabItems = [
        { id: Tab.Profiles, label: 'Perfiles y Permisos' },
        { id: Tab.Users, label: 'Usuarios del Sistema' },
        { id: Tab.Activity, label: 'Actividad' },
    ];

    const getTabClass = (tabId: Tab) => {
        const baseClass = "px-6 py-3 text-sm font-medium transition-colors border-b-2 focus:outline-none";
        if (activeTab === tabId) {
            return `${baseClass} border-indigo-600 text-indigo-600 bg-white`;
        }
        return `${baseClass} border-transparent text-gray-500 hover:border-indigo-400 hover:text-indigo-500`;
    };

    return (
        <div className="flex border-b border-gray-200 mb-6 bg-white rounded-t-xl shadow-md overflow-x-auto">
            {tabItems.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={getTabClass(tab.id)}
                >
                    {tab.label}
                </button>
            ))}
        </div>
    );
};

export default Tabs;
