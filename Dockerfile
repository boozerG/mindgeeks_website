# Build stage
FROM node:22-alpine AS builder
WORKDIR /app

COPY website/package*.json ./
RUN npm ci

COPY website/ ./
RUN npm run build

# Production SSR runtime stage
FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY website/package*.json ./
RUN npm ci --omit=dev

COPY --from=builder /app/dist ./dist

EXPOSE 4000
CMD ["node", "dist/website/server/server.mjs"]
