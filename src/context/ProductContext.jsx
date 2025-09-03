import { createContext, useContext, useEffect, useState } from "react";

import { AuthContext } from '../context/AuthContext';
import axios from 'axios';

export const ProductContext = createContext();

const BASE_URL = 'http://localhost:3000/api/products';

export const ProductProvider = ({ children }) => {
    const { user } = useContext(AuthContext); // Get user and token
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const getProducts = async () => {
        setLoading(true);
        try {
            const token = user?.token;
            const { data: responseData } = await axios.get(BASE_URL, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log("Respuesta productos:", responseData);
            setProducts(Array.isArray(responseData.data) ? responseData.data : []);
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    const addProduct = async (newProduct) => {
        setLoading(true);
        try {
            const token = user?.token;
            const { data: responseData } = await axios.post(BASE_URL, newProduct, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            const created = Array.isArray(responseData.data) ? responseData.data[0] : responseData.data || responseData;
            setProducts(prev => Array.isArray(prev) ? [...prev, created] : [created]);
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    const editProduct = async (id, updated) => {
        setLoading(true);
        try {
            const token = user?.token;
            await axios.put(`${BASE_URL}/${id}`, updated, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setProducts(prev =>
                prev.map(u => (u.id === id ? { ...updated, id: id } : u)));
        } catch (e) {
            setError(e.message);
        } finally {
            setLoading(false);
        }
    };

    const deleteProduct = async (id) => {
        try {
            const token = user?.token;
            await axios.delete(`${BASE_URL}/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            setProducts(prev => prev.filter(u => u.id !== id));
        } catch (e) {
            setError(e.message);
        }
    };

    useEffect(() => {
        getProducts();
    }, [user]);

    return (
        <ProductContext.Provider
            value={{
                products,
                loading,
                error,
                getProducts,
                addProduct,
                editProduct,
                deleteProduct
            }}
        >
            {children}
        </ProductContext.Provider>
    );
};

export const useProductContext = () => {
    return useContext(ProductContext);
};
