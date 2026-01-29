# FROM node:22
# WORKDIR /app
# COPY package*.json .
# RUN npm install
# COPY . .
# EXPOSE 5000
# CMD ["npm","start"]
# Base image (lightweight Node)
FROM node:18-alpine

# Container ke andar working folder
WORKDIR /app

# Pehle package files copy
COPY package*.json ./

# Dependencies install
RUN npm install --production

# Baaki code copy
COPY . .

# Backend port expose
EXPOSE 5000

# Server start
CMD ["node", "server.js"]
