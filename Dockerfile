FROM nginx:stable-alpine

# Copy static site into nginx web root
COPY src/ /usr/share/nginx/html/

# Expose port 80 and run nginx in foreground
# Basically, EXPOSE 80 means that the container listens on that port at runtime.
# The CMD instruction specifies the command to run within the container.
# Here, we run nginx in the foreground to keep the container running.
CMD ["nginx", "-g", "daemon off;"]