
import React, { useState, useCallback } from 'react';
import { profilesData as initialProfiles, usersData as initialUsers, activityLogData } from './data';
import { Profile, User, ActivityLog, Tab, ModalData } from './types';

import Header from './components/Header';
import Tabs from './components/Tabs';
import ProfilesTab from './components/ProfilesTab';
import UsersTab from './components/UsersTab';
import ActivityTab from './components/ActivityTab';
import PermissionsModal from './components/PermissionsModal';

const App: React.FC = () => {
    const [activeTab, setActiveTab] = useState<Tab>(Tab.Profiles);
    const [profiles, setProfiles] = useState<Profile[]>(initialProfiles);
    const [users, setUsers] = useState<User[]>(initialUsers);
    const [modalData, setModalData] = useState<ModalData | null>(null);

    const handleOpenModal = useCallback((data: ModalData) => {
        setModalData(data);
    }, []);

    const handleCloseModal = useCallback(() => {
        setModalData(null);
    }, []);

    const handleToggleUserStatus = useCallback((userId: number) => {
        setUsers(currentUsers =>
            currentUsers.map(user =>
                user.id === userId
                    ? { ...user, status: user.status === 'Activo' ? 'Inactivo' : 'Activo' }
                    : user
            )
        );
        // After changing status, update modal to reflect the change
        const updatedUser = users.find(u => u.id === userId);
        if (updatedUser) {
            setModalData({ type: 'user', id: userId });
        }
    }, [users]);
    
    const renderTabContent = () => {
        switch (activeTab) {
            case Tab.Profiles:
                return <ProfilesTab profiles={profiles} onShowDetails={handleOpenModal} onAddNew={() => handleOpenModal({type: 'new-profile'})} />;
            case Tab.Users:
                return <UsersTab users={users} profiles={profiles} onShowDetails={handleOpenModal} onAddNew={() => handleOpenModal({type: 'new-user'})} />;
            case Tab.Activity:
                return <ActivityTab users={users} activityLog={activityLogData} onShowNotification={handleOpenModal} />;
            default:
                return null;
        }
    };

    return (
        <div className="p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                <Header />
                <Tabs activeTab={activeTab} setActiveTab={setActiveTab} />
                <main>{renderTabContent()}</main>
            </div>
            <PermissionsModal
                modalData={modalData}
                users={users}
                profiles={profiles}
                onClose={handleCloseModal}
                onToggleUserStatus={handleToggleUserStatus}
            />
        </div>
    );
};

export default App;
