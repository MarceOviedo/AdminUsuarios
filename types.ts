
export interface Permissions {
    [key: string]: string;
}

export interface Profile {
    id: string;
    name: string;
    description: string;
    status: 'Activo' | 'Inactivo';
    permissions: Permissions;
}

export interface User {
    id: number;
    name: string;
    email: string;
    status: 'Activo' | 'Inactivo';
    profileId: string;
    joinDate: string;
}

export interface ActivityLog {
    userId: number;
    action: string;
    timestamp: string;
    result: 'Éxito' | 'Denegado' | 'Aprobación Pendiente' | 'Error (Password)' | 'Denegado (Inactivo)';
}

export enum Tab {
    Profiles = 'profiles',
    Users = 'users',
    Activity = 'activity',
}

export type ModalDataType = 'profile' | 'user' | 'new-profile' | 'new-user' | 'export-success';

export interface ModalData {
    type: ModalDataType;
    id?: string | number;
    count?: number; // for export notification
}
