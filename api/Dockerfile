# Install dependencies
FROM node:18-alpine AS builder
WORKDIR /app

# Copy package.json files
COPY package*.json ./

# Install all dependencies (dev + prod)
RUN npm ci --production=false

# Copy the rest of the source code
COPY . .

# Runtime image
FROM node:18-alpine
WORKDIR /app
ENV NODE_ENV=production

# Copy everything from builder
COPY --from=builder /app ./

# Install only production dependencies
RUN npm ci --production=true

# App will run on port 3000
EXPOSE 3000

# Run the JS entrypoint
CMD ["node", "server.js"]
