import { useState } from "react";
import { iniciarSesion } from "../servicios/api";
import logoStrea from "../assets/Strea-01.svg";

function Login({ alIniciarSesion }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mostrarPassword, setMostrarPassword] = useState(false);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    async function manejarInicioSesion(evento) {
        evento.preventDefault();

        setError("");
        setCargando(true);

        try {
            const datos = await iniciarSesion({
                email: email.trim(),
                password
            });

            alIniciarSesion(datos.usuario);

        } catch (error) {
            setError(error.message);
        } finally {
            setCargando(false);
        }
    }

    return (
        <div className="pagina-login">

            <header className="cabecera-login">
                <img src={logoStrea} alt="Strea" />
            </header>

            <main className="contenedor-login">

                <form
                    className="tarjeta-login"
                    onSubmit={manejarInicioSesion}
                    aria-busy={cargando}
                >
                    <h1>Sign in to Strea</h1>

                    <p className="subtitulo-login">
                        Access your personal movie catalog.
                    </p>

                    <div className="campo-login">
                        <label htmlFor="email">
                            Email address
                        </label>

                        <input
                            id="email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={evento => setEmail(evento.target.value)}
                            autoComplete="email"
                            disabled={cargando}
                            required
                        />
                    </div>

                    <div className="campo-login">
                        <label htmlFor="password">
                            Password
                        </label>

                        <div className="contenedor-password">
                            <input
                                id="password"
                                type={mostrarPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                value={password}
                                onChange={evento => setPassword(evento.target.value)}
                                autoComplete="current-password"
                                disabled={cargando}
                                required
                            />

                            <button
                                type="button"
                                className="boton-mostrar-password"
                                onClick={() => setMostrarPassword(!mostrarPassword)}
                                aria-label={mostrarPassword ? "Hide password" : "Show password"}
                                disabled={cargando}
                            >
                                {mostrarPassword ? "Hide" : "Show"}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <p className="error-login" role="alert">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="boton-login"
                        disabled={cargando}
                    >
                        {cargando ? "Signing in..." : "Sign in"}
                    </button>

                    <div className="separador-login"></div>

                    <p className="registro-login">
                        Don't have an account?
                        <span> Create account</span>
                    </p>

                </form>

            </main>

        </div>
    );
}

export default Login;
