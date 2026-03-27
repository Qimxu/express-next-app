# Multi-stage build for production
FROM node:20-alpine AS base

# Install dependencies only when needed
FROM base AS deps
# Check https://github.com/nodejs/docker-node/tree/b4117f9333da4138b03a546ec926ef50a31506c3#nodealpine to understand why libc6-compat might be needed.
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json package-lock.json* ./
RUN npm ci --only=production

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the application
RUN npm run build

# Production image, copy all the files and run
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Create logs directory
RUN mkdir -p logs

# Create a non-root user
RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 expressnext

# Copy necessary files from builder
COPY --from=builder --chown=expressnext:nodejs /app/dist ./dist
COPY --from=builder --chown=expressnext:nodejs /app/.next ./.next
COPY --from=builder --chown=expressnext:nodejs /app/public ./public
COPY --from=builder --chown=expressnext:nodejs /app/package.json ./package.json
COPY --from=builder --chown=expressnext:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=expressnext:nodejs /app/config ./config
COPY --from=builder --chown=expressnext:nodejs /app/migrations ./migrations
COPY --from=builder --chown=expressnext:nodejs /app/messages ./messages

# Switch to non-root user
USER expressnext

EXPOSE 3000

CMD ["node", "dist/main.js"]
