FROM node:20-alpine

RUN apk add --no-cache libc6-compat
WORKDIR /app

COPY package*.json ./
RUN npm install --legacy-peer-deps

ENV NODE_ENV=development
ENV WATCHPACK_POLLING=true

COPY . .

EXPOSE 3000
CMD ["npm", "run", "dev"]
