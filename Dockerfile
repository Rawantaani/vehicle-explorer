# Stage 1: Build Angular App
FROM node:20 AS build
WORKDIR /app

# Copy package.json and package-lock.json
COPY package*.json ./

# Avoid SSL errors (corporate/self-signed)
RUN npm config set strict-ssl false
ENV NODE_TLS_REJECT_UNAUTHORIZED=0

# Install Angular CLI globally
RUN npm install -g @angular/cli@16.0.1

# Install project dependencies
RUN npm install

# Copy full project
COPY . .

# Build Angular app for production
RUN ng build --configuration production

# Stage 2: Serve Angular with Nginx
FROM nginx:alpine

# Remove default nginx HTML
RUN rm -rf /usr/share/nginx/html/*

# Copy built Angular app
COPY --from=build /app/dist/vehicle-explorerrv /usr/share/nginx/html

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]