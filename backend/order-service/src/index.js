import './tracing.js';
import express from 'express';
const app = express();

app.get('/orders', (req, res) => res.send('Orders API running'));
app.listen(8082, () => console.log('Order service listening on port 8082'));