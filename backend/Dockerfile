# Dockerfile backend
FROM node:18

# Set working directory
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all backend files
COPY . .

# Expose port
EXPOSE 5000

# Start backend
CMD ["node", "server.js"]