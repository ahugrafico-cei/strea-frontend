# Strea – Catálogo personal de películas

## Descripción

Strea es una aplicación web desarrollada con React que permite gestionar un catálogo personal de películas.

El frontend se conecta a una API REST desarrollada con Node.js, Express y MongoDB.

## Tecnologías utilizadas

- React
- Vite
- JavaScript
- CSS
- Node.js
- Express
- MongoDB

## Funcionalidades

- Consultar el catálogo de películas.
- Visualizar el título, año, género y estado de cada película.
- Registrar nuevas películas.
- Mostrar las películas registradas en el catálogo.
- Interfaz adaptable a diferentes tamaños de pantalla.

## Instalación y ejecución

1. Clonar el repositorio.
2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Crear un archivo `.env` a partir de `.env.example`.
4. Configurar la URL de la API:

   ```env
   VITE_API_URL=https://strea-api.vercel.app
   ```

5. Iniciar el proyecto:

   ```bash
   npm run dev
   ```

## Arquitectura del proyecto

```mermaid
flowchart TD
    A[Usuario] --> B[Frontend React]
    B --> C[Componentes y páginas]
    C --> D[Servicio API]
    D --> E[API REST Express]
    E --> F[MongoDB]
    F --> E
    E --> D
    D --> B
```

## Backend

Repositorio del backend:

https://github.com/ahugrafico-cei/strea-api

## Configuración

El archivo `.env` contiene la dirección de la API. No debe subirse al repositorio.

Se incluye `.env.example` como referencia para configurar el entorno.

## Aplicación desplegada

Frontend público: https://strea-frontend.vercel.app/

## Autor

Alfredo Hurtado | 
UX/UI Designer |  
Full stack Developer | 
Aplicación Strea | 
