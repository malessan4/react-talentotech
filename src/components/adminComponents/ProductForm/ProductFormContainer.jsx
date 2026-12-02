import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ProductFormUI } from "./ProductFormUI";
import { validateProduct } from "../../../utils/validateProducts";
import { uploadImage } from "../../../services/uploadImage";
import { createProduct, getProductById, updateProduct } from "../../../services/productsService";
import { Modal } from "../../Modal/Modal";
import "./ProductFormContainer.css";

export const ProductFormContainer = () => {
    const { id } = useParams();
    const isEdit = Boolean(id);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [file, setFile] = useState(null);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [product, setProduct] = useState({
        name: "",
        price: "",
        category: "",
        description: "",
        image: "",
    });

    useEffect(() => {
        if (!id) return;

        getProductById(id)
            .then((data) => {
                if (data) {
                    setProduct({
                        name: data.name || "",
                        price: data.price ?? "",
                        category: data.category || "",
                        description: data.description || "",
                        image: data.image || "",
                    });
                } else {
                    setErrors({ general: "Producto no encontrado" });
                }
            })
            .catch((error) => setErrors({ general: error.message }));
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProduct({ ...product, [name]: value });
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0] || null;
        setFile(selectedFile);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        // modificamos los estados para el "loading mientras se procesa"
        setErrors({});
        setLoading(true);

        // validamos inputs
        const newErrors = validateProduct({ ...product, file });
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setLoading(false);
            return;
        }

        try {
            // subimos la imagen solo si se seleccionó un archivo nuevo
            const imageUrl = file ? await uploadImage(file) : product.image;

            // armamos el producto
            const productData = {
                name: product.name.trim(),
                price: Number(product.price),
                category: product.category.trim().toLowerCase(),
                description: product.description.trim(),
                image: imageUrl,
            };

            if (isEdit) {
                await updateProduct(id, productData);
                setShowSuccessModal(true);
            } else {
                const newId = await createProduct(productData);
                setProduct({ name: "", price: "", category: "", description: "", image: "" });
                setFile(null);
                navigate(`/admin/product/success/${newId}`, { replace: true });
            }
        } catch (error) {
            setErrors({ general: error.message });
        } finally {
            setLoading(false);
        }
    };

    const handleCloseSuccessModal = () => {
        setShowSuccessModal(false);
        navigate("/admin/dashboard", { replace: true });
    };

    return (
        <>
            <ProductFormUI
                product={product}
                errors={errors}
                loading={loading}
                isEdit={isEdit}
                onChange={handleChange}
                onFileChange={handleFileChange}
                onSubmit={handleSubmit}
            />
            <Modal
                isOpen={showSuccessModal}
                title="Producto actualizado"
                message="Los cambios del producto se guardaron con éxito."
                confirmText="Volver al panel"
                confirmClass="bg-success primary"
                onConfirm={handleCloseSuccessModal}
            />
        </>
    );
};
