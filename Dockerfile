FROM node:25-alpine AS builder

WORKDIR /app

# Copy root package.json if any, or rely on workspace setup
COPY package*.json ./
COPY backend/package*.json ./backend/
COPY dashboard/package*.json ./dashboard/

# Install dependencies (ignoring scripts for security)
RUN npm install --ignore-scripts

# Copy the rest of the source code
COPY . .

# Generate Prisma Client
WORKDIR /app/backend
RUN npx prisma generate

# Build Dashboard
WORKDIR /app/dashboard
RUN npm run build

# Start the application
WORKDIR /app
# Default entrypoint starts both backend and dashboard (using a startup script or PM2)
CMD ["npm", "start"]
