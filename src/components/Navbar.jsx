import { AuthContext } from '../context/AuthContext';
import { Menubar } from 'primereact/menubar';
import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const menuItems = [
        { label: 'Inicio', icon: 'pi pi-home', command: () => navigate('/') },
    ];

    if (!user) {
        // Rutas para usuarios no autenticados
        menuItems.push(
            { label: 'Iniciar Sesión', icon: 'pi pi-sign-in', command: () => navigate('/inicio-sesion') },
            { label: 'Registro', icon: 'pi pi-user-plus', command: () => navigate('/registro') }
        );
    } else {
        // Rutas para usuarios autenticados
        menuItems.push(
            { label: 'Productos', icon: 'pi pi-shopping-cart', command: () => navigate('/productos') },
            { label: 'Usuarios', icon: 'pi pi-users', command: () => navigate('/usuarios') },
        );
        // Ruta exclusiva para administradores
        if (user?.user?.rol === 'admin') {
            menuItems.push({ label: 'Panel Admin', icon: 'pi pi-lock', command: () => alert('Acceso de administrador') });
        }
        // Opción para cerrar sesión
        menuItems.push({ label: 'Cerrar Sesión', icon: 'pi pi-fw pi-power-off', command: () => logout() });
    }

    return (
        <Menubar model={menuItems} start={<h3 className="p-m-2">Mi App</h3>} />
    );
};

export default Navbar;
