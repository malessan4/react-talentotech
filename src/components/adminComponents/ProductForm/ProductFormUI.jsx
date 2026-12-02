import { Link } from "react-router-dom";

export const ProductFormUI = ({ product, errors, loading, isEdit, onChange, onFileChange, onSubmit }) => {
    return (
        <section>
            <form className="product-form" onSubmit={onSubmit}>
                <Link to="/admin/dashboard" className="product-form-back">
                    ← Volver al panel
                </Link>
                <h2>{isEdit ? "Modificar producto" : "Agregar nuevo producto"}</h2>

                <div>
                    <label>Nombre</label>
                    <input
                        type="text"
                        name="name"
                        value={product.name}
                        onChange={onChange}
                    />
                    {errors.name && <p className="error">{errors.name}</p>}
                </div>

                <div>
                    <label>Precio</label>
                    <input
                        type="number"
                        name="price"
                        value={product.price}
                        onChange={onChange}
                        min="0"
                    />
                    {errors.price && <p className="error">{errors.price}</p>}
                </div>

                <div>
                    <label>Categoría</label>
                    <input
                        type="text"
                        name="category"
                        value={product.category}
                        onChange={onChange}
                    />
                    {errors.category && <p className="error">{errors.category}</p>}
                </div>

                <div>
                    <label>Descripción</label>
                    <textarea
                        name="description"
                        value={product.description}
                        onChange={onChange}
                    />
                    {errors.description && <p className="error">{errors.description}</p>}
                </div>

                <div>
                    <label>Imagen:</label>
                    {isEdit && product.image && (
                        <img
                            src={product.image}
                            alt={product.name}
                            className="product-form-preview"
                        />
                    )}
                    <input type="file" accept="image/*" onChange={onFileChange} />
                    {errors.file && <p className="error">{errors.file}</p>}
                </div>

                <button className="btn bg-primary" type="submit" disabled={loading}>
                    {loading ? "Guardando..." : isEdit ? "Guardar cambios" : "Guardar"}
                </button>

                {errors.general && <p className="error">{errors.general}</p>}
            </form>
        </section>
    );
};
