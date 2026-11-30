FROM node:26-alpine as builder

WORKDIR /app

ARG BLOG_ENABLED=false
ARG DEPLOYMENT_URL="https://najipaul.github.io"
ARG DEPLOYMENT_BRANCH="main"
ARG GITHUB_ORG="najipaul"
ARG GITHUB_PROJECT="my-own-dso-blog"

COPY . $WORKDIR

RUN npm ci && npm run build

FROM nginx:latest as runner

COPY --from=builder /app/build /usr/share/nginx/html