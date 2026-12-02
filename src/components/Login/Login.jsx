import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Login.css";
import { useState } from "react";

export const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await login(formData.email, formData.password);
            navigate("/admin", { replace: true });
        } catch (err) {
            console.error("Error al iniciar sesión:", err);
            setError("Email o contraseña incorrectos");
        }
    };

    return (
        <section className="login-page">
            <form onSubmit={handleSubmit} className="login-form">
                <h2>Iniciar sesión</h2>

                <div className="form-group">
                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Correo electrónico"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        placeholder="Contraseña"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                {error && <p className="login-error">{error}</p>}

                <button className="btn bg-primary" type="submit">
                    Ingresar
                </button>

                <Link to="/" className="login-back">
                    ← Volver a la tienda
                </Link>
            </form>
        </section>
    );
};
