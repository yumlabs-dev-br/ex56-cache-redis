const express = require('express');
const Redis = require('ioredis');
const app = express();
app.use(express.json());

const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
const CACHE_KEY = 'produtos:lista';
const CACHE_TTL = 60; // segundos

let produtos = [{ id: 1, nome: 'Produto A', preco: 10 }], nextId = 2;

// TODO: Implemente cache-aside:
// GET /produtos:
//   - Verifica redis.get(CACHE_KEY)
//   - Cache hit  → retorna JSON, header X-Cache: HIT
//   - Cache miss → retorna dados, salva no redis com TTL, header X-Cache: MISS
// POST /produtos:
//   - Adiciona produto
//   - Invalida o cache (redis.del(CACHE_KEY))

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));
