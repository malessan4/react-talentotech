import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Modal } from "../components/Modal/Modal";

//contexto
const CartContext = createContext();

//custom hook
export const useCart = () => {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart debe usarse dentro de un CartProvider");
    }
    return context;
};

//proveedor
export const CartProvider = ({ children }) => {
    const navigate = useNavigate();
    const [cart, setCart] = useState([]);
    const [modal, setModal] = useState(null);

    const closeModal = () => setModal(null);

    // verifica si hay algun item existente en el carrito
    const isInCart = (item) => {
        const inCart = cart.some((element) => element.id === item.id);
        return inCart;
    };

    // agrega item al carrito
    const addItem = (item) => {
        if (isInCart(item)) {
            setModal({
                title: "Producto ya en el carrito",
                message: `"${item.name}" ya está agregado en tu carrito.`,
                confirmText: "Entendido",
                confirmClass: "bg-primary",
                onConfirm: closeModal,
            });
            return;
        }
        setCart([...cart, item]);
        setModal({
            title: "Producto agregado",
            message: `"${item.name}" fue agregado al carrito.`,
            confirmText: "Aceptar",
            confirmClass: "bg-success primary",
            onConfirm: closeModal,
        });
    };

    //Eliminar del carrito
    const removeItem = (id) => {
        const updateCart = cart.filter((element) => element.id !== id);
        setCart(updateCart);
        setModal({
            title: "Producto eliminado",
            message: "El producto fue eliminado del carrito.",
            confirmText: "Aceptar",
            confirmClass: "bg-primary",
            onConfirm: closeModal,
        });
    };

    //Vacia el carrito
    const cleanCart = () => {
        setCart([]);
    };

    //Total de items en carrito (sin quantity)
    const getTotalItems = () => {
        return cart.length;
    };

    //Total a pagar
    const getCartTotal = () => {
        return cart.reduce((acc, element) => acc + element.price, 0);
    };

    //Checkout
    const checkout = () => {
        cleanCart();
        setModal({
            title: "¡Compra realizada con éxito!",
            message: "Gracias por tu compra. Te redirigimos a la tienda.",
            confirmText: "Volver a la tienda",
            confirmClass: "bg-success primary",
            onConfirm: () => {
                closeModal();
                navigate("/");
            },
        });
    };

    const values = {
        cart, addItem, cleanCart, removeItem, getCartTotal, getTotalItems, checkout,
    };

    return (
        <CartContext.Provider value={values}>
            {children}
            <Modal
                isOpen={Boolean(modal)}
                title={modal?.title}
                message={modal?.message}
                confirmText={modal?.confirmText}
                confirmClass={modal?.confirmClass}
                onConfirm={modal?.onConfirm}
            />
        </CartContext.Provider>
    );
};
