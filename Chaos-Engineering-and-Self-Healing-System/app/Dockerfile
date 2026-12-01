# Use an official Node.js runtime as a parent image
FROM node:20-alpine

# Create app directory
WORKDIR /app

# Install dependencies first (better caching)
COPY package.json ./
RUN npm install --omit=dev

# Copy the rest of the app
COPY app.js ./

# App listens on 3000
EXPOSE 3000

# Run the application
CMD ["npm", "start"]

