FROM node:18-alpine

WORKDIR /app

# Install dependencies first (Docker layer caching)
COPY package.json package-lock.json* ./
RUN npm ci --only=production || npm install --only=production

# Copy application code
COPY server.js .

# GunDB data directory – attach a Railway volume here at /app/radata
RUN mkdir -p radata

EXPOSE 8765

CMD ["node", "server.js"]
