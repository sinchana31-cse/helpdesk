const express = require('express');
const { Pool } = require('pg');

const app = express();
const db = new Pool();   // reads the .env details

app.use(express.static('public'));
app.use(express.json());

app.get('/api/tickets', async (req, res) => {
  const result = await db.query('SELECT * FROM tickets ORDER BY id');
  res.json(result.rows);
});

app.post('/api/tickets', async (req, res) => {
  const title = req.body.title?.trim();
  if (!title) return res.status(400).json({ error: 'Title is required' });

  const result = await db.query(
    'INSERT INTO tickets (title) VALUES ($1) RETURNING *', [title]);
  res.status(201).json(result.rows[0]);
});

app.patch('/api/tickets/:id', async (req, res) => {
  const result = await db.query(
    "UPDATE tickets SET status = 'Closed' WHERE id = $1 RETURNING *",
    [req.params.id]);
  if (result.rows.length === 0) return res.sendStatus(404);
  res.json(result.rows[0]);
});

app.delete('/api/tickets/:id', async (req, res) => {
  await db.query('DELETE FROM tickets WHERE id = $1', [req.params.id]);
  res.sendStatus(204);
});

app.listen(3000, () => console.log('Kitchen is open! http://localhost:3000'));