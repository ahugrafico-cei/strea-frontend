const API_URL = import.meta.env.VITE_API_URL;

// Obtener el token de autenticación.
const obtenerToken = () => {
    return localStorage.getItem("strea_token");
};

// Configurar los encabezados de autenticación.
const obtenerEncabezados = (json = false) => {
    const encabezados = {};
    const token = obtenerToken();

    if (json) {
        encabezados["Content-Type"] = "application/json";
    }

    if (token) {
        encabezados.Authorization = `Bearer ${token}`;
    }

    return encabezados;
};

// Procesar las respuestas de la API.
const procesarRespuesta = async (respuesta, mensajeError) => {
    let datos;

    try {
        datos = await respuesta.json();
    } catch (error) {
        throw new Error(mensajeError);
    }

    if (!respuesta.ok) {
        throw new Error(datos.mensaje || mensajeError);
    }

    return datos;
};

// Iniciar sesión.
export async function iniciarSesion(credenciales) {
    const respuesta = await fetch(`${API_URL}/api/users/login`, {
        method: "POST",
        headers: obtenerEncabezados(true),
        body: JSON.stringify(credenciales)
    });

    const datos = await procesarRespuesta(
        respuesta,
        "Error al iniciar sesión"
    );

    if (!datos.token || !datos.usuario) {
        throw new Error("Respuesta de autenticación no válida");
    }

    localStorage.setItem("strea_token", datos.token);
    localStorage.setItem(
        "strea_usuario",
        JSON.stringify(datos.usuario)
    );

    return datos;
}

// Cerrar sesión.
export function cerrarSesion() {
    localStorage.removeItem("strea_token");
    localStorage.removeItem("strea_usuario");
}

// Obtener películas.
export async function obtenerPeliculas() {
    const respuesta = await fetch(`${API_URL}/api/movies`, {
        headers: obtenerEncabezados()
    });

    return await procesarRespuesta(
        respuesta,
        "Error al obtener las películas"
    );
}

// Crear película.
export async function crearPelicula(pelicula) {
    const respuesta = await fetch(`${API_URL}/api/movies`, {
        method: "POST",
        headers: obtenerEncabezados(true),
        body: JSON.stringify(pelicula)
    });

    return await procesarRespuesta(
        respuesta,
        "Error al crear la película"
    );
}

// Actualizar película.
export async function actualizarPelicula(id, pelicula) {
    const respuesta = await fetch(`${API_URL}/api/movies/${id}`, {
        method: "PUT",
        headers: obtenerEncabezados(true),
        body: JSON.stringify(pelicula)
    });

    return await procesarRespuesta(
        respuesta,
        "Error al actualizar la película"
    );
}

// Eliminar película.
export async function eliminarPelicula(id) {
    const respuesta = await fetch(`${API_URL}/api/movies/${id}`, {
        method: "DELETE",
        headers: obtenerEncabezados()
    });

    return await procesarRespuesta(
        respuesta,
        "Error al eliminar la película"
    );
}
