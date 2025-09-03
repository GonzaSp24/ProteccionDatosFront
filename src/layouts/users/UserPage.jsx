import { useContext, useEffect, useState } from 'react';

import { AuthContext } from '../context/AuthContext';
import { Card } from 'primereact/card';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import axios from 'axios';

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const token = user.token;
                const response = await axios.get('http://localhost:3000/api/users', {
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                });
                setUsers(response.data);
                setLoading(false);
            } catch (err) {
                setLoading(false);
                if (err.response && err.response.status === 403) {
                    setError('Acceso denegado. Se requiere rol de administrador.');
                } else {
                    setError('Hubo un error al cargar los usuarios.');
                    console.error('Error:', err);
                }
            }
        };

        if (user) {
            fetchUsers();
        }
    }, [user]);

    if (!user || user.user.rol !== 'admin') {
        return (
            <Card title="Acceso Denegado">
                <p>No tienes permisos para ver esta página.</p>
            </Card>
        );
    }

    if (loading) {
        return <div>Cargando usuarios...</div>;
    }

    if (error) {
        return <div className="p-error">{error}</div>;
    }

    return (
        <Card title="Gestión de Usuarios (Panel Admin)">
            <DataTable value={users} responsiveLayout="scroll">
                <Column field="nombre" header="Nombre" />
                <Column field="email" header="Email" />
                <Column field="rol" header="Rol" />
                {/* Aquí iría la lógica para editar el rol */}
            </DataTable>
        </Card>
    );
};

export default UsersPage;
