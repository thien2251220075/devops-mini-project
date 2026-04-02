<<<<<<< HEAD
FROM nginx:alpine
COPY . /usr/share/nginx/html
COPY default.conf /etc/nginx/conf.d/default.conf
=======
# Build stage
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine
COPY --from=0 /app/build /usr/share/nginx/html
>>>>>>> f2fc5cf (Initial commit)
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]