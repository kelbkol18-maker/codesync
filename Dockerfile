# Multi-stage build for production

# Stage 1: Build React app
FROM node:18-alpine AS client-build
WORKDIR /app/client
COPY client/package*.json ./
RUN npm install
COPY client/ ./
RUN npm run build

# Stage 2: Production server
FROM node:18-alpine
WORKDIR /app

# Install compilers for code execution
RUN apk add --no-cache python3 openjdk11 g++

# Copy server files
COPY package*.json ./
RUN npm install --production

COPY server/ ./server/

# Copy built React app from stage 1
COPY --from=client-build /app/client/build ./client/build

# Expose port
EXPOSE 5000

# Start server
CMD ["node", "server/index.js"]
