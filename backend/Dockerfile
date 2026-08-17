# ---------- Etapa de build ----------
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY tsconfig.json ./
COPY src ./src

RUN npm run build
# Copiamos el YAML de OpenAPI a dist (tsc no copia archivos no-.ts)
RUN cp src/openapi.yaml dist/openapi.yaml

# ---------- Etapa de produccion ----------
FROM node:20-alpine AS production

WORKDIR /app
ENV NODE_ENV=production

COPY package*.json ./
RUN npm install --omit=dev

COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["node", "dist/server.js"]
