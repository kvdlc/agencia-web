FROM node:22-alpine AS build
WORKDIR /app
COPY package*.json .npmrc ./
RUN npm install --no-audit --no-fund
COPY . .
# Variables de build (Coolify las inyecta como build-arg; las VITE_* se inlinean).
ARG VITE_PROYECTO=agencia
ENV VITE_PROYECTO=$VITE_PROYECTO
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
ENV HOST=0.0.0.0

RUN addgroup -S app && adduser -S app -G app
COPY --from=build --chown=app:app /app/.output ./.output

USER app
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
