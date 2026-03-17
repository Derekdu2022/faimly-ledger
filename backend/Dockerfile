# Stage 1: Builder
FROM node:18-alpine AS builder

WORKDIR /app

# Copy package files and install all dependencies (including devDependencies for build)
COPY package*.json ./
RUN npm ci

# Copy source code and build
COPY . .
RUN npm run build

# Stage 2: Production
FROM node:18-alpine AS production

WORKDIR /app

# Copy package files and install production dependencies only
COPY package*.json ./
RUN npm ci --omit=dev

# Copy compiled output from builder
COPY --from=builder /app/dist ./dist

# Copy migrations (needed at runtime since migrationsRun: true reads from dist/../migrations)
COPY --from=builder /app/migrations ./migrations

EXPOSE 3000

# Migrations run automatically via TypeORM migrationsRun: true on app start
CMD ["node", "dist/src/main"]
