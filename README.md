# RenuevoSport Backend

Sistema de inventario, facturación, caja registradora y control de accesos desarrollado en **NestJS**, **TypeORM** y **PostgreSQL**.

## 🚀 Requisitos Previos
- [Node.js](https://nodejs.org/es/) (v18 o superior)
- [Docker y Docker Compose](https://www.docker.com/products/docker-desktop/)
- Git

## 🛠️ Instrucciones de Instalación

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Brayanwcx/RenuevoSportFN.git
   cd RenuevoSportFN
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar Variables de Entorno:**
   Al ser ignorado por seguridad en Git, debes crear tu archivo local:
   - Duplica el archivo `.env.example`
   - Renómbralo a `.env`
   *(Las credenciales del example ya están listas para development).*

4. **Levantar la Base de Datos con Docker:**
   ```bash
   docker compose up -d
   ```
   > Esto creará un contenedor de PostgreSQL (en el puerto 5432) y uno de pgAdmin (en el puerto 5050).

5. **Iniciar el Servidor NestJS:**
   ```bash
   npm run start:dev
   ```

6. **Generar los datos iniciales (Seed):**
   Abre **otra terminal** en la carpeta del proyecto y ejecuta:
   ```bash
   npm run seed:admin
   ```
   > Esto creará automáticamente los módulos del sistema, los roles y el usuario predeterminado.

---

## 🔑 Acceso Inicial

Una vez iniciado el servidor y ejecutado el seed, los datos por defecto son:
- **Email:** `admin@renuevosport.com`
- **Password:** `admin123`

## 📚 Documentación de API (Swagger)

Puedes acceder a toda la documentación de los endpoints directamente visitando:
👉 [http://localhost:3000/docs](http://localhost:3000/docs)
