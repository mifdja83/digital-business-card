FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci
RUN npm install graphql @as-integrations/express5

COPY . .

RUN npx prisma generate
RUN npm run build

EXPOSE 3000

CMD ["sh", "-c", "npx prisma migrate deploy && npx prisma db seed && if [ -f dist/src/main.js ]; then node dist/src/main.js; else node dist/main.js; fi"]
