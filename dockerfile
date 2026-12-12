FROM node:22 AS base
WORKDIR /app
COPY package*.json ./

FROM base AS development
RUN npm install
COPY . .
CMD ["npm", "run", "start-dev"]

FROM base AS production
RUN npm install --only=production
COPY . .
CMD ["node", "index.js"]