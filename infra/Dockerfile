FROM node:14

# Set workdir
WORKDIR /app

# First copy package*.json and yarn*.lock
COPY package*.json ./
COPY yarn*.lock ./

# Install deps
RUN yarn install

# Copy source code
COPY . .

# Build the app
RUN yarn build

# Expose port
EXPOSE 3000

# Set entrypoint
ENTRYPOINT [ "yarn", "start" ]
