<<<<<<< HEAD
FROM node:18

WORKDIR /app
COPY package*.json ./
RUN npm install

COPY . .

=======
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
>>>>>>> f2fc5cf (Initial commit)
CMD ["node", "server.js"]