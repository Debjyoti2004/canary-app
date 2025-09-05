FROM node:18-slim
WORKDIR /app
ARG APP_VERSION=v1
ENV APP_VERSION=${APP_VERSION}
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD [ "node","src/index.js"]