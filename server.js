const express = require('express');
const app = express();

app.use(express.static('public'));   // serve your page

const tickets = [
  { title: 'Wi-Fi not working', status: 'Open' },
  { title: 'Mouse broken', status: 'Closed' }
];

app.get('/api/tickets', (req, res) => {
  res.json(tickets);                 // the waiter brings tickets
});
app.use(express.json());             // lets the kitchen read orders

app.post('/api/tickets', (req, res) => {
  const ticket = { title: req.body.title, status: 'Open' };
  tickets.push(ticket);
  res.status(201).json(ticket);      // 201 = created
});
app.listen(4000, () => console.log('Kitchen is open! http://localhost:4000'));