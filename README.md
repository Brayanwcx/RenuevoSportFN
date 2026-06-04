# RenuevoSport

Sistema de inventario, facturación, caja registradora y control de accesos desarrollado en **NestJS** (backend) + **Angular** (frontend) + **PostgreSQL**.

## 🚀 Requisitos Previos
- [Node.js](https://nodejs.org/es/) (v18 o superior)
- [Docker y Docker Compose](https://www.docker.com/products/docker-desktop/)
- Git

---

## 🛠️ Instalación Rápida (Todo Dockerizado)

Al clonar en una nueva PC, puedes instalar y correr **todo** (Base de datos, Backend y Frontend) con un solo comando gracias al archivo unificado de Docker Compose, sin necesidad de instalar Node localmente.

### 1. Clonar el repositorio
```bash
git clone https://github.com/Brayanwcx/RenuevoSportFN.git
cd RenuevoSportFN
```

### 2. Levantar Todo (Magia de Docker)
```bash
# Construye y levanta toda la pila en segundo plano
docker-compose up --build -d
```
Esto creará e iniciará 4 servicios:
1. **Frontend Angular** (disponible en http://localhost:80)
2. **Backend NestJS** (disponible en interna para Nginx, o en http://localhost:3000)
3. **Base de Datos PostgreSQL** (Puerto 5432)
4. **PgAdmin** (Dashboard SQL en http://localhost:5050)

*(Nota: si es la primera vez que se crea y el NestJS está configurado con TypeORM `synchronize: true`, las tablas se generarán solas. Si necesitas los roles iniciales deberás usar el comando `docker exec -it renuevo-backend npm run seed:admin`)*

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
