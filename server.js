import express from 'express';
import cors from 'cors';
const app = express();
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST'],
  credentials: true
}));

// Unified query endpoint for natural language questions
app.get('/api/query', (req, res) => {
  const q = (req.query.q || '').toLowerCase();
  if (q.includes('total sales')) {
    return res.json({ answer: 250000 });
  }
  if (q.includes('products sold the most')) {
    return res.json({
      answer: [
        { product: 'Product A', unitsSold: 1200 },
        { product: 'Product B', unitsSold: 950 },
        { product: 'Product C', unitsSold: 800 }
      ]
    });
  }
  if (q.includes('top 10 customers') || q.includes('top customers')) {
    return res.json({
      answer: [
        { customer: 'Acme Corp', revenue: 10000 },
        { customer: 'Beta LLC', revenue: 8500 },
        { customer: 'Gamma Inc', revenue: 7200 },
        { customer: 'Delta Co', revenue: 6900 },
        { customer: 'Epsilon Ltd', revenue: 6500 },
        { customer: 'Zeta Group', revenue: 6200 },
        { customer: 'Eta Partners', revenue: 6000 },
        { customer: 'Theta LLC', revenue: 5800 },
        { customer: 'Iota Inc', revenue: 5700 },
        { customer: 'Kappa Co', revenue: 5600 }
      ]
    });
  }
  return res.json({ answer: 'Sorry, I do not understand the question.' });
});
const PORT = 3001;

// Example KPI data
app.get('/api/kpi', (req, res) => {
  res.json({
    revenue: { value: 120000, prev: 115000 },
    orders: { value: 1300, prev: 1250 },
    customers: { value: 370, prev: 360 }
  });
});


// Total sales this year
app.get('/api/total-sales', (req, res) => {
  res.json({ totalSales: 250000 });
});

// Products sold the most
app.get('/api/top-products', (req, res) => {
  res.json([
    { product: 'Product A', unitsSold: 1200 },
    { product: 'Product B', unitsSold: 950 },
    { product: 'Product C', unitsSold: 800 }
  ]);
});

// Top 10 customers by revenue
app.get('/api/top-customers', (req, res) => {
  res.json([
    { customer: 'Acme Corp', revenue: 10000 },
    { customer: 'Beta LLC', revenue: 8500 },
    { customer: 'Gamma Inc', revenue: 7200 },
    { customer: 'Delta Co', revenue: 6900 },
    { customer: 'Epsilon Ltd', revenue: 6500 },
    { customer: 'Zeta Group', revenue: 6200 },
    { customer: 'Eta Partners', revenue: 6000 },
    { customer: 'Theta LLC', revenue: 5800 },
    { customer: 'Iota Inc', revenue: 5700 },
    { customer: 'Kappa Co', revenue: 5600 }
  ]);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));