# ---------- 共通ベース（開発・ビルド用：ビルドツールあり）----------
FROM node:26-trixie AS base
RUN npm install -g npm@11.21.3
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

# ---------- 開発用 ----------
FROM base AS dev
COPY . .
EXPOSE 3000
CMD ["npm", "run", "dev"]

# ---------- ビルド用 ----------
FROM base AS build
COPY . .
RUN npm run build

# ---------- 本番・ステージング用（軽量）----------
FROM node:26-trixie-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV PORT=3000
COPY --from=build --chown=node:node /app/public ./public
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]