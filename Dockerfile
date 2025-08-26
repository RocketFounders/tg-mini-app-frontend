FROM node:23.6.0-alpine AS builder
WORKDIR /build
COPY . .
RUN corepack enable
RUN yarn set version stable
RUN yarn install --frozen-lockfile && yarn build

# Запускаем через serve
FROM node:23.6.0-alpine AS server
WORKDIR /app
COPY --from=builder /build/dist /app/dist
RUN yarn global add serve

CMD ["serve", "-s", "dist", "-l", "3000"]