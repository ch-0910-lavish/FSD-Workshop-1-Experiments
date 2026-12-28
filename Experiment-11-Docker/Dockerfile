FROM node:20-alpine

# Set working directory inside the container
WORKDIR /app

# Copy package manifests and install production dependencies only
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copy application source code
COPY . .

# Expose application port
EXPOSE 3000

# Default port (override MONGODB_URI and PORT at runtime via -e)
ENV PORT=3000

# Start the Express server
CMD ["npm", "start"]
