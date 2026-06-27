# ── Etapa 1: Build ──────────────────────────────────────────────
FROM node:20-alpine AS builder

WORKDIR /app

# Build args para inyectar URLs en tiempo de build
ARG API_URL=http://localhost:3000/api
ARG N8N_BOT_WEBHOOK=

ENV API_URL=$API_URL
ENV N8N_BOT_WEBHOOK=$N8N_BOT_WEBHOOK

COPY package*.json ./
RUN npm install

COPY . .
RUN node set-env.js && npm run build -- --configuration production

# ── Etapa 2: Servidor nginx ─────────────────────────────────────
FROM nginx:alpine AS production

COPY --from=builder /app/dist/frontend/browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
