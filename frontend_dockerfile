# Use an official Ubuntu base image
FROM ubuntu:22.04

# Avoid interactive prompts during installation
ENV DEBIAN_FRONTEND=noninteractive

# Update and install Python, Node.js, npm, and essentials
RUN apt-get update && apt-get install -y \
    python3 python3-pip \
    nodejs npm \
    curl \
    && apt-get clean && rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /app

# Copy package.json first (for caching layers)
COPY package*.json ./

# Install Node.js dependencies
RUN npm install

# Copy the rest of the application files
COPY . .

# Expose the React development server port
EXPOSE 3000

# Start React App
CMD ["npm", "start"]

