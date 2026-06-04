FROM node:18-alpine AS build
WORKDIR /app

# Copia los archivos de configuración de paquetes
COPY package*.json ./

# Instala las dependencias
RUN npm install

# Copia el código fuente
COPY . .

# Construye la aplicación NestJS
RUN npm run build

# Etapa de producción
FROM node:18-alpine
WORKDIR /app

# Copia los archivos necesarios desde la etapa de construcción
COPY --from=build /app/dist ./dist
COPY --from=build /app/node_modules ./node_modules
COPY package*.json ./

EXPOSE 3000

# Inicia la aplicación en producción
CMD ["npm", "run", "start:prod"]
