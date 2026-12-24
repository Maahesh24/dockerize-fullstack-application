# Frontend: static site served by nginx (learning project)
# Build context is ./frontend (see docker-compose.yml)
FROM nginx:1.27-alpine

# Copy the static page into nginx's document root
COPY index.html /usr/share/nginx/html/index.html

# nginx listens on port 80 inside the container
EXPOSE 80

# Default nginx foreground command is inherited from the base image
