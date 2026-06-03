# RenuevoSport

Sistema de inventario, facturación, caja registradora y control de accesos desarrollado en **NestJS** (backend) + **Angular** (frontend) + **PostgreSQL**.

## 🚀 Requisitos Previos
- [Node.js](https://nodejs.org/es/) (v18 o superior)
- [Docker y Docker Compose](https://www.docker.com/products/docker-desktop/)
- Git

---

## 🛠️ Instalación Completa (Backend + Frontend)

### 1. Clonar el repositorio
```bash
git clone https://github.com/Brayanwcx/RenuevoSportFN.git
cd RenuevoSportFN
```

---

### 2. Configurar y levantar el Backend (NestJS)

```bash
cd backend
npm install
```

**Configurar Variables de Entorno:**
El archivo `.env` no se incluye en git por seguridad. Debes crearlo manualmente:
- Copia el archivo `.env.example` y renómbralo a `.env`
- *(Las credenciales del example ya están listas para desarrollo)*

**Levantar la Base de Datos con Docker:**
```bash
# Desde la raíz del proyecto (carpeta RenuevoSportFN)
docker compose up -d
```
> Crea un contenedor de **PostgreSQL** (puerto 5432) y **pgAdmin** (puerto 5050).

**Iniciar el servidor NestJS:**
```bash
# Dentro de /backend
npm run start:dev
```

**Generar datos iniciales (Seed):**
Abre **otra terminal** dentro de `/backend` y ejecuta:
```bash
npm run seed:admin
```
> Crea los módulos del sistema, roles y el usuario administrador por defecto.

---

### 3. Configurar y levantar el Frontend (Angular)

Abre una **nueva terminal** y entra a la carpeta del frontend:

```bash
cd frontend
npm install
npm start
```

> Esto levanta el servidor Angular en **`http://localhost:4200`** con el proxy configurado hacia la API.

---

## 🔑 Acceso Inicial

Una vez levantados **backend** y **frontend**, abre el navegador en:

👉 **`http://localhost:4200`**

Credenciales por defecto (creadas por el seed):
- **Email:** `admin@renuevosport.com`
- **Password:** `admin123`

---

## 📚 Documentación de API (Swagger)

👉 [`http://localhost:3000/api/docs`](http://localhost:3000/api/docs)

---

## 📋 Resumen de Puertos

| Servicio | Puerto | URL |
|---|---|---|
| Frontend Angular | 4200 | http://localhost:4200 |
| Backend NestJS (API) | 3000 | http://localhost:3000/api |
| Swagger Docs | 3000 | http://localhost:3000/api/docs |
| PostgreSQL | 5432 | — |
| pgAdmin | 5050 | http://localhost:5050 |

---

## ⚠️ Solución de Problemas Comunes

**Las vistas no cargan o sale pantalla en blanco:**
- Asegúrate de haber instalado dependencias en **ambas** carpetas: `/backend` y `/frontend`
- Verifica que el backend esté corriendo (`npm run start:dev` dentro de `/backend`)
- El frontend debe iniciarse con `npm start` dentro de `/frontend`

**Error al conectar con la base de datos:**
- Verifica que Docker esté corriendo: `docker ps`
- Si no aparece el contenedor de postgres, ejecuta desde la raíz: `docker compose up -d`
- Asegúrate de que el archivo `.env` exista en `/backend` (cópialo desde `.env.example`)

**`Cannot GET /docs` en el navegador:**
- La URL correcta del Swagger es `http://localhost:3000/api/docs` (no `/docs`)
