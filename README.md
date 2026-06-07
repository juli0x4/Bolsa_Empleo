# Bolsa de Empleo SPA

Proyecto migrado a SPA usando React en el frontend y Spring Boot REST + JWT en el backend, con MySQL como base de datos, siguiendo el PDF del Proyecto II.

## Estructura

- `backend/`: API REST en Spring Boot + JWT
- `frontend/`: SPA en React + Vite

## Base de datos

1. Cree una base de datos MySQL llamada `bolsa_empleo`.
2. Ejecute manualmente `backend/schema.sql`.
3. Revise `backend/src/main/resources/application.properties` y ajuste usuario y clave si hace falta.

## Backend

Desde `backend/`:

```bash
mvn spring-boot:run
```

La API quedará disponible en `http://localhost:8080`.

### Usuario semilla

- usuario: `admin`
- clave: `password`

## Frontend en desarrollo

Desde `frontend/`:

```bash
npm install
npm run dev
```

La SPA quedará disponible en `http://localhost:5173`.

## Integración en un solo servidor

La configuración de Vite ya copia el build dentro de `backend/src/main/resources/static`.

```bash
cd frontend
npm install
npm run build
cd ../backend
mvn clean package
```

Luego el `jar` de Spring Boot servirá tanto la API como la SPA desde el mismo servidor.

## Funcionalidades cubiertas

- parte pública con los 5 puestos públicos más recientes
- búsqueda pública de puestos por características
- registro público de empresas y oferentes
- autenticación con JWT y autorización por rol
- dashboard para empresa, oferente y administrador
- publicación, edición y desactivación de puestos
- búsqueda de candidatos por coincidencia con requisitos del puesto
- gestión de habilidades del oferente
- subida y consulta de currículo PDF
- aprobación de empresas y oferentes por parte del administrador
- administración jerárquica de características
