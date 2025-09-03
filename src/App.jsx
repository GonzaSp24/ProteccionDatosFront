import './App.css';
import 'primereact/resources/themes/lara-dark-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

import { AuthContext, AuthProvider } from './context/AuthContext';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import HomeView from './layouts/home/HomeView';
import LoginForm from './layouts/auth/LoginForm';
import Navbar from './components/Navbar';
import { ProductProvider } from './context/ProductContext';
import ProductRoutes from './layouts/products/index';
import RegisterForm from './layouts/auth/RegisterForm';
import { UserProvider } from './context/UserContext';
import UserRoutes from './layouts/users/index';
import { useContext } from 'react';

const PrivateRoute = ({ children }) => {
    const { user } = useContext(AuthContext);
    return user ? children : <Navigate to="/inicio-sesion" />;
};

function App() {
  return (
    <Router>
        <AuthProvider>
            <Navbar />
            <Routes>
                <Route path='/' element={<HomeView />} />
                <Route path='/inicio-sesion' element={<LoginForm />} />
                <Route path='/registro' element={<RegisterForm />} />
                <Route
                    path="/productos/*"
                    element={
                        <PrivateRoute>
                            <ProductProvider>
                                <ProductRoutes />
                            </ProductProvider>
                        </PrivateRoute>
                    }
                />
                <Route
                    path="/usuarios/*"
                    element={
                        <PrivateRoute>
                            <UserProvider>
                                <UserRoutes />
                            </UserProvider>
                        </PrivateRoute>
                    }
                />
            </Routes>
        </AuthProvider>
    </Router>
  );
}

export default App;
