import { useState, useEffect } from "react";
import { crearPelicula, actualizarPelicula } from "../servicios/api";
import logoStrea from "../assets/Strea-01.svg";

function FormularioPelicula({
    alAgregar,
    peliculaEditar,
    alActualizar,
    alCancelar
}) {
    const [titulo, setTitulo] = useState("");
    const [anio, setAnio] = useState("");
    const [genero, setGenero] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [estado, setEstado] = useState("pendiente");
    const [imagen, setImagen] = useState(null);
    const [vistaPrevia, setVistaPrevia] = useState("");
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    const modoEdicion = Boolean(peliculaEditar);

    // Cargar los datos de la película al editar.
    useEffect(() => {
        if (peliculaEditar) {
            setTitulo(peliculaEditar.title || "");
            setAnio(peliculaEditar.year || "");
            setGenero(peliculaEditar.genre || "");
            setDescripcion(peliculaEditar.description || "");

            const estadoActual = peliculaEditar.status ||
                (peliculaEditar.watched ? "vista" : "pendiente");

            setEstado(estadoActual);
            setVistaPrevia(peliculaEditar.poster || "");
        } else {
            setTitulo("");
            setAnio("");
            setGenero("");
            setDescripcion("");
            setEstado("pendiente");
            setVistaPrevia("");
        }

        setImagen(null);
        setError("");
    }, [peliculaEditar]);

    // Liberar las vistas previas temporales cuando cambian.
    useEffect(() => {
        return () => {
            if (vistaPrevia.startsWith("blob:")) {
                URL.revokeObjectURL(vistaPrevia);
            }
        };
    }, [vistaPrevia]);

    // Seleccionar y validar la portada.
    function manejarImagen(evento) {
        const archivo = evento.target.files[0];

        if (!archivo) {
            return;
        }

        if (!archivo.type.startsWith("image/")) {
            setError("El archivo seleccionado debe ser una imagen.");
            evento.target.value = "";
            return;
        }

        if (archivo.size > 900 * 1024) {
            setError("La imagen no puede superar los 900 KB.");
            evento.target.value = "";
            return;
        }

        setError("");
        setImagen(archivo);
        setVistaPrevia(URL.createObjectURL(archivo));
    }

    // Guardar una película nueva o actualizar una existente.
    async function manejarEnvio(evento) {
        evento.preventDefault();

        const tituloLimpio = titulo.trim();
        const generoLimpio = genero.trim();
        const anioNumerico = Number(anio);

        if (!tituloLimpio || !generoLimpio) {
            setError("El título y el género son obligatorios.");
            return;
        }

        if (
            !Number.isInteger(anioNumerico) ||
            anioNumerico < 1888 ||
            anioNumerico > 2100
        ) {
            setError("Introduce un año válido entre 1888 y 2100.");
            return;
        }

        setCargando(true);
        setError("");

        try {
            let poster = peliculaEditar?.poster || "";

            // Subir la portada a Cloudinary si se seleccionó una nueva.
            if (imagen) {
                const datosImagen = new FormData();

                datosImagen.append("file", imagen);
                datosImagen.append("upload_preset", "strea_posters");

                const respuestaImagen = await fetch(
                    "https://api.cloudinary.com/v1_1/zr5fm9po/image/upload",
                    {
                        method: "POST",
                        body: datosImagen
                    }
                );

                if (!respuestaImagen.ok) {
                    throw new Error("Error al subir la portada.");
                }

                const imagenSubida = await respuestaImagen.json();

                if (!imagenSubida.secure_url) {
                    throw new Error("No se pudo obtener la URL de la portada.");
                }

                poster = imagenSubida.secure_url;
            }

            const pelicula = {
                title: tituloLimpio,
                year: anioNumerico,
                genre: generoLimpio,
                description: descripcion.trim(),
                status: estado,
                watched: estado === "vista",
                poster
            };

            if (modoEdicion) {
                const peliculaActualizada = await actualizarPelicula(
                    peliculaEditar._id,
                    pelicula
                );

                alActualizar(peliculaActualizada);
            } else {
                const nuevaPelicula = await crearPelicula(pelicula);

                alAgregar(nuevaPelicula);
            }

        } catch (error) {
            setError(error.message || "No se pudo guardar la película.");
        } finally {
            setCargando(false);
        }
    }

    return (
        <>
            <header className="cabecera">
                <div className="espacio-logo">
                    <img
                        src={logoStrea}
                        alt="Strea"
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain"
                        }}
                    />
                </div>

                <span>
                    {modoEdicion ? "Editar Película" : "Añadir Películas"}
                </span>
            </header>

            <button
                type="button"
                className="boton-volver"
                onClick={alCancelar}
                disabled={cargando}
            >
                ← Volver
            </button>

            <form
                className="formulario-pelicula"
                onSubmit={manejarEnvio}
                aria-busy={cargando}
            >
                <div className="encabezado-formulario">
                    <p>
                        {modoEdicion
                            ? "MODIFICAR COLECCIÓN"
                            : "NUEVA ENTRADA"}
                    </p>

                    <h2>
                        {modoEdicion
                            ? "Editar película"
                            : "Añadir película"}
                    </h2>

                    <span>
                        {modoEdicion
                            ? "Actualiza la información de tu película."
                            : "Introduce los datos básicos de la película para tu catálogo."
                        }
                    </span>
                </div>

                <div className="campo-formulario">
                    <label htmlFor="titulo-pelicula">
                        Título
                    </label>

                    <input
                        id="titulo-pelicula"
                        type="text"
                        placeholder="Ej. Blade Runner 2049"
                        required
                        maxLength={150}
                        value={titulo}
                        onChange={evento => setTitulo(evento.target.value)}
                        disabled={cargando}
                    />
                </div>

                <div className="campo-formulario">
                    <label htmlFor="anio-pelicula">
                        Año de estreno
                    </label>

                    <input
                        id="anio-pelicula"
                        type="number"
                        placeholder="Ej. 2017"
                        min="1888"
                        max="2100"
                        step="1"
                        required
                        value={anio}
                        onChange={evento => setAnio(evento.target.value)}
                        disabled={cargando}
                    />
                </div>

                <div className="campo-formulario">
                    <label htmlFor="genero-pelicula">
                        Género
                    </label>

                    <input
                        id="genero-pelicula"
                        type="text"
                        placeholder="Ej. Ciencia ficción"
                        required
                        maxLength={80}
                        value={genero}
                        onChange={evento => setGenero(evento.target.value)}
                        disabled={cargando}
                    />
                </div>

                <div className="campo-formulario">
                    <label htmlFor="estado-pelicula">
                        Estado de la película
                    </label>

                    <select
                        id="estado-pelicula"
                        value={estado}
                        onChange={evento => setEstado(evento.target.value)}
                        disabled={cargando}
                    >
                        <option value="vista">Vista</option>
                        <option value="pendiente">Pendiente</option>
                        <option value="por-ver">Por ver</option>
                    </select>
                </div>

                <div className="campo-formulario">
                    <label htmlFor="descripcion-pelicula">
                        Descripción (opcional)
                    </label>

                    <textarea
                        id="descripcion-pelicula"
                        placeholder="Escribe una descripción de la película..."
                        rows="5"
                        maxLength={2000}
                        value={descripcion}
                        onChange={evento => setDescripcion(evento.target.value)}
                        disabled={cargando}
                    />
                </div>

                <div className="campo-formulario">
                    <label htmlFor="imagen-pelicula">
                        Portada de la película (opcional)
                    </label>

                    <input
                        id="imagen-pelicula"
                        type="file"
                        accept="image/*"
                        onChange={manejarImagen}
                        disabled={cargando}
                    />

                    {vistaPrevia && (
                        <img
                            src={vistaPrevia}
                            alt="Vista previa de la portada"
                            style={{
                                width: "150px",
                                marginTop: "12px",
                                borderRadius: "8px"
                            }}
                        />
                    )}
                </div>

                {error && (
                    <p role="alert">
                        {error}
                    </p>
                )}

                <button
                    type="submit"
                    disabled={cargando}
                >
                    {cargando
                        ? "Guardando..."
                        : modoEdicion
                            ? "Guardar cambios"
                            : "Guardar película"
                    }
                </button>
            </form>
        </>
    );
}

export default FormularioPelicula;
