import { useState } from "react";
import { Link } from "react-router";
import "./Login.css";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register:", { name, email, password });
  };

  return (
    <section className="auth__page">
      <div className="auth__card">
        <h1 className="auth__title">Crear cuenta</h1>
        <p className="auth__subtitle">Regístrate para continuar.</p>

        <form className="auth__form" onSubmit={handleSubmit}>
          <label className="auth__label" htmlFor="register-name">
            Nombre completo
          </label>
          <input
            id="register-name"
            type="text"
            className="auth__input"
            placeholder="Danna Moreno"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label className="auth__label" htmlFor="register-email">
            Correo electrónico
          </label>
          <input
            id="register-email"
            type="email"
            className="auth__input"
            placeholder="danna.moreno@epn.edu.ec"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label className="auth__label" htmlFor="register-password">
            Contraseña
          </label>
          <input
            id="register-password"
            type="password"
            className="auth__input"
            placeholder="Mínimo 6 caracteres"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />

          <button type="submit" className="auth__btn auth__btn--secondary">
            Registrarme
          </button>
        </form>

        <p className="auth__footer">
          ¿Ya tienes cuenta?{" "}
          <Link to="/login" className="auth__link">
            Inicia sesión
          </Link>
        </p>

        <p className="auth__footer">
          <Link to="/" className="auth__link auth__link--muted">
            Volver al inicio
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Register;
