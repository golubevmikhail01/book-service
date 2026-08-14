import express from 'express';

const app = express();

app.use(express.json());

app.use((req, res) =>
    res.status(404).type('text/plain; charset=utf-8').send('Not Found'));