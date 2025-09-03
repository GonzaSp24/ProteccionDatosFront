import { createContext, useEffect, useState } from "react";

import axios from "axios";
import { useNavigate } from "react-router-dom";

function parseJwt(token) {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );
        return JSON.parse(jsonPayload);
    } catch (e) {
        console.error("Token inválido:", e);
        return null;
    }
}

export const AuthContext = createContext()

export const AuthProvider = ({children}) =>{
    const [user,setUser] = useState(null)
    const navigate = useNavigate()

    useEffect(() => {
        const token = localStorage.getItem('token')
        if (token) {
            const payload = parseJwt(token)
            if (payload) setUser({ ...payload, token })
        }
    }, [])

    const login = async (credentials)=>{
        try {
            // URL corregida para que coincida con el backend
            const response = await axios.post('http://localhost:3000/api/auth/login', credentials)
            const token = response.data.token 
            localStorage.setItem('token', token)
            const payload = parseJwt(token)
            if (payload) setUser({ ...payload, token })     
            navigate('/')
        } catch (error) {
            alert("Hubo error al iniciar sesion")
        }
    }

    const register = async (userData) =>{
        try {
            // URL corregida para que coincida con el backend
            const response = await axios.post('http://localhost:3000/api/auth/register', userData)
            if(response.status === 201){
                alert("Usuario creado exitosamente")
                navigate('/inicio-sesion')
            }else{
                alert(response.message)
            }
        } catch (error) {
            alert("Hubo un error al registrar el usuario")
        }
    }

    const logout = () =>{
        setUser(null)
        localStorage.removeItem('token')
        navigate('/inicio-sesion')
    }

    return(
        <AuthContext.Provider value={{user, setUser, register, login, logout}}>
            {children}
        </AuthContext.Provider>
    )
}
