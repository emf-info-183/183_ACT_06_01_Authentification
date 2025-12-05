FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm ci --omit=dev

# Copy the rest of the application
COPY server.js ./
COPY app ./app

ENV PORT=3000
EXPOSE 3000

CMD ["node", "server.js"]
