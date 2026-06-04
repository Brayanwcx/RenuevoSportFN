FROM node:18-alpine AS build
WORKDIR /app

# Copia los archivos de configuración
COPY package*.json ./

# Instala las dependencias
RUN npm install

# Copia el resto del código y construye la aplicación
COPY . .
RUN npm run build

# Etapa de producción
FROM nginx:alpine
# Copiamos nuestra configuración de nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf
# Copia la salida de Angular al directorio HTML de Nginx
COPY --from=build /app/dist/frontend/browser /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
