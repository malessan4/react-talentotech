import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { deleteProduct, getProducts } from "../../../services/productsService";
import { Modal } from "../../Modal/Modal";
import "./Dashboard.css";

export const Dashboard = () => {
    const { logout } = useAuth();
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [productToDelete, setProductToDelete] = useState(null);

    useEffect(() => {
        getProducts()
            .then((data) => setProducts(data))
            .catch((err) => setError(err.message))
            .finally(() => setLoading(false));
    }, []);

    const handleConfirmDelete = async () => {
        if (!productToDelete) return;

        try {
            await deleteProduct(productToDelete.id);
            setProducts((prev) => prev.filter((item) => item.id !== productToDelete.id));
            setProductToDelete(null);
        } catch (err) {
            setError(`Error al eliminar el producto: ${err.message}`);
            setProductToDelete(null);
        }
    };

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h2>Panel de administración</h2>
                <div className="header-actions">
                    <Link className="btn btn-secondary" to="/">
                        Volver a la tienda
                    </Link>
                    <button className="btn bg-delete primary" onClick={logout}>
                        Cerrar sesión
                    </button>
                </div>
            </div>

            <section className="dashboard-products">
                <div className="dashboard-products-header">
                    <h3>Productos cargados ({products.length})</h3>
                    <Link to="/admin/products/new" className="btn bg-primary">
                        ➕ Cargar producto
                    </Link>
                </div>

                {loading ? (
                    <p className="dashboard-status">Cargando productos...</p>
                ) : error ? (
                    <p className="dashboard-status dashboard-error">{error}</p>
                ) : !products.length ? (
                    <p className="dashboard-status">No hay productos cargados.</p>
                ) : (
                    <div className="dashboard-products-list">
                        {products.map((product) => (
                            <article className="dashboard-product-row" key={product.id}>
                                <div className="dashboard-product-info">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="dashboard-product-thumb"
                                    />
                                    <div className="dashboard-product-meta">
                                        {product.category && (
                                            <span className="dashboard-product-category">
                                                {product.category}
                                            </span>
                                        )}
                                        <h4>{product.name}</h4>
                                        <p className="dashboard-product-price">
                                            ${Number(product.price).toLocaleString("es-AR")}
                                        </p>
                                    </div>
                                </div>

                                <div className="dashboard-product-actions">
                                    <Link
                                        to={`/admin/products/edit/${product.id}`}
                                        className="btn btn-secondary"
                                    >
                                        ✏ Modificar
                                    </Link>
                                    <button
                                        type="button"
                                        className="btn bg-delete primary"
                                        onClick={() => setProductToDelete(product)}
                                    >
                                        🗑 Eliminar
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </section>

            <section className="dashboard-help">
                <h3>Ayuda</h3>
                <p>Desde este panel podés cargar, modificar o eliminar los productos de la tienda.</p>
            </section>

            <Modal
                isOpen={Boolean(productToDelete)}
                title="Eliminar producto"
                message={
                    productToDelete
                        ? `¿Seguro que querés eliminar "${productToDelete.name}"? Esta acción no se puede deshacer.`
                        : ""
                }
                confirmText="Eliminar"
                confirmClass="bg-delete primary"
                onConfirm={handleConfirmDelete}
                onCancel={() => setProductToDelete(null)}
            />
        </div>
    );
};
