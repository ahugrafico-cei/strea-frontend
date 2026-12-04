const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerPeliculas() {
    const respuesta = await fetch(`${API_URL}/api/movies`);

    if (!respuesta.ok) {
        throw new Error("Error al obtener las películas");
    }

    return await respuesta.json();
}
export async function crearPelicula(pelicula) {
    const respuesta = await fetch(`${API_URL}/api/movies`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(pelicula)
    });

    if (!respuesta.ok) {
        throw new Error("Error al crear la película");
    }

    return await respuesta.json();
}
