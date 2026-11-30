FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --omit=dev
COPY . .
# Cloud Run PORT env deta hai (8080); local me 5000. server.js process.env.PORT use karta hai.
ENV PORT=5000
EXPOSE 5000
CMD ["node", "server.js"]
