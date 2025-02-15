# Use an official Ubuntu base image
FROM ubuntu:22.04

# Avoid interactive prompts during installation
ENV DEBIAN_FRONTEND=noninteractive

# Update and install Python, Node.js, npm, and other essentials
RUN apt-get update && \
    apt-get install -y python3 python3-pip nodejs npm curl && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy only package.json and install Node.js dependencies (React later)
COPY package*.json ./

RUN npm install

# Add rest of project files here later

# Expose React development port
EXPOSE 3000

# Start React development server (assuming React app later)
CMD ["npm", "start"]