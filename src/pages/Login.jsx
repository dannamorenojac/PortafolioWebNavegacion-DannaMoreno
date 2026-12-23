import { useState } from "react";
import { Link } from "react-router";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login:", { email, password });
  };

  return (
    <section className="auth__page">
      <div className="auth__card">
        <h1 className="auth__title">Iniciar sesión</h1>
        <p className="auth__subtitle">Bienvenida de nuevo a tu portafolio.</p>

        <form className="auth__form" onSubmit={handleSubmit}>
          <label className="auth__label" htmlFor="login-email">
            Correo electrónico
          </label>
          <input
            id="login-email"
            type="email"
            className="auth__input"
            placeholder="danna.moreno@epn.edu.ec"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label className="auth__label" htmlFor="login-password">
            Contraseña
          </label>
          <input
            id="login-password"
            type="password"
            className="auth__input"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="auth__btn">
            Entrar
          </button>
        </form>

        <p className="auth__footer">
          ¿No tienes cuenta?{" "}
          <Link to="/register" className="auth__link">
            Regístrate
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

export default Login;
