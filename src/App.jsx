import { useState } from "react";

import PaginaPeliculas from "./paginas/PaginaPeliculas";
import Login from "./paginas/Login";
import {
    cerrarSesion
} from "./servicios/api";

// Recuperar la sesión guardada.
const recuperarUsuario = () => {
    const token = localStorage.getItem("strea_token");
    const usuarioGuardado = localStorage.getItem("strea_usuario");

    if (!token || !usuarioGuardado) {
        cerrarSesion();
        return null;
    }

    try {
        return JSON.parse(usuarioGuardado);
    } catch (error) {
        cerrarSesion();
        return null;
    }
};

function App() {
    const [usuario, setUsuario] = useState(recuperarUsuario);

    // Cerrar sesión.
    function manejarCierreSesion() {
        cerrarSesion();
        setUsuario(null);
    }

    // Mostrar el login cuando no existe una sesión.
    if (!usuario) {
        return (
            <Login
                alIniciarSesion={setUsuario}
            />
        );
    }

    // Mostrar el catálogo del usuario autenticado.
    return (
        <PaginaPeliculas
            usuario={usuario}
            alCerrarSesion={manejarCierreSesion}
        />
    );
}

export default App;
