FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9ad3c78faebd6670a53c0dfe2b1
WORKDIR /usr/src/app
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /usr/src/app
COPY . .
RUN npm ci && npm run build

# Production image, copy all dependencies and run in node environment
FROM node:18-alpine AS runner
WORKDIR /app

# Create app directory
RUN mkdir -p /app

# Copy package files
COPY --from=deps /usr/src/app/package*.json ./
COPY --from=builder /usr/src/app/dist ./dist

# Create non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 --gid 1001 nodejs

# Change ownership of the app directory
RUN chown -R nodejs:nodejs /app

# Switch to non-root user
USER nodejs

EXPOSE 3002

ENV NODE_ENV=production

CMD ["npm", "start"]