const express = require('express');
const mongoose = require('mongoose');
const redis = require('redis')

const port = process.env.PORT || 4000;
const REDIS_PORT = 6379;
const REDIS_HOST = 'redis';

const redisClient = redis.createClient({
  url: `redis://${REDIS_HOST}:${REDIS_PORT}`
});
redisClient.on('error', (err) => console.log('Redis Client Error', err));
redisClient.on('connect', () => console.log('connected to redis...'));
redisClient.connect();

const app = express();
const DB_USER = 'root';
const DB_PASSWORD = 'example';
const DB_PORT = 27017;
const DB_HOST = 'mongo'; // Nom du service dans docker-compose.yml

// Chaîne de connexion (protocole + identifiants + adresse:port)
const URI = `mongodb://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}`;

mongoose
  .connect(URI) // Ouvre la connexion réseau (asynchrone -> renvoie une Promise)
  .then(() => console.log('connect to db...')) // Exécuté si la connexion réussit
  .catch((err) => console.log('failed to connect to db: ', err)); // Capture l'erreur si échec

// Route 1 : écrit la clé 'products' en mémoire Redis
app.get('/', (req, res) => {
  redisClient.set('products', 'products...');
  res.send('<h3> Hello Tresmerge!</h3>');
});

// Route 2 : lit la valeur depuis Redis de manière asynchrone
app.get('/data', async (req, res) => {
  const products = await redisClient.get('products');
  res.send(`<h3> Hello Tresmerge!</h3><h2>${products}</h2>`);
});

app.listen(port, () => {
  console.log(`Serveur actif sur le port ${port}`);
});