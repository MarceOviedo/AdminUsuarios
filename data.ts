
import { Profile, User, ActivityLog } from './types';

export const profilesData: Profile[] = [
    {
        id: 'admin',
        name: 'Administrador del Sistema',
        description: 'Control total sobre la configuración y mantenimiento del sistema.',
        status: 'Activo',
        permissions: {
            'Crear Factura': 'Sí',
            'Editar Factura': 'Sí',
            'Anular/Eliminar Factura': 'Sí',
            'Consulta de Reportes': 'Sí',
            'Administrar Usuarios': 'Sí'
        }
    },
    {
        id: 'facturador',
        name: 'Facturador / Creador de Facturas',
        description: 'Usuario que realiza la operación diaria de generar documentos.',
        status: 'Activo',
        permissions: {
            'Crear Factura': 'Sí',
            'Editar Factura': 'Sí (Solo pendientes)',
            'Anular/Eliminar Factura': 'Sí (Solo propias)',
            'Consulta de Reportes': 'No',
            'Administrar Usuarios': 'No'
        }
    },
    {
        id: 'lider',
        name: 'Líder de Área',
        description: 'Supervisa las operaciones, con permisos de corrección y acceso gerencial.',
        status: 'Activo',
        permissions: {
            'Crear Factura': 'Sí',
            'Editar Factura': 'Sí',
            'Anular/Eliminar Factura': 'Sí (Aprobación requerida)',
            'Consulta de Reportes': 'Sí',
            'Administrar Usuarios': 'No'
        }
    },
    {
        id: 'consulta',
        name: 'Consulta',
        description: 'Se centra en la extracción y análisis de datos transaccionales.',
        status: 'Activo',
        permissions: {
            'Crear Factura': 'No',
            'Editar Factura': 'No',
            'Anular/Eliminar Factura': 'No',
            'Consulta de Reportes': 'Sí',
            'Administrar Usuarios': 'No'
        }
    },
    {
        id: 'auditor',
        name: 'Auditor',
        description: 'Perfil de solo lectura, enfocado en la revisión del cumplimiento y la verificación.',
        status: 'Activo',
        permissions: {
            'Crear Factura': 'No',
            'Editar Factura': 'No',
            'Anular/Eliminar Factura': 'No',
            'Consulta de Reportes': 'Sí',
            'Administrar Usuarios': 'No'
        }
    }
];

export const usersData: User[] = [
    { id: 1, name: 'Ana Rodríguez', email: 'ana.rodriguez@empresa.com', status: 'Activo', profileId: 'admin', joinDate: '2023-01-15' },
    { id: 2, name: 'Carlos López', email: 'carlos.lopez@empresa.com', status: 'Activo', profileId: 'facturador', joinDate: '2023-03-20' },
    { id: 3, name: 'Elena García', email: 'elena.garcia@empresa.com', status: 'Inactivo', profileId: 'lider', joinDate: '2022-11-01' },
    { id: 4, name: 'Javier Pérez', email: 'javier.perez@empresa.com', status: 'Activo', profileId: 'consulta', joinDate: '2024-05-10' },
    { id: 5, name: 'Marta Díaz', email: 'marta.diaz@empresa.com', status: 'Activo', profileId: 'auditor', joinDate: '2023-08-25' },
    { id: 6, name: 'Ricardo Soto', email: 'ricardo.soto@empresa.com', status: 'Inactivo', profileId: 'facturador', joinDate: '2024-01-05' },
    { id: 7, name: 'Sofía Vargas', email: 'sofia.vargas@empresa.com', status: 'Activo', profileId: 'lider', joinDate: '2022-10-18' },
    { id: 8, name: 'David Torres', email: 'david.torres@empresa.com', status: 'Activo', profileId: 'consulta', joinDate: '2024-06-01' },
    { id: 9, name: 'Isabel Ruiz', email: 'isabel.ruiz@empresa.com', status: 'Activo', profileId: 'facturador', joinDate: '2023-07-12' },
    { id: 10, name: 'Pedro Jiménez', email: 'pedro.jimenez@empresa.com', status: 'Inactivo', profileId: 'admin', joinDate: '2022-09-01' },
];

export const activityLogData: ActivityLog[] = [
    { userId: 1, action: 'Inicio de Sesión', timestamp: '2025-11-06 13:45:00', result: 'Éxito' },
    { userId: 2, action: 'Crear Factura #1023', timestamp: '2025-11-06 13:50:12', result: 'Éxito' },
    { userId: 4, action: 'Consulta de Reporte de Ventas', timestamp: '2025-11-06 14:01:45', result: 'Éxito' },
    { userId: 3, action: 'Intento de Edición de Factura #990', timestamp: '2025-11-05 14:05:01', result: 'Denegado' },
    { userId: 7, action: 'Anulación de Factura #1015', timestamp: '2025-11-05 14:10:22', result: 'Aprobación Pendiente' },
    { userId: 1, action: 'Administración de Parámetros', timestamp: '2025-11-04 14:15:30', result: 'Éxito' },
    { userId: 5, action: 'Revisión de Cumplimiento (Trimestre Q3)', timestamp: '2025-11-04 14:20:05', result: 'Éxito' },
    { userId: 9, action: 'Intento de Inicio de Sesión', timestamp: '2025-11-03 14:22:18', result: 'Error (Password)' },
    { userId: 2, action: 'Crear Factura Recurrente', timestamp: '2025-11-03 14:25:40', result: 'Éxito' },
    { userId: 10, action: 'Intento de Reactivación de Cuenta', timestamp: '2025-11-02 14:30:11', result: 'Denegado (Inactivo)' },
];
