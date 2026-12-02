import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { Modal } from "../Modal/Modal";

export const CartSummary = () => {
    const { getCartTotal, getTotalItems, checkout } = useCart();
    const [showModal, setShowModal] = useState(false);

    const total = getCartTotal();
    const totalItems = getTotalItems();

    const handleConfirmCheckout = () => {
        setShowModal(false);
        checkout();
    };

    return (
        <>
            <aside className="cart-summary">
                <h2>Resumen de compra</h2>
                <div className="cart-summary-row">
                    <span>Productos ({totalItems})</span>
                    <span>${total.toLocaleString("es-AR")}</span>
                </div>
                <div className="cart-summary-total">
                    <span>Total a pagar</span>
                    <span className="cart-total-amount">${total.toLocaleString("es-AR")}</span>
                </div>
                <button
                    type="button"
                    className="btn bg-success primary"
                    onClick={() => setShowModal(true)}
                >
                    Finalizar Compra
                </button>
            </aside>

            <Modal
                isOpen={showModal}
                title="Confirmar compra"
                message={`¿Confirmás la compra de ${totalItems} ${totalItems === 1 ? "producto" : "productos"} por $${total.toLocaleString("es-AR")}?`}
                confirmText="Confirmar compra"
                confirmClass="bg-success primary"
                onConfirm={handleConfirmCheckout}
                onCancel={() => setShowModal(false)}
            />
        </>
    );
};