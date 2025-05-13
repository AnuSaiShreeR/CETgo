const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { handleApiRequest } = require('./server/api');

console.log('Starting Express server setup...');

const app = express();
const PORT = process.env.PORT || 3001;

// Add error handling for uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err);
});

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
app.get('/api/categories', async (req, res) => {
  const result = await handleApiRequest('/api/categories', 'GET');
  res.json(result);
});

app.get('/api/quotas', async (req, res) => {
  const result = await handleApiRequest('/api/quotas', 'GET');
  res.json(result);
});

app.get('/api/colleges', async (req, res) => {
  const result = await handleApiRequest('/api/colleges', 'GET');
  res.json(result);
});

app.get('/api/branches', async (req, res) => {
  const result = await handleApiRequest('/api/branches', 'GET');
  res.json(result);
});

app.get('/api/cutoffs', async (req, res) => {
  const result = await handleApiRequest('/api/cutoffs', 'GET', req.query);
  res.json(result);
});

app.get('/api/seat-distributions', async (req, res) => {
  const result = await handleApiRequest('/api/seat-distributions', 'GET', req.query);
  res.json(result);
});

app.get('/api/mistakes', async (req, res) => {
  const result = await handleApiRequest('/api/mistakes', 'GET');
  res.json(result);
});

// Authentication routes
app.post('/api/users/login', async (req, res) => {
  const result = await handleApiRequest('/api/users/login', 'POST', req.body);
  res.json(result);
});

app.post('/api/users/register', async (req, res) => {
  const result = await handleApiRequest('/api/users/register', 'POST', req.body);
  res.json(result);
});

// User preferences routes
app.get('/api/user-preferences', async (req, res) => {
  const result = await handleApiRequest('/api/user-preferences', 'GET', req.query);
  res.json(result);
});

app.post('/api/user-preferences', async (req, res) => {
  const result = await handleApiRequest('/api/user-preferences', 'POST', req.body);
  res.json(result);
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});