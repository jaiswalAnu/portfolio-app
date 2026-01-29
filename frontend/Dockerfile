# FROM node:20
# WORKDIR /app
# COPY package*.json .
# RUN npm install
# COPY . .
# EXPOSE 5173
# CMD ["npm","run","dev"]
# ---------- BUILD STAGE ----------
FROM node:18-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build        # React build generate

# ---------- SERVER STAGE ----------
FROM nginx:alpine

# Nginx config copy
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Build files serve karenge
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
