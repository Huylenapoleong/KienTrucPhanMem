FROM node:20-alpine

WORKDIR /app

# Copy dependency trước (tối ưu cache)
COPY package*.json ./

RUN npm ci --omit=dev && npm cache clean --force

# Copy code
COPY . .

ENV NODE_ENV=production

# Security: không chạy root
USER node

EXPOSE 3000

CMD ["node", "app.js"]